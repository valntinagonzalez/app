import { useEffect, useMemo, useState } from "react";
import { LockKeyhole, LogOut, Plus, Pencil, Trash2, ImagePlus, Save, Clock3, Package } from "lucide-react";
import { MENU, SEASONAL } from "../components/porch/menuData";
import { HOURS } from "../components/porch/config";
import { getSession, isBackendConfigured, signIn, signOut, updatePassword, listAllProducts, saveProduct, removeProduct, uploadProductImage, getBusinessSettings, saveBusinessSettings, verifyAdmin, saveProducts } from "../lib/porchAdminApi";

const emptyProduct = { id: null, category_key: "porciones", category_title: "Desserts by the slice", name: "", price: "", doordash_price: "", image_url: "", active: true, sort_order: 0 };
const categories = [...MENU.map(({ k, t }) => ({ key: k, title: t })), { key: "seasonal", title: "Seasonal collection" }];
const defaultHours = HOURS.map(([day, time]) => `${day}: ${time}`).join("\n");

export default function Admin() {
  const [session, setSession] = useState(() => getSession());
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [needsPassword, setNeedsPassword] = useState(() => {
    const params = new URLSearchParams(window.location.hash.slice(1));
    return params.get("type") === "invite" && Boolean(params.get("access_token"));
  });
  const [tab, setTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [hours, setHours] = useState(defaultHours);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const load = async (token) => {
    const allowed = await verifyAdmin(token);
    setIsAdmin(allowed);
    if (!allowed) return;
    const [rows, settings] = await Promise.all([listAllProducts(token), getBusinessSettings(token)]);
    setProducts(rows || []);
    if (settings?.hours) setHours(settings.hours);
    if (!rows?.length) {
      const initial = [...MENU.flatMap((group) => group.items.map((item, index) => ({
        category_key: group.k, category_title: group.t, name: item[0], price: item[1], doordash_price: item[2] || "", image_url: "", active: true, sort_order: index,
      }))), ...SEASONAL.map((item, index) => ({ category_key: "seasonal", category_title: "Seasonal collection", name: item[0], price: item[1], doordash_price: item[2] || "", image_url: "", active: true, sort_order: index }))];
      await saveProducts(initial, token);
      setProducts(await listAllProducts(token));
      setMessage("Menú inicial cargado. Ya puedes editar los productos.");
    }
  };

  useEffect(() => {
    if (!needsPassword && session?.access_token && isBackendConfigured()) {
      load(session.access_token).catch((e) => setError(e.message));
    }
    // Load once for the current saved session.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sortedProducts = useMemo(() => [...products].sort((a, b) => a.category_title.localeCompare(b.category_title) || a.name.localeCompare(b.name)), [products]);
  const handleLogin = async (e) => {
    e.preventDefault(); setBusy(true); setError(""); setMessage("");
    try { const data = await signIn(email, password); setSession(data); await load(data.access_token); }
    catch (e2) { setError(e2.message); }
    finally { setBusy(false); }
  };
  const handleSetPassword = async (e) => {
    e.preventDefault();
    setBusy(true); setError(""); setMessage("");
    if (newPassword.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      setBusy(false);
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setError("Las contraseñas no coinciden.");
      setBusy(false);
      return;
    }
    try {
      await updatePassword(newPassword, session.access_token);
      window.history.replaceState({}, document.title, window.location.pathname);
      setNeedsPassword(false);
      setNewPassword("");
      setConfirmNewPassword("");
      await load(session.access_token);
      setMessage("Contraseña creada correctamente. Ya puedes iniciar sesión con ella.");
    } catch (e2) {
      setError(e2.message);
    } finally {
      setBusy(false);
    }
  };
  const edit = (product) => { setForm({ ...product }); setImageFile(null); setTab("edit"); setMessage(""); };
  const newProduct = () => { setForm({ ...emptyProduct, sort_order: products.length + 1 }); setImageFile(null); setTab("edit"); setMessage(""); };
  const changeCategory = (key) => { const found = categories.find((c) => c.key === key); setForm((old) => ({ ...old, category_key: key, category_title: found?.title || key })); };
  const handleSave = async (e) => {
    e.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      let image_url = form.image_url;
      if (imageFile) image_url = await uploadProductImage(imageFile, session.access_token);
      await saveProduct({ ...form, image_url }, session.access_token);
      setProducts(await listAllProducts(session.access_token)); setForm(emptyProduct); setImageFile(null); setTab("products"); setMessage("Producto guardado. La página pública mostrará el cambio cuando esté conectada a esta base de datos.");
    } catch (e2) { setError(e2.message); }
    finally { setBusy(false); }
  };
  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que quieres eliminar este producto?")) return;
    setBusy(true); setError("");
    try { await removeProduct(id, session.access_token); setProducts(await listAllProducts(session.access_token)); setMessage("Producto eliminado."); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };
  const handleHours = async (e) => {
    e.preventDefault(); setBusy(true); setError("");
    try { await saveBusinessSettings(hours, session.access_token); setMessage("Horarios guardados."); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };
  const handleLogout = () => { signOut(); setSession(null); setIsAdmin(false); setProducts([]); };

  const inputClass = "w-full rounded-xl border border-[#ead9dd] bg-white px-4 py-3 text-sm outline-none focus:border-[#b76b82]";
  const buttonClass = "inline-flex items-center justify-center gap-2 rounded-xl bg-[#713b50] px-4 py-3 text-sm font-semibold text-white disabled:opacity-50";

  if (!isBackendConfigured()) return <main className="min-h-screen bg-[#fbf7f4] px-5 py-12 text-[#49313b]"><div className="mx-auto max-w-xl rounded-3xl bg-white p-7 shadow-xl"><p className="text-xs uppercase tracking-[.25em] text-[#a46b7e]">The Porch 21</p><h1 className="mt-3 text-3xl">Panel de administración</h1><p className="mt-4 text-sm leading-6">El panel ya está preparado en el proyecto, pero todavía necesita conectarse a una base de datos segura. Para activarlo se debe crear el proyecto de Supabase y agregar sus dos datos públicos de conexión durante la publicación.</p><p className="mt-4 rounded-xl bg-[#fbf0f3] p-4 text-sm">No ingreses aquí contraseñas ni claves. La configuración se hará en los ajustes de publicación.</p></div></main>;

  if (needsPassword && session?.access_token) return <main className="min-h-screen bg-[#fbf7f4] px-5 py-12 text-[#49313b]"><form onSubmit={handleSetPassword} className="mx-auto max-w-md rounded-3xl bg-white p-7 shadow-xl"><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8e7ec]"><LockKeyhole className="text-[#8c4c62]" /></div><p className="text-xs uppercase tracking-[.25em] text-[#a46b7e]">The Porch 21</p><h1 className="mt-2 text-3xl">Crea tu contraseña</h1><p className="mb-6 mt-2 text-sm text-[#806c73]">Elige una contraseña segura para administrar el negocio.</p><label className="mb-2 block text-sm">Nueva contraseña</label><input className={`${inputClass} mb-4`} type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} minLength={8} required autoComplete="new-password" /><label className="mb-2 block text-sm">Confirma tu contraseña</label><input className={`${inputClass} mb-5`} type="password" value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} minLength={8} required autoComplete="new-password" /><button className={`${buttonClass} w-full`} disabled={busy}>{busy ? "Guardando…" : "Guardar contraseña"}</button>{error && <p className="mt-4 text-sm text-red-700">{error}</p>}</form></main>;

  if (!session?.access_token) return <main className="min-h-screen bg-[#fbf7f4] px-5 py-12 text-[#49313b]"><form onSubmit={handleLogin} className="mx-auto max-w-md rounded-3xl bg-white p-7 shadow-xl"><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8e7ec]"><LockKeyhole className="text-[#8c4c62]" /></div><p className="text-xs uppercase tracking-[.25em] text-[#a46b7e]">The Porch 21</p><h1 className="mt-2 text-3xl">Acceso privado</h1><p className="mb-6 mt-2 text-sm text-[#806c73]">Inicia sesión para administrar el negocio.</p><label className="mb-2 block text-sm">Correo electrónico</label><input className={`${inputClass} mb-4`} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" /><label className="mb-2 block text-sm">Contraseña</label><input className={`${inputClass} mb-5`} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /><button className={`${buttonClass} w-full`} disabled={busy}>{busy ? "Entrando…" : "Iniciar sesión"}</button>{error && <p className="mt-4 text-sm text-red-700">{error}</p>}</form></main>;

  if (!isAdmin) return <main className="min-h-screen bg-[#fbf7f4] px-5 py-12 text-[#49313b]"><div className="mx-auto max-w-xl rounded-3xl bg-white p-7 shadow-xl"><h1 className="text-2xl">Acceso todavía no autorizado</h1><p className="mt-3 text-sm leading-6">La cuenta inició sesión, pero todavía no está registrada como administradora de The Porch 21. El propietario debe ser agregado como administrador desde la configuración segura de la base de datos.</p><button className={`${buttonClass} mt-5`} onClick={handleLogout}>Cerrar sesión</button>{error && <p className="mt-3 text-sm text-red-700">{error}</p>}</div></main>;

  return <main className="min-h-screen bg-[#fbf7f4] px-4 py-6 text-[#49313b] sm:px-6"><div className="mx-auto max-w-5xl"><header className="mb-7 flex items-center justify-between gap-3"><div><p className="text-xs uppercase tracking-[.25em] text-[#a46b7e]">The Porch 21</p><h1 className="mt-1 text-3xl">Administración</h1><p className="mt-1 text-sm text-[#806c73]">Gestiona el menú y la información del negocio.</p></div><button className="rounded-xl border border-[#ead9dd] bg-white p-3" onClick={handleLogout} aria-label="Cerrar sesión"><LogOut size={18} /></button></header>
    <nav className="mb-5 flex flex-wrap gap-2"><button onClick={() => setTab("products")} className={`rounded-xl px-4 py-3 text-sm ${tab === "products" ? "bg-[#713b50] text-white" : "bg-white"}`}><Package className="mr-2 inline" size={16}/>Productos</button><button onClick={() => setTab("hours")} className={`rounded-xl px-4 py-3 text-sm ${tab === "hours" ? "bg-[#713b50] text-white" : "bg-white"}`}><Clock3 className="mr-2 inline" size={16}/>Horarios</button></nav>
    {message && <p className="mb-4 rounded-xl bg-[#e9f4e9] p-3 text-sm text-green-900">{message}</p>}{error && <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    {tab === "products" && <section className="rounded-3xl bg-white p-4 shadow-sm sm:p-6"><div className="mb-5 flex items-center justify-between gap-3"><div><h2 className="text-xl">Productos</h2><p className="text-sm text-[#806c73]">{products.length} productos registrados</p></div><button className={buttonClass} onClick={newProduct}><Plus size={17}/>Agregar</button></div><div className="space-y-3">{sortedProducts.map((p) => <article key={p.id} className="flex items-center gap-3 rounded-2xl border border-[#f0e5e8] p-3">{p.image_url ? <img src={p.image_url} alt="" className="h-14 w-14 rounded-xl object-cover"/> : <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#fbf0f3]"><ImagePlus size={20}/></div>}<div className="min-w-0 flex-1"><p className="truncate font-semibold">{p.name}</p><p className="text-xs text-[#806c73]">{p.category_title} · {p.price}</p></div><button className="rounded-lg p-2 hover:bg-[#fbf0f3]" onClick={() => edit(p)} aria-label="Editar"><Pencil size={17}/></button><button className="rounded-lg p-2 text-red-700 hover:bg-red-50" onClick={() => handleDelete(p.id)} aria-label="Eliminar"><Trash2 size={17}/></button></article>)}</div></section>}
    {tab === "edit" && <form onSubmit={handleSave} className="rounded-3xl bg-white p-5 shadow-sm sm:p-7"><div className="mb-5 flex items-center justify-between"><h2 className="text-xl">{form.id ? "Editar producto" : "Nuevo producto"}</h2><button type="button" className="text-sm underline" onClick={() => setTab("products")}>Cancelar</button></div><label className="mb-2 block text-sm">Categoría</label><select className={`${inputClass} mb-4`} value={form.category_key} onChange={(e) => changeCategory(e.target.value)}>{categories.map((c) => <option key={c.key} value={c.key}>{c.title}</option>)}</select><label className="mb-2 block text-sm">Nombre del producto</label><input className={`${inputClass} mb-4`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required/><div className="grid gap-4 sm:grid-cols-2"><div><label className="mb-2 block text-sm">Precio</label><input className={`${inputClass} mb-4`} value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="$7.50" required/></div><div><label className="mb-2 block text-sm">Precio DoorDash</label><input className={`${inputClass} mb-4`} value={form.doordash_price || ""} onChange={(e) => setForm({ ...form, doordash_price: e.target.value })} placeholder="$8.99"/></div></div><label className="mb-2 block text-sm">Fotografía</label><input className={`${inputClass} mb-3`} type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => setImageFile(e.target.files?.[0] || null)}/>{form.image_url && <img src={form.image_url} alt="Vista previa" className="mb-4 h-28 w-28 rounded-xl object-cover"/>}<label className="mb-5 flex items-center gap-2 text-sm"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })}/>Mostrar en la página pública</label><button className={buttonClass} disabled={busy}><Save size={17}/>{busy ? "Guardando…" : "Guardar producto"}</button></form>}
    {tab === "hours" && <form onSubmit={handleHours} className="rounded-3xl bg-white p-5 shadow-sm sm:p-7"><h2 className="text-xl">Horarios del negocio</h2><p className="mb-4 mt-2 text-sm text-[#806c73]">Escribe un día por línea. Ejemplo: Monday: 10 AM – 6 PM.</p><textarea className={`${inputClass} min-h-48`} value={hours} onChange={(e) => setHours(e.target.value)} /><button className={`${buttonClass} mt-4`} disabled={busy}><Save size={17}/>Guardar horarios</button></form>}
  </div></main>;
}
