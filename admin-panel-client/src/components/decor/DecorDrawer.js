// "use client";
// import React, { useState } from "react";
// import { X, Plus, Loader2, Check, ChevronDown } from "lucide-react";
// import { toast } from "react-toastify";
// import MultiImageSlot from "@/components/decor/MultiImageSlot";
// import { useUnsavedGuard } from "@/components/common/UnsavedChangesGuard";
// import {
//   SIZE_OPTIONS,
//   FINISH_OPTIONS,
//   FEATURE_OPTIONS,
// } from "@/data/decorOptions";
// import { createDesign, updateDesign } from "@/services/decorService";
// import { getErrorMessage } from "@/utils/apiError";
// import DrawerPortal from "@/components/common/DrawerPortal";

// const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

// const sameSet = (a = [], b = []) =>
//   [...a].sort().join("|") === [...b].sort().join("|");

// const sameImages = (a = [], b = []) => {
//   const urlsA = a.filter((i) => !i.file).map((i) => i.url);
//   const urlsB = (b || []).map((i) => i.url);
//   return urlsA.join("|") === urlsB.join("|") && !a.some((i) => i.file);
// };

// const inputCls =
//   "h-10 min-w-0 w-full rounded-md border border-line bg-surface px-3 text-xs outline-none focus:border-brand";

// const Section = ({ no, title, note, hint, children }) => (
//   <section className="mt-6">
//     <div className="flex items-center justify-between gap-2 border-b border-line pb-2">
//       <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#222]">
//         <span className="h-3.5 w-1 rounded-sm bg-brand" />
//         {no}. {title}
//       </h3>
//       {note && <span className="text-[10px] text-[#00000066]">{note}</span>}
//     </div>
//     {hint && <p className="mt-1.5 text-[10px] text-[#00000080]">{hint}</p>}
//     <div className="mt-3">{children}</div>
//   </section>
// );

// const Label = ({ children, required }) => (
//   <label className="mb-1.5 mt-3.5 block text-xs font-semibold text-[#222]">
//     {children} {required && <span className="text-brand">*</span>}
//   </label>
// );

// const SelectBox = ({ value, onChange, children }) => (
//   <div className="relative">
//     <select value={value} onChange={(e) => onChange(e.target.value)} className={`${inputCls} appearance-none pr-8`}>
//       {children}
//     </select>
//     <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
//   </div>
// );

// const Switch = ({ checked, onChange }) => (
//   <button
//     type="button"
//     role="switch"
//     aria-checked={checked}
//     onClick={() => onChange(!checked)}
//     className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-brand" : "bg-gray-300"}`}
//   >
//     <span
//       className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
//         checked ? "left-[22px]" : "left-0.5"
//       }`}
//     />
//   </button>
// );

// export default function DecorDrawer({ design, seriesList, onClose, onSaved }) {
//   const isEdit = !!design;

//   const [name, setName] = useState(design?.name ?? "");
//   const [seriesId, setSeriesId] = useState(design?.seriesId ?? seriesList[0]?.id ?? "");
//   const [description, setDescription] = useState(design?.description ?? "");
// const [materialImages, setMaterialImages] = useState(
//     (design?.materialImages || []).map((img) => ({ id: img.id, url: img.url }))
//   );
//   const [appliedImages, setAppliedImages] = useState(
//     (design?.appliedImages || []).map((img) => ({ id: img.id, url: img.url }))
//   );

//   const [sizes, setSizes] = useState(design?.sizes ?? []);
//   const [sizeInput, setSizeInput] = useState("");

//   const [finish, setFinish] = useState(design?.finish ?? []);
//   const [finishInput, setFinishInput] = useState("");

//   const [features, setFeatures] = useState(design?.features ?? []);
//   const [featureInput, setFeatureInput] = useState("");

//   const [visible, setVisible] = useState(design?.visible ?? true);
//   const [isNew, setIsNew] = useState(design?.isNew ?? false);

//   const [error, setError] = useState("");
//   const [busy, setBusy] = useState(null);

//   const seriesName = seriesList.find((c) => c.id === seriesId)?.name ?? "";

