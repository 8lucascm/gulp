// Importa os módulos necessários
const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const cleanCSS = require("gulp-clean-css");
const uglify = require("gulp-uglify");
const imagemin = require("gulp-imagemin");
const rename = require("gulp-rename");
const browserSync = require("browser-sync").create();

// Caminhos dos arquivos
const paths = {
  styles: {
    src: "source/scss/**/*.scss",
    dest: "dist/css"
  },
  scripts: {
    src: "source/js/**/*.js",
    dest: "dist/js"
  },
  images: {
    src: "source/images/**/*",
    dest: "dist/images"
  },
  html: {
    src: "./*.html"
  }
};

// Tarefa: compilar SASS + minificar CSS
function styles() {
  return gulp.src(paths.styles.src)
    .pipe(sass().on("error", sass.logError))
    .pipe(cleanCSS())
    .pipe(rename({ suffix: ".min" }))
    .pipe(gulp.dest(paths.styles.dest))
    .pipe(browserSync.stream());
}

// Tarefa: minificar JavaScript
function scripts() {
  return gulp.src(paths.scripts.src)
    .pipe(uglify())
    .pipe(rename({ suffix: ".min" }))
    .pipe(gulp.dest(paths.scripts.dest))
    .pipe(browserSync.stream());
}

// Tarefa: otimizar imagens
function images() {
  return gulp.src(paths.images.src)
    .pipe(imagemin())
    .pipe(gulp.dest(paths.images.dest));
}

// Servidor + Watch
function serve() {
  browserSync.init({
    server: {
      baseDir: "./"
    }
  });

  gulp.watch(paths.styles.src, styles);
  gulp.watch(paths.scripts.src, scripts);
  gulp.watch(paths.images.src, images);
  gulp.watch(paths.html.src).on("change", browserSync.reload);
}

// Exporta as tarefas
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.serve = serve;
exports.default = gulp.parallel(styles, scripts, images, serve);
