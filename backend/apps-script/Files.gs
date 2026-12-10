/**
 * Project files in Google Drive.
 * Next to the M-Tech Sheet: "M-Tech Project Files" / "<ProjectID> <name>" / Images and Documents.
 * Files stay private in the owner's Drive; the app only lists, uploads and trashes inside a project's own folders.
 */
const FILES_ROOT_NAME = 'M-Tech Project Files';
const FILE_SUBFOLDERS = ['Images', 'Documents'];
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const UPLOAD_EXT = /\.(png|jpe?g|gif|webp|svg|heic|bmp|tiff?|ico|pdf|docx?|xlsx?|pptx?|csv|txt|rtf|odt|ods|odp|md|zip|ai|psd|eps|indd|mp4|mov|mp3|wav)$/i;
const IMAGE_EXT = /\.(png|jpe?g|gif|webp|svg|heic|bmp|tiff?|ico)$/i;

Object.assign(ACTIONS, {
  projectFiles: b => projectFiles_(b),
  projectUpload: b => projectUpload_(b),
  projectFileDelete: b => projectFileDelete_(b),
});

/** Run once in the Apps Script editor after pasting: grants Drive access and creates folders for every project. */
function setupProjectFolders() {
  const made = readTable_('Projects').map(p => projectFolder_(p).getName());
  Logger.log('Project folders ready (' + made.length + '): ' + made.join(', '));
}

/** Best effort: a new or renamed project gets its folder straight away; a Drive hiccup never blocks the save. */
function ensureProjectFolder_(projectId) {
  try { const p = findRow_(entity_('projects'), projectId); if (p) projectFolder_(p); } catch (x) { console.warn('Project folder: ' + (x && x.message)); }
}

function filesRoot_() {
  const props = PropertiesService.getScriptProperties();
  const known = props.getProperty('FILES_ROOT_ID');
  if (known) { try { const f = DriveApp.getFolderById(known); if (!f.isTrashed()) return f; } catch (e) { /* recreate below */ } }
  const ssFile = DriveApp.getFileById(SpreadsheetApp.getActiveSpreadsheet().getId());
  const parents = ssFile.getParents();
  const parent = parents.hasNext() ? parents.next() : DriveApp.getRootFolder();
  const it = parent.getFoldersByName(FILES_ROOT_NAME);
  const root = it.hasNext() ? it.next() : parent.createFolder(FILES_ROOT_NAME);
  props.setProperty('FILES_ROOT_ID', root.getId());
  return root;
}

function projectFolderName_(p) {
  return (String(p.ProjectID) + ' ' + String(p.Name || '').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, 120);
}

function subfolder_(folder, name) {
  const it = folder.getFoldersByName(name);
  return it.hasNext() ? it.next() : folder.createFolder(name);
}

/** The project's folder, made (with Images and Documents) if missing; kept named after the project. */
function projectFolder_(p) {
  let folder = null;
  if (p.FolderID) { try { folder = DriveApp.getFolderById(String(p.FolderID)); if (folder.isTrashed()) folder = null; } catch (e) { folder = null; } }
  const want = projectFolderName_(p);
  if (!folder) {
    const root = filesRoot_();
    const it = root.getFoldersByName(want);
    folder = it.hasNext() ? it.next() : root.createFolder(want);
    patchRow_(entity_('projects'), p.ProjectID, { FolderID: folder.getId() });
  } else if (folder.getName() !== want) {
    folder.setName(want);
  }
  FILE_SUBFOLDERS.forEach(n => subfolder_(folder, n));
  return folder;
}

function fileOut_(f, kind) {
  const id = f.getId(), mime = f.getMimeType();
  return { id, name: f.getName(), kind, mime, size: f.getSize(), updated: f.getLastUpdated(), url: f.getUrl(),
    by: String(f.getDescription() || '').replace(/^Uploaded by /, '').replace(/ via M-Tech.*$/, ''),
    thumb: kind === 'Images' ? 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(id) + '&sz=w400' : '' };
}

function projectFiles_(b) {
  const e = entity_('projects'), user = requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id), folder = projectFolder_(p), files = [];
  FILE_SUBFOLDERS.forEach(kind => {
    const it = subfolder_(folder, kind).getFiles();
    while (it.hasNext()) { const f = it.next(); if (!f.isTrashed()) files.push(fileOut_(f, kind)); }
  });
  files.sort((a, c) => new Date(c.updated) - new Date(a.updated));
  return { folderUrl: folder.getUrl(), files, canEdit: canEditRecord_(user, 'projects', p) };
}

function projectUpload_(b) {
  const e = entity_('projects'), user = requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id);
  if (!canEditRecord_(user, 'projects', p)) throw userError_('You do not have permission to add files to this project.', 'forbidden');
  const name = String(b.name || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').trim().slice(0, 150);
  if (!name || !UPLOAD_EXT.test(name)) throw userError_('That file type is not allowed. Use images, PDF, Office documents, text, zip or media files.');
  const data = String(b.data || '');
  if (!data || !/^[A-Za-z0-9+/=\s]+$/.test(data)) throw userError_('The file could not be read. Please try again.');
  if (Math.floor(data.replace(/\s/g, '').length * 3 / 4) > MAX_UPLOAD_BYTES) throw userError_('Files can be up to 10 MB each.');
  const bytes = Utilities.base64Decode(data.replace(/\s/g, ''));
  if (bytes.length > MAX_UPLOAD_BYTES) throw userError_('Files can be up to 10 MB each.');
  const kind = IMAGE_EXT.test(name) ? 'Images' : 'Documents';
  const mime = /^[\w.+-]+\/[\w.+-]+$/.test(String(b.mime || '')) ? String(b.mime) : 'application/octet-stream';
  const f = subfolder_(projectFolder_(p), kind).createFile(Utilities.newBlob(bytes, mime, name));
  f.setDescription('Uploaded by ' + user.Email + ' via M-Tech Operations Centre');
  log_(user.Email, 'file_uploaded', p.ProjectID, kind + ': ' + name);
  return { file: fileOut_(f, kind) };
}

function projectFileDelete_(b) {
  const e = entity_('projects'), user = requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id);
  if (!canEditRecord_(user, 'projects', p)) throw userError_('You do not have permission to remove files from this project.', 'forbidden');
  const folder = projectFolder_(p), allowed = FILE_SUBFOLDERS.map(n => subfolder_(folder, n).getId());
  let f;
  try { f = DriveApp.getFileById(String(b.fileId || '')); } catch (x) { throw userError_('That file no longer exists.', 'notfound'); }
  let inside = false; const it = f.getParents();
  while (it.hasNext()) if (allowed.indexOf(it.next().getId()) !== -1) inside = true;
  if (!inside) throw userError_('That file is not in this project’s folder.', 'forbidden');
  const name = f.getName();
  f.setTrashed(true);
  log_(user.Email, 'file_removed', p.ProjectID, name + ' (moved to Drive trash)');
  return { removed: true };
}
