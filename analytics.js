/* Optional analytics on public marketing pages only. No permit, planner or customer data. */
(function(){
"use strict";
var id="G-DXMKXX6V45", key="pdm_analytics_preference_v1", choice=null, started=false;
if(!["/","/index.html","/about.html","/contact.html","/distribution.html","/gallery.html","/nevada-casitas.html","/products.html","/projects.html"].includes(location.pathname))return;
try{choice=localStorage.getItem(key);}catch(e){}
function remember(v){choice=v;try{localStorage.setItem(key,v);}catch(e){}}
function start(){
 if(started){window["ga-disable-"+id]=false;window.gtag("consent","update",{analytics_storage:"granted"});return;}
 started=true;window["ga-disable-"+id]=false;window.dataLayer=window.dataLayer||[];
 window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
 window.gtag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
 window.gtag("js",new Date());
 var page=new URL(location.origin+location.pathname), ref="";
 try{if(document.referrer){var u=new URL(document.referrer);ref=u.origin+u.pathname;}}catch(e){}
 ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","utm_id"].forEach(function(k){var v=new URLSearchParams(location.search).get(k);if(v&&/^[a-zA-Z0-9_. +%-]{1,100}$/.test(v))page.searchParams.set(k,v);});
 window.gtag("config",id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:page.href,page_referrer:ref,send_page_view:true});
 var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+id;document.head.appendChild(s);
}
function stop(){window["ga-disable-"+id]=true;if(started&&window.gtag)window.gtag("consent","update",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});document.cookie.split(";").forEach(function(c){var n=c.split("=")[0].trim();if(n==="_ga"||n.indexOf("_ga_")===0)["","; domain="+location.hostname,"; domain=.perfectdreammodular.com"].forEach(function(d){document.cookie=n+"=; Max-Age=0; path=/"+d;});});}
if(choice==="allow")start();else window["ga-disable-"+id]=true;
function setup(){
 var p=document.createElement("section");p.setAttribute("aria-label","Analytics preferences");p.style.cssText="box-sizing:border-box;position:fixed;z-index:10000;bottom:12px;left:12px;right:12px;max-width:520px;margin:auto;padding:16px;background:#fff;color:#111;border:1px solid #777;border-radius:12px;box-shadow:0 4px 20px #0004;font:14px/1.45 system-ui,sans-serif;";
 var t=document.createElement("p");t.style.cssText="margin:0 0 12px;color:#111";t.textContent="Optional analytics helps improve Perfect Dream Modular. We do not send form contents or permit data to Analytics. Advertising personalization is disabled.";p.appendChild(t);
 function button(label,action){var b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="padding:9px 12px;margin:0 8px 4px 0;border:1px solid #333;border-radius:6px;background:white;color:#111;cursor:pointer";b.addEventListener("click",action);p.appendChild(b);}
 button("Allow analytics",function(){remember("allow");start();p.hidden=true;});button("Decline analytics",function(){remember("decline");stop();p.hidden=true;});p.hidden=choice==="allow"||choice==="decline";document.body.appendChild(p);
 var prefs=document.createElement("button");prefs.type="button";prefs.textContent="Analytics preferences";prefs.style.cssText="display:block;margin:12px auto;padding:6px 10px;border:1px solid currentColor;border-radius:5px;background:#fff;color:#111;cursor:pointer";prefs.addEventListener("click",function(){p.hidden=false;p.querySelector("button").focus();});(document.querySelector("footer")||document.body).appendChild(prefs);
}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a||choice!=="allow"||!started)return;var h=a.getAttribute("href")||"",name=/^mailto:/i.test(h)?"email_contact_click":/^tel:/i.test(h)?"phone_contact_click":null;if(name)window.gtag("event",name,{send_to:id,page_location:location.origin+location.pathname});});
document.addEventListener("submit",function(e){if(choice==="allow"&&started&&e.target&&e.target.tagName==="FORM"&&/https:\/\/formsend\.co\//i.test(e.target.action||""))window.gtag("event","project_inquiry_submitted",{send_to:id,page_location:location.origin+location.pathname});},true);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setup);else setup();
})();
