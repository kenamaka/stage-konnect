"use client";

import Cropper from "react-easy-crop";
import { useState, useCallback } from "react";
import getCroppedImg from "@/lib/cropImage"

interface Props {
image: string;
aspect: number;
onClose: () => void;
onDone: (file: File) => void;
}

export default function ImageCropper({
image,
aspect,
onClose,
onDone,
}: Props) {
const [crop, setCrop] = useState({ x: 0, y: 0 });

const [zoom, setZoom] = useState(1);

const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

const onCropComplete = useCallback(
(_: any, croppedPixels: any) => {
setCroppedAreaPixels(croppedPixels);
},
[],
);

const handleCrop = async () => {
const croppedFile = await getCroppedImg(
image,
croppedAreaPixels,
);

if (!croppedFile) return;

onDone(croppedFile);

};

return ( <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center"> <div className="bg-white w-[95%] max-w-2xl rounded-2xl p-4"> <div className="relative w-full h-[400px] bg-black rounded-xl overflow-hidden"> <Cropper
         image={image}
         crop={crop}
         zoom={zoom}
         aspect={aspect}
         onCropChange={setCrop}
         onZoomChange={setZoom}
         onCropComplete={onCropComplete}
       /> </div>

```
    <div className="mt-4">
      <input
        type="range"
        min={1}
        max={3}
        step={0.1}
        value={zoom}
        onChange={(e) =>
          setZoom(Number(e.target.value))
        }
        className="w-full"
      />
    </div>

    <div className="flex justify-end gap-3 mt-5">
      <button
        onClick={onClose}
        className="px-4 py-2 border rounded-lg"
      >
        Cancel
      </button>

      <button
        onClick={handleCrop}
        className="px-4 py-2 bg-[#02025f] text-white rounded-lg"
      >
        Crop Image
      </button>
    </div>
  </div>
</div>

);
}
