const Film = require('../models/Film');

// GET all films
const getFilms = async (req, res) => {
  const { search, status } = req.query;
  const query = {};
  if (search) query.title = { $regex: search, $options: 'i' };
  if (status) query.status = status;
  const films = await Film.find(query).sort({ updatedAt: -1 });
  res.json(films);
};

// GET single film by id
const getFilm = async (req, res) => {
  const film = await Film.findById(req.params.id);
  if (!film) return res.status(404).json({ message: 'Film not found' });
  res.json(film);
};

// Helper: build full URL for uploaded file
const fileUrl = (req, file) => {
  if (!file) return '';
  return `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;
};

// POST create film
const createFilm = async (req, res) => {
  try {
    const { title, genre, synopsis, status, tentativeReleaseDate,
      fixedReleaseDate, trailerUrl, cast, crew } = req.body;

    const posterUrl = req.files?.poster?.[0] ? fileUrl(req, req.files.poster[0]) : '';
    const bannerUrl = req.files?.banner?.[0] ? fileUrl(req, req.files.banner[0]) : '';

    const film = await Film.create({
      title, genre, synopsis, status,
      tentativeReleaseDate: tentativeReleaseDate || null,
      fixedReleaseDate: fixedReleaseDate || null,
      posterUrl, bannerUrl, trailerUrl,
      cast: cast ? JSON.parse(cast) : [],
      crew: crew ? JSON.parse(crew) : {},
    });
    res.status(201).json(film);
  } catch (err) {
    console.error('Create film error:', err);
    res.status(500).json({ message: err.message || 'Failed to create film' });
  }
};

// PUT update film
const updateFilm = async (req, res) => {
  try {
    const film = await Film.findById(req.params.id);
    if (!film) return res.status(404).json({ message: 'Film not found' });

    const { title, genre, synopsis, status, tentativeReleaseDate,
      fixedReleaseDate, trailerUrl, cast, crew } = req.body;

    if (title) film.title = title;
    if (genre) film.genre = genre;
    if (synopsis !== undefined) film.synopsis = synopsis;
    if (status) film.status = status;
    if (tentativeReleaseDate !== undefined) film.tentativeReleaseDate = tentativeReleaseDate || null;
    if (fixedReleaseDate !== undefined) film.fixedReleaseDate = fixedReleaseDate || null;
    if (trailerUrl !== undefined) film.trailerUrl = trailerUrl;
    if (cast) film.cast = JSON.parse(cast);
    if (crew) film.crew = JSON.parse(crew);

    if (req.files?.poster?.[0]) film.posterUrl = fileUrl(req, req.files.poster[0]);
    if (req.files?.banner?.[0]) film.bannerUrl = fileUrl(req, req.files.banner[0]);

    const updated = await film.save();
    res.json(updated);
  } catch (err) {
    console.error('Update film error:', err);
    res.status(500).json({ message: err.message || 'Failed to update film' });
  }
};

// DELETE film
const deleteFilm = async (req, res) => {
  const film = await Film.findByIdAndDelete(req.params.id);
  if (!film) return res.status(404).json({ message: 'Film not found' });
  res.json({ message: 'Film deleted' });
};

module.exports = { getFilms, getFilm, createFilm, updateFilm, deleteFilm };