//   const dirty =
//     name !== (design?.name ?? "") ||
//     seriesId !== (design?.seriesId ?? seriesList[0]?.id ?? "") ||
//     description !== (design?.description ?? "") ||
//     !sameImages(materialImages, design?.materialImages) ||
//     !sameImages(appliedImages, design?.appliedImages) ||
//     !sameSet(sizes, design?.sizes) ||
//     !sameSet(finish, design?.finish) ||
//     !sameSet(features, design?.features) ||
//     visible !== (design?.visible ?? true) ||
//     isNew !== (design?.isNew ?? false);

//   const { requestClose, guardDialog } = useUnsavedGuard(dirty, onClose, { escape: true });

//   const canSaveDraft = !isEdit || dirty || design.status !== "Draft";
//   const canPublish = !isEdit || dirty || design.status !== "Published";

//   const addCustomOption = (value, allOptions, selected, setSelected, clearInput) => {
//     const clean = value.trim();
//     if (!clean) return;
//     const match = allOptions.find((o) => o.toLowerCase() === clean.toLowerCase());
//     const finalValue = match || clean;
//     if (!selected.includes(finalValue)) {
//       setSelected([...selected, finalValue]);
//     }
//     clearInput("");
//   };

//   const allSizes = Array.from(new Set([...SIZE_OPTIONS, ...sizes]));
//   const allFinishes = Array.from(new Set([...FINISH_OPTIONS, ...finish]));
//   const allFeatures = Array.from(new Set([...FEATURE_OPTIONS, ...features]));

// const save = async (status) => {
//     if (!name.trim()) return setError("Design name is required");
//     if (!seriesId) return setError("Please select a series");
//     if (materialImages.length === 0)
//       return setError("At least one material image is required");

//     const keptMaterialIds = new Set(
//       materialImages.filter((i) => i.id).map((i) => String(i.id))
//     );
//     const removeMaterialImageIds = (design?.materialImages || [])
//       .filter((img) => img.id && !keptMaterialIds.has(String(img.id)))
//       .map((img) => img.id);

//     const keptAppliedIds = new Set(
//       appliedImages.filter((i) => i.id).map((i) => String(i.id))
//     );
//     const removeInteriorImageIds = (design?.appliedImages || [])
//       .filter((img) => img.id && !keptAppliedIds.has(String(img.id)))
//       .map((img) => img.id);

//     setBusy(status);
//     setError("");
//     try {
//       const payload = {
//         name: name.trim(),
//         seriesId,
//         description: description.trim(),
//         sizes,
//         finish,
//         features,
//         status,
//         visible,
//         isNew,
//         materialFiles: materialImages.filter((i) => i.file).map((i) => i.file),
//         appliedFiles: appliedImages.filter((i) => i.file).map((i) => i.file),
//         removeMaterialImageIds,
//         removeInteriorImageIds,
//       };
//       if (isEdit) await updateDesign(design.id, payload);
//       else await createDesign(payload);

//       toast.success(isEdit ? "Design updated" : status === "Published" ? "Design published" : "Draft saved");
//       onSaved();
//       onClose();
//     } catch (err) {
//       const msg = getErrorMessage(err);
//       setError(msg);
//       toast.error(msg);
//     } finally {
//       setBusy(null);
//     }
//   };

//   return (
//     <>
//       <DrawerPortal>
//         <>
//           <div onClick={requestClose} className="fixed inset-x-0 top-0 z-[60] h-dvh bg-black/40" />
//           <aside className="fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-[520px] flex-col bg-white shadow-2xl">
//             <div className="flex shrink-0 items-start justify-between bg-brand-dark px-4 py-4 text-white sm:px-5">
//               <div className="min-w-0">
//                 <h2 className="text-base font-semibold">{isEdit ? "Edit Decor Design" : "Add Decor Design"}</h2>
//                 <p className="mt-1 truncate text-[11px] text-white/60">
//                   {seriesName || "No series selected"}
//                 </p>
//               </div>
//               <button onClick={requestClose} aria-label="Close" className="ml-3 shrink-0 rounded p-1 hover:bg-white/10">
//                 <X size={20} />
//               </button>
//             </div>

//             <div className="flex-1 overflow-y-auto px-4 pb-8 sm:px-5">
//               {error && (
//                 <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
//                   {error}
//                 </div>
//               )}

