export const toFormData = ({ file, ...rest }) => {
  const fd = new FormData();
  Object.entries(rest).forEach(([k, v]) => fd.append(k, v ?? ""));
  if (file) fd.append("image", file);
  return fd;
};