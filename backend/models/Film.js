const mongoose = require('mongoose');
const slugify = require('slugify');

const crewSchema = new mongoose.Schema({
  director: String,
  writer: String,
  dop: String,
  editor: String,
  musicDirector: String,
});

const castMemberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: String,
});

const filmSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    genre: { type: String, required: true },
    synopsis: { type: String },
    status: {
      type: String,
      enum: ['Pre Production', 'Shooting', 'Post Production', 'Ready To Release', 'Released'],
      default: 'Pre Production',
    },
    tentativeReleaseDate: { type: Date },
    fixedReleaseDate: { type: Date },
    posterUrl: { type: String },
    bannerUrl: { type: String },
    trailerUrl: { type: String },
    cast: [castMemberSchema],
    crew: crewSchema,
  },
  { timestamps: true }
);

// Auto-generate slug before save
filmSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true }) + '-' + Date.now();
  }
  next();
});

module.exports = mongoose.model('Film', filmSchema);
