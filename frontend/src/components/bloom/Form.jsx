export const minDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  return d.toISOString().slice(0, 10);
};

export const Field = ({ label, children }) => (
  <label className="block">
    <span className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-ink/60">{label}</span>
    {children}
  </label>
);

const base = "w-full rounded-2xl border border-ink/10 bg-[#FBF8F4] px-4 py-3 text-sm text-ink outline-none transition-colors duration-300 focus:border-rosewood/50";

export const Input = ({ value, onChange, textarea, testid, ...rest }) =>
  textarea ? (
    <textarea data-testid={testid} rows={3} value={value} onChange={(e) => onChange(e.target.value)} className={base} {...rest} />
  ) : (
    <input data-testid={testid} value={value} onChange={(e) => onChange(e.target.value)} className={base} {...rest} />
  );

export const Select = ({ value, onChange, options, placeholder, testid }) => (
  <select data-testid={testid} value={value} onChange={(e) => onChange(e.target.value)} className={base}>
    {placeholder && <option value="">{placeholder}</option>}
    {options.map((o) => <option key={o} value={o}>{o}</option>)}
  </select>
);

export const Chip = ({ on, onClick, children, testid }) => (
  <button type="button" data-testid={testid} onClick={onClick} className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${on ? "border-rosewood/40 bg-[#F6DCE3] text-ink" : "border-ink/10 bg-white text-ink/75 hover:border-ink/30"}`}>
    {children}
  </button>
);