//               <Section no={1} title="Basic Information" note="* Mandatory fields">
//                 <div className="grid grid-cols-1 gap-x-3 sm:grid-cols-2">
//                   <div>
//                     <Label required>Design Name</Label>
//                     <input
//                       value={name}
//                       onChange={(e) => setName(e.target.value)}
//                       placeholder="e.g. Metallic Teak"
//                       className={inputCls}
//                     />
//                   </div>
//                   <div>
//                     <Label required>Series</Label>
//                     <SelectBox value={seriesId} onChange={setSeriesId}>
//                       <option value="">Select series</option>
//                       {seriesList.map((c) => (
//                         <option key={c.id} value={c.id}>
//                           {c.name}
//                         </option>
//                       ))}
//                     </SelectBox>
//                   </div>
//                 </div>

//                 <Label>Short Description</Label>
//                 <textarea
//                   value={description}
//                   onChange={(e) => setDescription(e.target.value)}
//                   rows={3}
//                   placeholder="Describe this decor design..."
//                   className="w-full resize-none rounded-md border border-line bg-surface p-3 text-xs outline-none focus:border-brand"
//                 />
//               </Section>

//               <Section
//                 no={2}
//                 title="Material Image (Close-up Texture)"
//                 hint="PNG, JPG or WEBP up to 10MB each. Add multiple angles if needed."
//               >
//                 <MultiImageSlot
//                   value={materialImages}
//                   onChange={setMaterialImages}
//                   title="Upload material image"
//                   maxCount={5}
//                   cropAspect={4 / 3}
//                   cropLabel="4:3"
//                 />
//               </Section>

//               <Section
//                 no={3}
//                 title="Applied Interior Image (In-situ)"
//                 hint="Upload interior settings showing this decor applied to room spaces"
//               >
//                 <MultiImageSlot
//                   value={appliedImages}
//                   onChange={setAppliedImages}
//                   title="Upload applied interior image"
//                   maxCount={5}
//                   cropAspect={4 / 3}
//                   cropLabel="4:3"
//                 />
//               </Section>

//               <Section no={4} title="Available Sizes">
//                 <div className="flex flex-wrap gap-2">
//                   {allSizes.map((s) => {
//                     const on = sizes.includes(s);
//                     return (
//                       <button
//                         key={s}
//                         type="button"
//                         onClick={() => setSizes((a) => toggleIn(a, s))}
//                         className={`flex h-8 items-center gap-1.5 rounded-md border px-3 text-[11px] font-medium transition-colors ${
//                           on ? "border-brand bg-brand text-white" : "border-line bg-white text-[#444] hover:bg-surface"
//                         }`}
//                       >
//                         {on && <Check size={12} />} {s}
//                       </button>
//                     );
//                   })}
//                 </div>
//                 <div className="mt-2.5 flex gap-2">
//                   <input
//                     value={sizeInput}
//                     onChange={(e) => setSizeInput(e.target.value)}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault();
//                         addCustomOption(sizeInput, allSizes, sizes, setSizes, setSizeInput);
//                       }
//                     }}
//                     placeholder="Add custom size (e.g. 8ft x 4ft)"
//                     className="h-9 min-w-0 flex-1 rounded-md border border-line bg-surface px-3 text-xs outline-none focus:border-brand"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => addCustomOption(sizeInput, allSizes, sizes, setSizes, setSizeInput)}
//                     className="flex h-9 shrink-0 items-center gap-1 rounded-md border border-line bg-surface px-3.5 text-xs font-medium text-[#222] hover:bg-cream"
//                   >
//                     <Plus size={13} /> Add
//                   </button>
//                 </div>
//               </Section>

