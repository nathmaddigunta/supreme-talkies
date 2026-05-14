const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../utils/cloudinary');
const {
  getFilms, getFilm, createFilm, updateFilm, deleteFilm
} = require('../controllers/filmController');

const uploadFields = upload.fields([
  { name: 'poster', maxCount: 1 },
  { name: 'banner', maxCount: 1 },
]);

router.route('/')
  .get(protect, getFilms)
  .post(protect, uploadFields, createFilm);

router.route('/:id')
  .get(protect, getFilm)
  .put(protect, uploadFields, updateFilm)
  .delete(protect, deleteFilm);

module.exports = router;
