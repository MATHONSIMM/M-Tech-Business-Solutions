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
/** What a file is. Its Drive name comes from this plus the note: "Logo.png", "Website design 2 - Homepage.png". */
const FILE_CATEGORIES = [
  { k: 'Logo', g: 'Brand' }, { k: 'Brand guide', g: 'Brand' }, { k: 'Brand colours and fonts', g: 'Brand' },
  { k: 'Website design', g: 'Design' }, { k: 'Mock-up', g: 'Design' }, { k: 'Reference website', g: 'Design' }, { k: 'Screenshot', g: 'Design' },
  { k: 'Product', g: 'Photos' }, { k: 'Photo', g: 'Photos' }, { k: 'Team photo', g: 'Photos' }, { k: 'Premises', g: 'Photos' },
  { k: 'Company profile', g: 'Company' }, { k: 'Portfolio', g: 'Company' }, { k: 'Registration and certificates', g: 'Company' }, { k: 'Price list', g: 'Company' },
  { k: 'Website content', g: 'Content' }, { k: 'Brief and requirements', g: 'Content' },
  { k: 'Agreement', g: 'Contracts' }, { k: 'Quotation', g: 'Contracts' }, { k: 'Invoice', g: 'Contracts' }, { k: 'Proof of payment', g: 'Contracts' },
  { k: 'Policy', g: 'Policies' }, { k: 'Privacy policy', g: 'Policies' }, { k: 'Terms and conditions', g: 'Policies' },
  { k: 'Other', g: 'Other' }];
/** The files every project should have; the project page ticks them off. */
const REQUIRED_FILES = ['Logo', 'Brand colours and fonts', 'Company profile', 'Website content', 'Website design', 'Agreement'];

