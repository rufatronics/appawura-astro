import d from '../data/products.json';
export {default as shop} from '../data/settings.json';
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const products=(d.products||[]).map((p,i,a)=>({...p,slug:slug(p.name)+(a.findIndex(x=>slug(x.name)===slug(p.name))<i?'-'+i:'')}));
const files=import.meta.glob('../images/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}',{eager:true});
export const img=p=>p.photo?files['../images/'+decodeURI(p.photo).split('/').pop()]?.default:undefined;
export const naira=n=>'₦'+Number(n||0).toLocaleString('en-NG');
