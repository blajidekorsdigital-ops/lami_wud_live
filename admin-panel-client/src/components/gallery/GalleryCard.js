/* eslint-disable @next/next/no-img-element */
import React from "react";
import { Image as ImageIcon } from "lucide-react";
import CardActions from "@/components/common/CardActions";

export default function GalleryCard({ item, onEdit, onDelete, onPreview }) {
  return (
    <div className="overflow-hidden rounded-xl bg-surface">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#efe9e2]">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#00000033]">
            <ImageIcon size={28} />
          </div>
        )}

        {item.images.length > 1 && (
          <span className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white">
            +{item.images.length - 1}
          </span>
        )}

        {!item.active && (
          <span className="absolute left-2 top-2 rounded-full bg-black/60 px-3 py-1 text-[10px] font-medium text-white">
            Hidden
          </span>
        )}
      </div>

      <div className="p-2.5">
        <p className="truncate px-0.5 pb-1.5 text-[11px] font-medium text-[#222]">{item.title}</p>
        <CardActions onEdit={onEdit} onDelete={onDelete} onPreview={onPreview} />
      </div>
    </div>
  );
}