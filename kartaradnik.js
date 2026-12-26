onmessage=({data:e})=>{!e?.id||e.type==="<response>"||e.type==="<cancel>"||postMessage({id:e.id,type:"<response>",origin:e.origin,sourceMapId:null,targetMapId:e.sourceMapId,error:null,data:null})};
