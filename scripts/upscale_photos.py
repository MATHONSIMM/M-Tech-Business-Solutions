"""4x super-resolution of the source photos with OpenCV's EDSR model.
pip install opencv-contrib-python-headless==4.10.0.84
Model: https://raw.githubusercontent.com/Saafke/EDSR_Tensorflow/master/models/EDSR_x4.pb
Usage: python3 scripts/upscale_photos.py <photos-folder> <EDSR_x4.pb> <out-folder>
"""
import cv2, os, sys
src, model, out = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
sr = cv2.dnn_superres.DnnSuperResImpl_create(); sr.readModel(model); sr.setModel('edsr', 4)
for f in sorted(os.listdir(src)):
    if not f.endswith('.jpg'): continue
    dst = os.path.join(out, f[:-4] + '.png')
    if not os.path.exists(dst):
        cv2.imwrite(dst, sr.upsample(cv2.imread(os.path.join(src, f)))); print(f)
