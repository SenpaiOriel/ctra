module.exports = function (grunt) {
  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),

    copy: {
      js: {
        expand: true,
        cwd: 'src',
        src: 'js/**/*.js',
        dest: 'dist/'
      }
    },

    sass: {
      dist: {
        options: {
          implementation: require('sass'),
          style: 'expanded',
          sourceMap: false
        },
        files: {
          'dist/css/main.css': 'src/scss/main.scss'
        }
      }
    },

    watch: {
      sass: {
        files: ['src/scss/**/*.scss'],
        tasks: ['sass']
      },
      js: {
        files: ['src/js/**/*.js'],
        tasks: ['copy:js']
      }
    }
  });

  grunt.loadNpmTasks('grunt-contrib-copy');
  grunt.loadNpmTasks('grunt-contrib-sass');
  grunt.loadNpmTasks('grunt-contrib-watch');

  grunt.registerTask('default', ['sass', 'copy']);
  grunt.registerTask('dev', ['sass', 'copy', 'watch']);
};
