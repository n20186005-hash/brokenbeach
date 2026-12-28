export default {async fetch(request,env){
 const url=new URL(request.url);
 if(['brokenbeach.org','www.brokenbeach.org'].includes(url.hostname)&&(url.protocol!=='https:'||url.hostname!=='brokenbeach.org')){url.protocol='https:';url.hostname='brokenbeach.org';url.port='';return Response.redirect(url.toString(),301);}
 if(url.pathname==='/api/weather'||url.pathname==='/api/tide'){
  if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
  const headers={'Cache-Control':'no-store','Content-Type':'application/json'};
  const body=request.method==='HEAD'?null:JSON.stringify({error:'Model endpoint retired'});
  return new Response(body,{status:410,headers});
 }
 const isAssetLike=/\.[a-z0-9]+$/i.test(url.pathname)||url.pathname==='/404.html';
 if(url.pathname!=='/'&&!url.pathname.endsWith('/')&&!isAssetLike){url.pathname+='/';return Response.redirect(url.toString(),301);}
 const notFoundPage=['/404','/404/','/404.html'].includes(url.pathname);
 const assetRequest=notFoundPage?new Request(new URL('/__not_found__',url),request):request;
 const response=await env.ASSETS.fetch(assetRequest);if(response.status===404||notFoundPage){const headers=new Headers(response.headers);headers.set('X-Robots-Tag','noindex, follow');return new Response(request.method==='HEAD'?null:response.body,{status:404,headers});}return response;
}};
