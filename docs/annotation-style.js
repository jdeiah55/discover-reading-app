(function(root){
 const colours={gold:{label:'Golden paper',ink:'#e8bd4e',paper:'#f5dfa0'},rose:{label:'Rose',ink:'#e39aab',paper:'#f5ccd4'},sage:{label:'Sage',ink:'#91b990',paper:'#d8e6bd'},sky:{label:'Sky blue',ink:'#81b7da',paper:'#cce5f3'},lavender:{label:'Lavender',ink:'#b09bd9',paper:'#e0d4ef'}};
 const valid=value=>Object.hasOwn(colours,value),forVibe=vibe=>({academic:'lavender',hopeful:'sage',dark:'rose',mystery:'sky',adventure:'sage',romantic:'rose'}[vibe]||'gold');
 root.AnnotationStyle={colours,valid,forVibe};
})(typeof globalThis!=='undefined'?globalThis:this);
