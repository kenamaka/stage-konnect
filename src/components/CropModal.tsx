"use client";

import Cropper from "react-easy-crop";
import { useState } from "react";
import getCroppedImg from "@/lib/cropImage";

type Props = {
  image: string;
  aspect: number;
  onClose: () => void;
  onCropDone: (file: File, preview: string) => void;
};

export default function CropModal({
  image,
  aspect,
  onClose,
  onCropDone,
}: Props) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });

  const [zoom, setZoom] = useState(1);

  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

  const onCropComplete = (_: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const handleDone = async () => {
    const croppedFile = await getCroppedImg(image, croppedAreaPixels);

    const preview = URL.createObjectURL(croppedFile);

    onCropDone(croppedFile, preview);
  };

  return (
    <div className="fixed inset-0 z-[999] bg-black/80 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-4 w-[95%] max-w-2xl">
        <div className="relative w-full h-[400px]">
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            aspect={aspect}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
        </div>

        <div className="flex items-center gap-4 mt-4">
          <input
            type="range"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="w-full"
          />

          <button onClick={onClose} className="px-4 py-2 rounded bg-gray-200">
            Cancel
          </button>

          <button
            onClick={handleDone}
            className="px-5 py-2 rounded bg-[#02025f] text-white"
          >
            Crop
          </button>
        </div>
      </div>
    </div>
  );
}
