'use strict';
(() => {
 if(window.DiscoverStorage?.mode!=='presentation')return;
 const store=DiscoverStorage;
 if(!store.getItem('discover-enrichment-batches-v1'))store.setItem('discover-enrichment-batches-v1',JSON.stringify({automationVersion:1,identityVersion:2,autoNew:false}));
 window.DiscoverPresentationSeedReady=(async()=>{
  const response=await fetch(new URL('presentation-reviewed.json',location.href));
  if(!response.ok)throw Error('The reviewed presentation metadata could not be loaded.');
  const records=await response.json(),find=LibraryMetadata.find;
  LibraryMetadata.find=(title,author)=>records.find(r=>BookCore.normalize(r.title)===BookCore.normalize(title)&&BookCore.normalize(r.author)===BookCore.normalize(author))||find(title,author);
  if(document.readyState==='loading')await new Promise(resolve=>document.addEventListener('DOMContentLoaded',resolve,{once:true}));
  for(let i=0;i<200&&!window.PersonalLibrary;i++)await new Promise(resolve=>setTimeout(resolve,50));
  if(!window.PersonalLibrary)throw Error('The presentation library could not start. Refresh and try again.');
  const marker='discover-presentation-seed-public-domain-v2';
  // Repair an interrupted first seed once; later visits preserve intentional membership edits.
  if(!store.getItem(marker)){PersonalLibrary.merge("Title,Author\nBeach Read,Emily Henry\nBook Lovers,Emily Henry\n\"Butcher & Blackbird (The Ruinous Love Trilogy, #1)\",Brynne Weaver\n\"Get a Life, Chloe Brown (The Brown Sisters, #1)\",Talia Hibbert\n\"It Happened One Summer (Bellinger Sisters, #1)\",Tessa Bailey\n\"Lovelight Farms (Lovelight, #1)\",B.K. Borison\nLove and Other Words,Christina Lauren\n\"You Deserve Each Other (You Deserve Each Other, #1)\",Sarah Hogle\nWindow Shopping,Tessa Bailey\nThe Soulmate Equation,Christina Lauren\nThe Night Circus,Erin Morgenstern\n\"Six of Crows (Six of Crows, #1)\",Leigh Bardugo\n\"Shadow and Bone (Shadow and Bone, #1)\",Leigh Bardugo\n\"Throne of Glass (Throne of Glass, #1)\",Sarah J. Maas\n\"Daughter of No Worlds (The War of Lost Hearts, #1)\",Carissa Broadbent\n\"The Serpent and the Wings of Night (Crowns of Nyaxia, #1)\",Carissa Broadbent\n\"The Bridge Kingdom (The Bridge Kingdom, #1)\",Danielle L. Jensen\n\"Defy the Night (Defy the Night, #1)\",Brigid Kemmerer\n\"Red Queen (Red Queen, #1)\",Victoria Aveyard\n\"Shatter Me (Shatter Me, #1)\",Tahereh Mafi\n\"Nocticadia (Nocticadia, #1)\",Keri Lake\n\"Her Soul to Take (Souls Trilogy, #1)\",Harley Laroux\n\"Neon Gods (Dark Olympus, #1)\",Katee Robert\n\"Stone Heart (Dark Olympus, #0.5)\",Katee Robert\n\"Brutal Prince (Brutal Birthright, #1)\",Sophie Lark\nThe Adventures of Sherlock Holmes,Arthur Conan Doyle\nPride and Prejudice,Jane Austen\nThe Secret Garden,Frances Hodgson Burnett\nThe Time Machine,H. G. Wells\nTreasure Island,Robert Louis Stevenson\n",'Discover-Demo-30.csv');store.setItem(marker,'complete');}
  else PersonalLibrary.refreshMetadata();
  window.DiscoverPresentationDemo={version:2,titles:30,collection:'public-domain-v2'};
 })();
 window.DiscoverPresentationSeedReady.catch(()=>{});
})();