Object.assign(ACTIONS, {
  projectFiles: b => projectFiles_(b),
  projectUpload: b => projectUpload_(b),
  projectFileDelete: b => projectFileDelete_(b),
  projectFileUpdate: b => projectFileUpdate_(b),
  projectThumbs: b => projectThumbs_(b),
  projectFileData: b => projectFileData_(b),
  projectSetPreview: b => projectSetPreview_(b),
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

/** The Drive description keeps what a file is: "Category: Logo\nNote: ...\nUploaded by x via M-Tech Operations Centre". */
function fileMeta_(desc) {
  const d = String(desc || ''), m = k => { const r = new RegExp('^' + k + ': (.*)$', 'm').exec(d); return r ? r[1].trim() : ''; };
  return { category: m('Category'), note: m('Note'), by: (/Uploaded by (\S+)/.exec(d) || [])[1] || '' };
}
function fileDesc_(category, note, by) {
  return 'Category: ' + category + (note ? '\nNote: ' + note : '') + '\nUploaded by ' + by + ' via M-Tech Operations Centre';
}
function cleanCategory_(c) { const f = FILE_CATEGORIES.filter(x => x.k === String(c || '')); return f.length ? f[0].k : 'Other'; }
function cleanNote_(n) { return String(n || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80); }
function extOf_(name) { return (/\.[a-z0-9]+$/i.exec(String(name || '')) || [''])[0].toLowerCase(); }
/** "Logo.png", then "Logo 2.png"; with a note "Product - Leather couch.jpg". "Other" keeps the note, or else the file's own name.
 *  Never clashes with another file in the folder. */
function fileNameFor_(folder, category, note, ext, skipId, original) {
  const own = String(original || '').replace(/\.[a-z0-9]+$/i, '').trim() || 'File';
  const base = category === 'Other' ? (note || own) : category + (note ? ' - ' + note : ''), taken = {};
  const it = folder.getFiles();
  while (it.hasNext()) { const f = it.next(); if (!f.isTrashed() && f.getId() !== skipId) taken[f.getName().toLowerCase()] = 1; }
  let name = base + ext, n = 2;
  while (taken[name.toLowerCase()]) name = base + ' ' + (n++) + ext;
  return name;
}

function fileOut_(f, kind) {
  const id = f.getId(), mime = f.getMimeType(), meta = fileMeta_(f.getDescription());
  return { id, name: f.getName(), kind, mime, size: f.getSize(), updated: f.getLastUpdated(), url: f.getUrl(),
    category: meta.category, note: meta.note, by: meta.by,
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
  const have = {}; files.forEach(f => { if (f.category) have[f.category] = (have[f.category] || 0) + 1; });
  return { folderUrl: folder.getUrl(), files, canEdit: canEditRecord_(user, 'projects', p),
    categories: FILE_CATEGORIES, required: REQUIRED_FILES.map(k => ({ k, n: have[k] || 0 })) };
}

function projectUpload_(b) {
  const e = entity_('projects'), user = requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id);
  if (!canEditRecord_(user, 'projects', p)) throw userError_('You do not have permission to add files to this project.', 'forbidden');
  return storeUpload_(p, b, user.Email);
}

/** Save one uploaded file into a project's folder (staff or the client portal). */
function storeUpload_(p, b, by) {
  const name = String(b.name || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').trim().slice(0, 150);
  if (!name || !UPLOAD_EXT.test(name)) throw userError_('That file type is not allowed. Use images, PDF, Office documents, text, zip or media files.');
  const data = String(b.data || '');
  if (!data || !/^[A-Za-z0-9+/=\s]+$/.test(data)) throw userError_('The file could not be read. Please try again.');
  if (Math.floor(data.replace(/\s/g, '').length * 3 / 4) > MAX_UPLOAD_BYTES) throw userError_('Files can be up to 10 MB each.');
  const bytes = Utilities.base64Decode(data.replace(/\s/g, ''));
  if (bytes.length > MAX_UPLOAD_BYTES) throw userError_('Files can be up to 10 MB each.');
  const kind = IMAGE_EXT.test(name) ? 'Images' : 'Documents';
  const mime = /^[\w.+-]+\/[\w.+-]+$/.test(String(b.mime || '')) ? String(b.mime) : 'application/octet-stream';
  const category = cleanCategory_(b.category), note = cleanNote_(b.note);
  const target = subfolder_(projectFolder_(p), kind), saveAs = fileNameFor_(target, category, note, extOf_(name), '', name);
  const f = target.createFile(Utilities.newBlob(bytes, mime, saveAs));
  f.setDescription(fileDesc_(category, note, by));
  if (kind === 'Images' && b.preview) { try { savePreview_(f.getId(), b.preview); } catch (x) { /* preview is optional */ } }
  log_(by === 'Client' ? 'client' : by, 'file_uploaded', p.ProjectID, saveAs + ' (from ' + name + ')');
  return { file: fileOut_(f, kind) };
}

/** Change what a file is (category and note); it is renamed to match. */
function projectFileUpdate_(b) {
  const e = entity_('projects'), user = requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id);
  if (!canEditRecord_(user, 'projects', p)) throw userError_('You do not have permission to change files in this project.', 'forbidden');
  const found = projectFileInside_(p, b.fileId), f = found.file;
  const category = cleanCategory_(b.category), note = cleanNote_(b.note), meta = fileMeta_(f.getDescription());
  const old = f.getName(), name = fileNameFor_(found.folder, category, note, extOf_(old), f.getId(), old.replace(/ \d+(\.[a-z0-9]+)$/i, '$1'));
  f.setName(name); f.setDescription(fileDesc_(category, note, meta.by || user.Email));
  log_(user.Email, 'file_renamed', p.ProjectID, old + ' → ' + name);
  return { file: fileOut_(f, found.kind) };
}

/** The file, only if it sits in this project's Images or Documents folder (never any other Drive file). */
function projectFileInside_(p, fileId) {
  const folder = projectFolder_(p), subs = {};
  FILE_SUBFOLDERS.forEach(n => { subs[subfolder_(folder, n).getId()] = n; });
  let f;
  try { f = DriveApp.getFileById(String(fileId || '')); } catch (x) { throw userError_('That file no longer exists.', 'notfound'); }
  const it = f.getParents();
  while (it.hasNext()) { const par = it.next(), kind = subs[par.getId()]; if (kind && !f.isTrashed()) return { file: f, folder: par, kind }; }
  throw userError_('That file is not in this project’s folder.', 'forbidden');
}

function projectFileDelete_(b) {
  const e = entity_('projects'), user = requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id);
  if (!canEditRecord_(user, 'projects', p)) throw userError_('You do not have permission to remove files from this project.', 'forbidden');
  const f = projectFileInside_(p, b.fileId).file;
  const name = f.getName();
  f.setTrashed(true);
  try { const pit = previewsFolder_().getFilesByName(f.getId() + '.jpg'); while (pit.hasNext()) pit.next().setTrashed(true); } catch (x) { /* no preview */ }
  log_(user.Email, 'file_removed', p.ProjectID, name + ' (moved to Drive trash)');
  return { removed: true };
}

/** Small previews of a project's images, shown without the browser signing in to Google.
 *  The browser makes a small JPEG when it uploads (or later, once, for older images); it is kept in
 *  "M-Tech Project Files/_previews" as "<fileId>.jpg". Drive's own thumbnail is the fallback. */
const PREVIEW_MAX_BYTES = 150 * 1024;
const PREVIEW_SOURCE_MAX = 8 * 1024 * 1024;
function previewsFolder_() { return subfolder_(filesRoot_(), '_previews'); }
function previewMap_() {
  const m = {}, it = previewsFolder_().getFiles();
  while (it.hasNext()) { const f = it.next(); if (!f.isTrashed()) m[f.getName()] = f; }
  return m;
}
function savePreview_(fileId, b64) {
  const data = String(b64 || '').replace(/^data:image\/jpeg;base64,/, '').replace(/\s/g, '');
  if (!data || !/^[A-Za-z0-9+/=]+$/.test(data) || data.length * 3 / 4 > PREVIEW_MAX_BYTES) return false;
  const bytes = Utilities.base64Decode(data);
  if (bytes.length < 4 || (bytes[0] & 255) !== 0xFF || (bytes[1] & 255) !== 0xD8) return false; // must be a JPEG
  const folder = previewsFolder_(), it = folder.getFilesByName(fileId + '.jpg');
  while (it.hasNext()) it.next().setTrashed(true);
  folder.createFile(Utilities.newBlob(bytes, 'image/jpeg', fileId + '.jpg'));
  return true;
}
function projectThumbs_(b) {
  const e = entity_('projects'); requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id), images = subfolder_(projectFolder_(p), 'Images'), out = {}, missing = [], prev = previewMap_();
  const it = images.getFiles(); let n = 0;
  while (it.hasNext() && n < 80) {
    const f = it.next(); if (f.isTrashed()) continue; n++;
    const id = f.getId(), pf = prev[id + '.jpg'];
    if (pf) { out[id] = 'data:image/jpeg;base64,' + Utilities.base64Encode(pf.getBlob().getBytes()); continue; }
    let blob = null;
    try { blob = f.getThumbnail(); } catch (x) { blob = null; }
    if (blob && blob.getBytes().length <= PREVIEW_MAX_BYTES) out[id] = 'data:' + (blob.getContentType() || 'image/png') + ';base64,' + Utilities.base64Encode(blob.getBytes());
    else if (f.getSize() <= PREVIEW_SOURCE_MAX && /^image\/(png|jpe?g|gif|webp|bmp)$/.test(f.getMimeType())) missing.push(id);
  }
  return { thumbs: out, missing };
}
/** The image itself, so the browser can make a preview for an older upload (project images only, up to 8 MB). */
function projectFileData_(b) {
  const e = entity_('projects'), user = requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id), found = projectFileInside_(p, b.fileId);
  if (found.kind !== 'Images' || found.file.getSize() > PREVIEW_SOURCE_MAX) throw userError_('No preview for that file.');
  return { mime: found.file.getMimeType(), data: Utilities.base64Encode(found.file.getBlob().getBytes()) };
}
function projectSetPreview_(b) {
  const e = entity_('projects'), user = requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id), found = projectFileInside_(p, b.fileId);
  if (found.kind !== 'Images') throw userError_('Previews are for images only.');
  if (!savePreview_(found.file.getId(), b.preview)) throw userError_('That preview could not be saved.');
  return { saved: true };
}