//               <Section no={5} title="Finish & Texture">
//                 <div className="flex flex-wrap gap-2">
//                   {allFinishes.map((f) => {
//                     const on = finish.includes(f);
//                     return (
//                       <button
//                         key={f}
//                         type="button"
//                         onClick={() => setFinish((a) => toggleIn(a, f))}
//                         className={`flex h-8 items-center gap-1.5 rounded-md border px-3 text-[11px] font-medium transition-colors ${
//                           on ? "border-brand-dark bg-brand-dark text-white" : "border-line bg-white text-[#444] hover:bg-surface"
//                         }`}
//                       >
//                         {on && <Check size={12} />} {f}
//                       </button>
//                     );
//                   })}
//                 </div>
//                 <div className="mt-2.5 flex gap-2">
//                   <input
//                     value={finishInput}
//                     onChange={(e) => setFinishInput(e.target.value)}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault();
//                         addCustomOption(finishInput, allFinishes, finish, setFinish, setFinishInput);
//                       }
//                     }}
//                     placeholder="Add custom finish (e.g. High Gloss)"
//                     className="h-9 min-w-0 flex-1 rounded-md border border-line bg-surface px-3 text-xs outline-none focus:border-brand"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => addCustomOption(finishInput, allFinishes, finish, setFinish, setFinishInput)}
//                     className="flex h-9 shrink-0 items-center gap-1 rounded-md border border-line bg-surface px-3.5 text-xs font-medium text-[#222] hover:bg-cream"
//                   >
//                     <Plus size={13} /> Add
//                   </button>
//                 </div>
//               </Section>

//               <Section no={6} title="Feature Highlights">
//                 <div className="flex flex-wrap gap-2">
//                   {allFeatures.map((f) => {
//                     const on = features.includes(f);
//                     return (
//                       <button
//                         key={f}
//                         type="button"
//                         onClick={() => setFeatures((a) => toggleIn(a, f))}
//                         className={`flex h-8 items-center gap-1.5 rounded-md border px-3 text-[11px] transition-colors ${
//                           on ? "border-brand/50 bg-cream text-[#222]" : "border-line bg-white text-[#444] hover:bg-surface"
//                         }`}
//                       >
//                         {on && <Check size={12} className="text-brand" />} {f}
//                       </button>
//                     );
//                   })}
//                 </div>
//                 <div className="mt-2.5 flex gap-2">
//                   <input
//                     value={featureInput}
//                     onChange={(e) => setFeatureInput(e.target.value)}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault();
//                         addCustomOption(featureInput, allFeatures, features, setFeatures, setFeatureInput);
//                       }
//                     }}
//                     placeholder="Add custom feature (e.g. Moisture Resistant)"
//                     className="h-9 min-w-0 flex-1 rounded-md border border-line bg-surface px-3 text-xs outline-none focus:border-brand"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => addCustomOption(featureInput, allFeatures, features, setFeatures, setFeatureInput)}
//                     className="flex h-9 shrink-0 items-center gap-1 rounded-md border border-line bg-surface px-3.5 text-xs font-medium text-[#222] hover:bg-cream"
//                   >
//                     <Plus size={13} /> Add
//                   </button>
//                 </div>
//               </Section>

//               <Section no={7} title="Publishing Controls">
//                 <div className="space-y-2.5">
//                   <div className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface p-3.5">
//                     <div className="min-w-0">
//                       <p className="text-xs font-semibold text-[#222]">Catalogue Visibility</p>
//                       <p className="mt-0.5 text-[10px] text-[#00000099]">Show this decor on the live website</p>
//                     </div>
//                     <Switch checked={visible} onChange={setVisible} />
//                   </div>
//                   <div className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface p-3.5">
//                     <div className="min-w-0">
//                       <p className="text-xs font-semibold text-[#222]">Mark as New Arrival</p>
//                       <p className="mt-0.5 text-[10px] text-[#00000099]">Display &ldquo;New&rdquo; tag on collection grids</p>
//                     </div>
//                     <Switch checked={isNew} onChange={setIsNew} />
//                   </div>
//                 </div>
//               </Section>
//             </div>

//             <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-line bg-white px-4 py-3.5 sm:flex-row sm:gap-3 sm:px-5 sm:py-4">
//               <button
//                 onClick={() => save("Draft")}
//                 disabled={!!busy || !canSaveDraft}
//                 className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md border border-brand-brown bg-white text-xs font-semibold text-brand-brown hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 {busy === "Draft" && <Loader2 size={14} className="animate-spin" />}
//                 Save Draft
//               </button>
//               <button
//                 onClick={() => save("Published")}
//                 disabled={!!busy || !canPublish}
//                 className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-brand px-6 text-xs font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 {busy === "Published" && <Loader2 size={14} className="animate-spin" />}
//                 {isEdit ? "Update & Publish" : "Publish"}
//               </button>
//             </div>
//           </aside>
//           {guardDialog}
//         </>
//       </DrawerPortal>
//     </>
//   );
// }

