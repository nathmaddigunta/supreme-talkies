import { useState } from 'react';

const STATUSES = ['Pre Production', 'Shooting', 'Post Production', 'Ready To Release', 'Released'];
const GENRES = ['Action', 'Drama', 'Comedy', 'Thriller', 'Romance', 'Horror', 'Documentary', 'Other'];

export default function FilmForm({ initial = {}, onSubmit, loading }) {
  const [form, setForm] = useState({
    title: initial.title || '',
    genre: initial.genre || '',
    synopsis: initial.synopsis || '',
    status: initial.status || 'Pre Production',
    tentativeReleaseDate: initial.tentativeReleaseDate?.split('T')[0] || '',
    fixedReleaseDate: initial.fixedReleaseDate?.split('T')[0] || '',
    trailerUrl: initial.trailerUrl || '',
    cast: initial.cast?.map(c => `${c.name}${c.role ? ` (${c.role})` : ''}`).join('\n') || '',
    director: initial.crew?.director || '',
    writer: initial.crew?.writer || '',
    dop: initial.crew?.dop || '',
    editor: initial.crew?.editor || '',
    musicDirector: initial.crew?.musicDirector || '',
  });
  const [poster, setPoster] = useState(null);
  const [banner, setBanner] = useState(null);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData();
    const castArr = form.cast
      .split('\n')
      .filter(Boolean)
      .map((line) => {
        const match = line.match(/^(.+?)\s*\((.+?)\)$/);
        return match ? { name: match[1].trim(), role: match[2].trim() } : { name: line.trim(), role: '' };
      });
    const crew = {
      director: form.director, writer: form.writer,
      dop: form.dop, editor: form.editor, musicDirector: form.musicDirector,
    };
    Object.entries(form).forEach(([k, v]) => {
      if (!['cast', 'director', 'writer', 'dop', 'editor', 'musicDirector'].includes(k))
        fd.append(k, v);
    });
    fd.append('cast', JSON.stringify(castArr));
    fd.append('crew', JSON.stringify(crew));
    if (poster) fd.append('poster', poster);
    if (banner) fd.append('banner', banner);
    onSubmit(fd);
  };

  const field = (label, key, type = 'text', opts = {}) => (
    <div>
      <label>{label}</label>
      <input type={type} value={form[key]} onChange={set(key)} {...opts} />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {field('Film Title *', 'title', 'text', { required: true })}
        <div>
          <label>Genre *</label>
          <select value={form.genre} onChange={set('genre')} required>
            <option value="">Select genre</option>
            {GENRES.map(g => <option key={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label>Status</label>
          <select value={form.status} onChange={set('status')}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        {field('Tentative Release Date', 'tentativeReleaseDate', 'date')}
        {field('Fixed Release Date', 'fixedReleaseDate', 'date')}
        {field('Trailer YouTube URL', 'trailerUrl', 'url')}
      </div>

      <div>
        <label>Synopsis</label>
        <textarea rows={4} value={form.synopsis} onChange={set('synopsis')} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label>Poster Image</label>
          {initial.posterUrl && <img src={initial.posterUrl} className="w-20 h-28 object-cover mb-2 rounded" />}
          <input type="file" accept="image/*" onChange={e => setPoster(e.target.files[0])} className="text-sm" />
        </div>
        <div>
          <label>Banner Image</label>
          {initial.bannerUrl && <img src={initial.bannerUrl} className="w-full h-20 object-cover mb-2 rounded" />}
          <input type="file" accept="image/*" onChange={e => setBanner(e.target.files[0])} className="text-sm" />
        </div>
      </div>

      <div>
        <label>Cast Members (one per line, e.g. &quot;Rajesh Kumar (Lead)&quot;)</label>
        <textarea rows={4} value={form.cast} onChange={set('cast')} placeholder="Name (Role)" />
      </div>

      <div>
        <p className="text-orange-500 text-xs font-semibold uppercase tracking-widest mb-3">Crew</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[['Director','director'],['Writer','writer'],['DOP','dop'],['Editor','editor'],['Music Director','musicDirector']]
            .map(([l,k]) => field(l, k))}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-orange-500 hover:bg-orange-600 text-black font-bold px-6 py-3 rounded transition-colors disabled:opacity-50"
      >
        {loading ? 'Saving...' : 'Save Film'}
      </button>
    </form>
  );
}
