var gulp = require('gulp');
var ts = require('gulp-typescript');
var tsProject = ts.createProject('tsconfig.json');

gulp.task('move-dev-config', function() {
  return gulp.src(['./src/test-config.json', './src/dev-config.json'], { allowEmpty: true })
    .pipe(gulp.dest('built'));
});

gulp.task('move-test-config', function() {
  return gulp.src('./src/test/mocha.opts')
    .pipe(gulp.dest('built/test'));
});

function scripts() {
  return tsProject.src()
    .pipe(tsProject())
    .js.pipe(gulp.dest('built'));
}

gulp.task('scripts', scripts);
gulp.task('default', gulp.series(
  gulp.parallel('move-dev-config', 'move-test-config'),
  scripts
));

gulp.task('watch', gulp.series(scripts, function watchFiles() {
  return gulp.watch('src/**/*.ts', scripts);
}));
