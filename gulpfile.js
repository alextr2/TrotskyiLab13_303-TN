const { src, dest, series, parallel, watch } = require('gulp');
const sass     = require('gulp-sass')(require('sass'));
const concat   = require('gulp-concat');
const cssnano  = require('gulp-cssnano');
const uglify   = require('gulp-uglify');
const rename   = require('gulp-rename');
const imagemin = require('gulp-imagemin');
const del      = require('del');

const paths = {
  html:   { src: 'src/*.html',         dest: 'dist/' },
  styles: { src: 'src/scss/**/*.scss', dest: 'dist/css/' },
  js:     { src: 'src/js/**/*.js',     dest: 'dist/js/' },
  img:    { src: 'src/img/**/*',       dest: 'dist/img/' }
};

function clean() {
  return del(['dist']);
}

function html() {
  return src(paths.html.src).pipe(dest(paths.html.dest));
}

function styles() {
  return src(paths.styles.src)
    .pipe(sass().on('error', sass.logError))
    .pipe(concat('style.css'))
    .pipe(dest(paths.styles.dest))
    .pipe(cssnano())
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest(paths.styles.dest));
}

function scripts() {
  return src(paths.js.src)
    .pipe(concat('main.js'))
    .pipe(dest(paths.js.dest))
    .pipe(uglify())
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest(paths.js.dest));
}

function images() {
  return src(paths.img.src)
    .pipe(imagemin())
    .pipe(dest(paths.img.dest));
}

function watchFiles() {
  watch(paths.html.src, html);
  watch(paths.styles.src, styles);
  watch(paths.js.src, scripts);
  watch(paths.img.src, images);
}

const build = series(clean, parallel(html, styles, scripts, images));

exports.clean   = clean;
exports.html    = html;
exports.styles  = styles;
exports.scripts = scripts;
exports.images  = images;
exports.watch   = watchFiles;
exports.build   = build;
exports.default = series(build, watchFiles);