"use client";
import React, { useState } from "react";
import { X, Plus, Loader2, Check, ChevronDown, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import MultiImageSlot from "@/components/decor/MultiImageSlot";
import { useUnsavedGuard } from "@/components/common/UnsavedChangesGuard";
import {
  SIZE_OPTIONS,
  FINISH_OPTIONS,
  FEATURE_OPTIONS,
} from "@/data/decorOptions";
import { createDesign, updateDesign } from "@/services/decorService";
import { getErrorMessage } from "@/utils/apiError";
import DrawerPortal from "@/components/common/DrawerPortal";

const MAX_MATERIALS = 5;

const toggleIn = (arr, v) =>
  arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];

const sameSet = (a = [], b = []) =>
  [...a].sort().join("|") === [...b].sort().join("|");

const blankMaterial = (seriesId = "") => ({
  key: Math.random().toString(36).slice(2),
  url: "",
  file: null,
  name: "",
  seriesId,
  description: "",
  sizes: [],
  finish: [],
  appliedImages: [],
  originalImageIds: [],
});

const toForm = (m) => ({
  ...m,
  key: m.id,
  file: null,
  originalImageIds: m.appliedImages.map((x) => x.id),
});

const inputCls =
  "h-10 min-w-0 w-full rounded-md border border-line bg-surface px-3 text-xs outline-none focus:border-brand";

const Section = ({ no, title, note, hint, children }) => (
  <section className="mt-6">
    <div className="flex items-center justify-between gap-2 border-b border-line pb-2">
      <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#222]">
        <span className="h-3.5 w-1 rounded-sm bg-brand" />
        {no}. {title}
      </h3>
      {note && <span className="text-[10px] text-[#00000066]">{note}</span>}
    </div>
    {hint && <p className="mt-1.5 text-[10px] text-[#00000080]">{hint}</p>}
    <div className="mt-3">{children}</div>
  </section>
);

const Label = ({ children, required }) => (
  <label className="mb-1.5 mt-3.5 block text-xs font-semibold text-[#222]">
    {children} {required && <span className="text-brand">*</span>}
  </label>
);

