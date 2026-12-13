import {readFileSync,writeFileSync} from 'node:fs'
const read = name => readFileSync('src/'+name,'utf8')
const code = ['course.js','guide.js','engine.js','blind.js','ime.js','stage-zero.js','app.js'].map(read).join('\n')
const html = read('page.html').replace('/*STYLE*/',()=>read('style.css'))
  .replace('<!--ART-->',()=>read('hero.svg')).replace('/*CODE*/',()=>code)
writeFileSync('index.html',html)
