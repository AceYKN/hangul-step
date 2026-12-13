// For deterministic error, cancellation and stale event tests. tests/audio.mjs
// exercises real MP3 decoding and playback separately.
export function mockMedia(){
 window.media={calls:[],blocked:false}
 window.Audio=class{
   constructor(path){
     if(media.blocked)throw Error('unavailable')
     this.path=path
   }
   play(){media.calls.push(this);this.onplaying()}
   pause(){}
   get text(){
     const words=[...course.map(l=>l.word),...stageListening.map(r=>r[0]),...stageDictation.map(r=>r[1])]
     for(const [,items] of Object.values(earPractice))
       for(const group of items)for(const [w] of group.rows||group)words.push(w)
     return words.find(w=>clipPath(w)===this.path)
   }
 }
 localStorage.setItem('hangul-step.ja','off')
}