const SelectBox = ({ value, onChange, children }) => (
  <div className="relative">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputCls} appearance-none pr-8`}
    >
      {children}
    </select>
    <ChevronDown
      size={14}
      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
    />
  </div>
);

const Switch = ({ checked, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-brand" : "bg-gray-300"}`}
  >
    <span
      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
        checked ? "left-[22px]" : "left-0.5"
      }`}
    />
  </button>
);

// Sizes, Finish, Features moonukkum common chip + custom input
const ChipPicker = ({ options, selected, onChange, placeholder, onClass }) => {
  const [input, setInput] = useState("");
  const all = Array.from(new Set([...options, ...selected]));

  const addCustom = () => {
    const clean = input.trim();
    if (!clean) return;
    const value =
      all.find((o) => o.toLowerCase() === clean.toLowerCase()) || clean;
    if (!selected.includes(value)) onChange([...selected, value]);
    setInput("");
  };

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {all.map((o) => {
          const on = selected.includes(o);
          return (
            <button
              key={o}
              type="button"
              onClick={() => onChange(toggleIn(selected, o))}
              className={`flex h-8 items-center gap-1.5 rounded-md border px-3 text-[11px] font-medium transition-colors ${
                on
                  ? onClass
                  : "border-line bg-white text-[#444] hover:bg-surface"
              }`}
            >
              {on && <Check size={12} />} {o}
            </button>
          );
        })}
      </div>
      <div className="mt-2.5 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addCustom();
            }
          }}
          placeholder={placeholder}
          className="h-9 min-w-0 flex-1 rounded-md border border-line bg-surface px-3 text-xs outline-none focus:border-brand"
        />
        <button
          type="button"
          onClick={addCustom}
          className="flex h-9 shrink-0 items-center gap-1 rounded-md border border-line bg-surface px-3.5 text-xs font-medium text-[#222] hover:bg-cream"
        >
          <Plus size={13} /> Add
        </button>
      </div>
    </>
  );
};

export default function DecorDrawer({ design, seriesList, onClose, onSaved }) {
  const isEdit = !!design;

  const [initial] = useState(() =>
    design?.materials?.length
      ? design.materials.map(toForm)
      : [blankMaterial(seriesList[0]?.id)],
  );
  const [materials, setMaterials] = useState(initial);
  const [active, setActive] = useState(0);

  const [features, setFeatures] = useState(design?.features ?? []);
  const [visible, setVisible] = useState(design?.visible ?? true);
  const [isNew, setIsNew] = useState(design?.isNew ?? false);

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(null);

  const current = materials[active];
  const seriesName =
    seriesList.find((c) => c.id === current.seriesId)?.name ?? "";

  const patchAt = (index, field, value) =>
    setMaterials((list) =>
      list.map((m, i) => (i === index ? { ...m, [field]: value } : m)),
    );

  const patch = (field, value) => patchAt(active, field, value);

  const addMaterial = () => {
    setMaterials([...materials, blankMaterial(current.seriesId)]);
    setActive(materials.length);
  };

  const removeMaterial = () => {
    setMaterials(materials.filter((_, i) => i !== active));
    setActive(Math.max(0, active - 1));
  };

  const dirty =
    JSON.stringify(materials) !== JSON.stringify(initial) ||
    !sameSet(features, design?.features) ||
    visible !== (design?.visible ?? true) ||
    isNew !== (design?.isNew ?? false);

  const { requestClose, guardDialog } = useUnsavedGuard(dirty, onClose, {
    escape: true,
  });

  const canSaveDraft = !isEdit || dirty || design.status !== "Draft";
  const canPublish = !isEdit || dirty || design.status !== "Published";

  const save = async (status) => {
    const bad = materials.findIndex(
      (m) => !m.name.trim() || !m.seriesId || !m.url,
    );
    if (bad !== -1) {
      setActive(bad);
      return setError(
        `Material ${bad + 1}: title, series and image are required`,
      );
    }

    setBusy(status);
    setError("");
    try {
      const payload = { materials, features, status, visible, isNew };
      if (isEdit) await updateDesign(design.id, payload);
      else await createDesign(payload);

      toast.success(
        isEdit
          ? "Design updated"
          : status === "Published"
            ? "Design published"
            : "Draft saved",
      );
      onSaved();
      onClose();
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    } finally {
      setBusy(null);
    }
  };

  return (
    <DrawerPortal>
      <>
        <div
          onClick={requestClose}
          className="fixed inset-x-0 top-0 z-[60] h-dvh bg-black/40"
        />
        <aside className="fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-[520px] flex-col bg-white shadow-2xl">
          <div className="flex shrink-0 items-start justify-between bg-brand-dark px-4 py-4 text-white sm:px-5">
            <div className="min-w-0">
              <h2 className="text-base font-semibold">
                {isEdit ? "Edit Decor Design" : "Add Decor Design"}
              </h2>
              <p className="mt-1 truncate text-[11px] text-white/60">
                {seriesName || "No series selected"}
              </p>
            </div>
            <button
              onClick={requestClose}
              aria-label="Close"
              className="ml-3 shrink-0 rounded p-1 hover:bg-white/10"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 pb-8 sm:px-5">
            {error && (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
                {error}
              </div>
            )}

            {/* Material tabs */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {materials.map((m, i) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`h-8 max-w-[160px] truncate rounded-md border px-3 text-[11px] font-medium ${
                    i === active
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-white text-[#444]"
                  }`}
                >
                  {m.name || `Material ${i + 1}`}
                </button>
              ))}
              {materials.length < MAX_MATERIALS && (
                <button
                  type="button"
                  onClick={addMaterial}
                  className="flex h-8 items-center gap-1 px-2 text-[11px] font-semibold text-brand"
                >
                  <Plus size={13} /> Add Material
                </button>
              )}
              {materials.length > 1 && (
                <button
                  type="button"
                  onClick={removeMaterial}
                  className="ml-auto flex h-8 items-center gap-1 px-2 text-[11px] text-red-500"
                >
                  <Trash2 size={12} /> Remove this
                </button>
              )}
            </div>

            <Section no={1} title="Basic Information" note="* Mandatory fields">
              <div className="grid grid-cols-1 gap-x-3 sm:grid-cols-2">
                <div>
                  <Label required>Title</Label>
                  <input
                    value={current.name}
                    onChange={(e) => patch("name", e.target.value)}
                    placeholder="e.g. Metallic Teak"
                    className={inputCls}
                  />
                </div>
                <div>
                  <Label required>Series</Label>
                  <SelectBox
                    value={current.seriesId}
                    onChange={(v) => patch("seriesId", v)}
                  >
                    <option value="">Select series</option>
                    {seriesList.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </SelectBox>
                </div>
              </div>

              <Label>Short Description</Label>
              <textarea
                value={current.description}
                onChange={(e) => patch("description", e.target.value)}
                rows={3}
                placeholder="Describe this material..."
                className="w-full resize-none rounded-md border border-line bg-surface p-3 text-xs outline-none focus:border-brand"
              />
            </Section>

            <Section
              no={2}
              title="Material Image (Close-up Texture)"
              hint="PNG, JPG or WEBP up to 10MB. One image per material."
            >
              {materials.map((m, i) => (
                <div key={m.key} className={i === active ? "" : "hidden"}>
                  <MultiImageSlot
                    value={m.url ? [{ url: m.url, file: m.file }] : []}
                    onChange={([img]) => {
                      patchAt(i, "url", img?.url || "");
                      patchAt(i, "file", img?.file || null);
                    }}
                    title="Upload material image"
                    maxCount={1}
                    cropAspect={4 / 3}
                    cropLabel="4:3"
                  />
                </div>
              ))}
            </Section>

            <Section
              no={3}
              title="Applied Interior Image (In-situ)"
              hint="Upload interior settings showing this material applied to room spaces"
            >
              {materials.map((m, i) => (
                <div key={m.key} className={i === active ? "" : "hidden"}>
                  <MultiImageSlot
                    value={m.appliedImages}
                    onChange={(v) => patchAt(i, "appliedImages", v)}
                    title="Upload applied interior image"
                    maxCount={5}
                    cropAspect={1}
                    cropLabel="1:1"
                  />
                </div>
              ))}
            </Section>

            <Section no={4} title="Available Sizes">
              <ChipPicker
                key={current.key}
                options={SIZE_OPTIONS}
                selected={current.sizes}
                onChange={(v) => patch("sizes", v)}
                placeholder="Add custom size (e.g. 8ft x 4ft)"
                onClass="border-brand bg-brand text-white"
              />
            </Section>

            <Section no={5} title="Finish & Texture">
              <ChipPicker
                key={current.key}
                options={FINISH_OPTIONS}
                selected={current.finish}
                onChange={(v) => patch("finish", v)}
                placeholder="Add custom finish (e.g. High Gloss)"
                onClass="border-brand-dark bg-brand-dark text-white"
              />
            </Section>

            <Section
              no={6}
              title="Feature Highlights"
              note="Common for all materials"
            >
              <ChipPicker
                options={FEATURE_OPTIONS}
                selected={features}
                onChange={setFeatures}
                placeholder="Add custom feature (e.g. Moisture Resistant)"
                onClass="border-brand/50 bg-cream text-[#222]"
              />
            </Section>

            <Section no={7} title="Publishing Controls">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface p-3.5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#222]">
                      Catalogue Visibility
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#00000099]">
                      Show this decor on the live website
                    </p>
                  </div>
                  <Switch checked={visible} onChange={setVisible} />
                </div>
                <div className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface p-3.5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#222]">
                      Mark as New Arrival
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#00000099]">
                      Display &ldquo;New&rdquo; tag on collection grids
                    </p>
                  </div>
                  <Switch checked={isNew} onChange={setIsNew} />
                </div>
              </div>
            </Section>
          </div>

          <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-line bg-white px-4 py-3.5 sm:flex-row sm:gap-3 sm:px-5 sm:py-4">
            <button
              onClick={() => save("Draft")}
              disabled={!!busy || !canSaveDraft}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md border border-brand-brown bg-white text-xs font-semibold text-brand-brown hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy === "Draft" && (
                <Loader2 size={14} className="animate-spin" />
              )}
              Save Draft
            </button>
            <button
              onClick={() => save("Published")}
              disabled={!!busy || !canPublish}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-brand px-6 text-xs font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy === "Published" && (
                <Loader2 size={14} className="animate-spin" />
              )}
              {isEdit ? "Update & Publish" : "Publish"}
            </button>
          </div>
        </aside>
        {guardDialog}
      </>
    </DrawerPortal>
  );
}
