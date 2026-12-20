/* M-Tech Business Solutions — Operations Centre backend, built 2026-12-20 from Vendor.gs, VendorEC.gs, Security.gs, Core.gs, Ops.gs, Seed.gs, Knowledge.gs, Pricing.gs, Advisor.gs, Accept.gs, Files.gs, Portal.gs, Passkeys.gs.
   Paste this whole file into Code.gs in the Apps Script editor (replace everything), save, run setup,
   then Deploy > Manage deployments > Edit > New version. Steps: backend/SETUP.md. */

/* ======================= Vendor.gs ======================= */
/** Bundled crypto for the KCM backend: @noble/hashes (argon2id, hmac, sha1, sha256) and @noble/ciphers (aes-gcm).
 * MIT License, (c) Paul Miller (paulmillr.com). Audited libraries. Rebuild: see scripts/build_backend.py. Do not edit. */
(()=>{var gt=BigInt(4294967295),$t=BigInt(32);function Qt(e,t=!1){return t?{h:Number(e&gt),l:Number(e>>$t&gt)}:{h:Number(e>>$t&gt)|0,l:Number(e&gt)|0}}var J=(e,t,n)=>e>>>n|t<<32-n,$=(e,t,n)=>e<<32-n|t>>>n,yt=(e,t,n)=>e<<64-n|t>>>n-32,wt=(e,t,n)=>e>>>n-32|t<<64-n,At=(e,t)=>t,mt=(e,t)=>e;function vt(e,t,n,r){let s=(t>>>0)+(r>>>0);return{h:e+n+(s/2**32|0)|0,l:s|0}}var it=(e,t,n)=>(e>>>0)+(t>>>0)+(n>>>0),ct=(e,t,n,r)=>t+n+r+(e/2**32|0)|0;function Ee(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"}function Q(e){if(!Number.isSafeInteger(e)||e<0)throw new Error("positive integer expected, got "+e)}function _(e,...t){if(!Ee(e))throw new Error("Uint8Array expected");if(t.length>0&&!t.includes(e.length))throw new Error("Uint8Array expected of length "+t+", got length="+e.length)}function te(e){if(typeof e!="function"||typeof e.create!="function")throw new Error("Hash should be wrapped by utils.createHasher");Q(e.outputLen),Q(e.blockLen)}function G(e,t=!0){if(e.destroyed)throw new Error("Hash instance has been destroyed");if(t&&e.finished)throw new Error("Hash#digest() has already been called")}function Bt(e,t){_(e);let n=t.outputLen;if(e.length<n)throw new Error("digestInto() expects output buffer of length at least "+n)}function tt(e){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}function Z(e){return new Uint32Array(e.buffer,e.byteOffset,Math.floor(e.byteLength/4))}function A(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function Ut(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function C(e,t){return e<<32-t|e>>>t}function Ht(e,t){return e<<t|e>>>32-t>>>0}var ee=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function ne(e){return e<<24&4278190080|e<<8&16711680|e>>>8&65280|e>>>24&255}var O=ee?e=>e:e=>ne(e);function Se(e){for(let t=0;t<e.length;t++)e[t]=ne(e[t]);return e}var Y=ee?e=>e:Se;function re(e){if(typeof e!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(e))}function k(e){return typeof e=="string"&&(e=re(e)),_(e),e}function Lt(e){return typeof e=="string"&&(e=re(e)),_(e),e}var N=class{};function Et(e){let t=r=>e().update(k(r)).digest(),n=e();return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.create=()=>e(),t}function oe(e){let t=(r,s)=>e(s).update(k(r)).digest(),n=e({});return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.create=r=>e(r),t}var se=Uint8Array.from([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,14,10,4,8,9,15,13,6,1,12,0,2,11,7,5,3,11,8,12,0,5,2,15,13,10,14,3,6,7,1,9,4,7,9,3,1,13,12,11,14,2,6,5,10,4,0,15,8,9,0,5,7,2,4,10,15,14,1,11,12,6,8,3,13,2,12,6,10,0,11,8,3,4,13,7,5,15,14,1,9,12,5,1,15,14,13,4,10,0,7,6,3,9,2,8,11,13,11,7,14,12,1,3,9,5,0,15,4,8,6,2,10,6,15,14,9,11,3,0,8,12,2,13,7,1,4,10,5,10,2,8,4,7,6,1,5,15,11,9,14,3,12,13,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,14,10,4,8,9,15,13,6,1,12,0,2,11,7,5,3,11,8,12,0,5,2,15,13,10,14,3,6,7,1,9,4,7,9,3,1,13,12,11,14,2,6,5,10,4,0,15,8,9,0,5,7,2,4,10,15,14,1,11,12,6,8,3,13,2,12,6,10,0,11,8,3,4,13,7,5,15,14,1,9]);function _e(e,t,n,r){if(typeof e.setBigUint64=="function")return e.setBigUint64(t,n,r);let s=BigInt(32),o=BigInt(4294967295),i=Number(n>>s&o),c=Number(n&o),h=r?4:0,f=r?0:4;e.setUint32(t+h,i,r),e.setUint32(t+f,c,r)}function St(e,t,n){return e&t^~e&n}function _t(e,t,n){return e&t^e&n^t&n}var et=class extends N{constructor(t,n,r,s){super(),this.finished=!1,this.length=0,this.pos=0,this.destroyed=!1,this.blockLen=t,this.outputLen=n,this.padOffset=r,this.isLE=s,this.buffer=new Uint8Array(t),this.view=Ut(this.buffer)}update(t){G(this),t=k(t),_(t);let{view:n,buffer:r,blockLen:s}=this,o=t.length;for(let i=0;i<o;){let c=Math.min(s-this.pos,o-i);if(c===s){let h=Ut(t);for(;s<=o-i;i+=s)this.process(h,i);continue}r.set(t.subarray(i,i+c),this.pos),this.pos+=c,i+=c,this.pos===s&&(this.process(n,0),this.pos=0)}return this.length+=t.length,this.roundClean(),this}digestInto(t){G(this),Bt(t,this),this.finished=!0;let{buffer:n,view:r,blockLen:s,isLE:o}=this,{pos:i}=this;n[i++]=128,A(this.buffer.subarray(i)),this.padOffset>s-i&&(this.process(r,0),i=0);for(let l=i;l<s;l++)n[l]=0;_e(r,s-8,BigInt(this.length*8),o),this.process(r,0);let c=Ut(t),h=this.outputLen;if(h%4)throw new Error("_sha2: outputLen should be aligned to 32bit");let f=h/4,a=this.get();if(f>a.length)throw new Error("_sha2: outputLen bigger than state");for(let l=0;l<f;l++)c.setUint32(4*l,a[l],o)}digest(){let{buffer:t,outputLen:n}=this;this.digestInto(t);let r=t.slice(0,n);return this.destroy(),r}_cloneInto(t){t||(t=new this.constructor),t.set(...this.get());let{blockLen:n,buffer:r,length:s,finished:o,destroyed:i,pos:c}=this;return t.destroyed=i,t.finished=o,t.length=s,t.pos=c,s%n&&t.buffer.set(r),t}clone(){return this._cloneInto()}},v=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var U=Uint32Array.from([4089235720,1779033703,2227873595,3144134277,4271175723,1013904242,1595750129,2773480762,2917565137,1359893119,725511199,2600822924,4215389547,528734635,327033209,1541459225]),u=new Uint32Array(32);function W(e,t,n,r,s,o){let i=s[o],c=s[o+1],h=u[2*e],f=u[2*e+1],a=u[2*t],l=u[2*t+1],x=u[2*n],b=u[2*n+1],d=u[2*r],p=u[2*r+1],y=it(h,a,i);f=ct(y,f,l,c),h=y|0,{Dh:p,Dl:d}={Dh:p^f,Dl:d^h},{Dh:p,Dl:d}={Dh:At(p,d),Dl:mt(p,d)},{h:b,l:x}=vt(b,x,p,d),{Bh:l,Bl:a}={Bh:l^b,Bl:a^x},{Bh:l,Bl:a}={Bh:J(l,a,24),Bl:$(l,a,24)},u[2*e]=h,u[2*e+1]=f,u[2*t]=a,u[2*t+1]=l,u[2*n]=x,u[2*n+1]=b,u[2*r]=d,u[2*r+1]=p}function j(e,t,n,r,s,o){let i=s[o],c=s[o+1],h=u[2*e],f=u[2*e+1],a=u[2*t],l=u[2*t+1],x=u[2*n],b=u[2*n+1],d=u[2*r],p=u[2*r+1],y=it(h,a,i);f=ct(y,f,l,c),h=y|0,{Dh:p,Dl:d}={Dh:p^f,Dl:d^h},{Dh:p,Dl:d}={Dh:J(p,d,16),Dl:$(p,d,16)},{h:b,l:x}=vt(b,x,p,d),{Bh:l,Bl:a}={Bh:l^b,Bl:a^x},{Bh:l,Bl:a}={Bh:yt(l,a,63),Bl:wt(l,a,63)},u[2*e]=h,u[2*e+1]=f,u[2*t]=a,u[2*t+1]=l,u[2*n]=x,u[2*n+1]=b,u[2*r]=d,u[2*r+1]=p}function Ie(e,t={},n,r,s){if(Q(n),e<0||e>n)throw new Error("outputLen bigger than keyLen");let{key:o,salt:i,personalization:c}=t;if(o!==void 0&&(o.length<1||o.length>n))throw new Error("key length must be undefined or 1.."+n);if(i!==void 0&&i.length!==r)throw new Error("salt must be undefined or "+r);if(c!==void 0&&c.length!==s)throw new Error("personalization must be undefined or "+s)}var Vt=class extends N{constructor(t,n){super(),this.finished=!1,this.destroyed=!1,this.length=0,this.pos=0,Q(t),Q(n),this.blockLen=t,this.outputLen=n,this.buffer=new Uint8Array(t),this.buffer32=Z(this.buffer)}update(t){G(this),t=k(t),_(t);let{blockLen:n,buffer:r,buffer32:s}=this,o=t.length,i=t.byteOffset,c=t.buffer;for(let h=0;h<o;){this.pos===n&&(Y(s),this.compress(s,0,!1),Y(s),this.pos=0);let f=Math.min(n-this.pos,o-h),a=i+h;if(f===n&&!(a%4)&&h+f<o){let l=new Uint32Array(c,a,Math.floor((o-h)/4));Y(l);for(let x=0;h+n<o;x+=s.length,h+=n)this.length+=n,this.compress(l,x,!1);Y(l);continue}r.set(t.subarray(h,h+f),this.pos),this.pos+=f,this.length+=f,h+=f}return this}digestInto(t){G(this),Bt(t,this);let{pos:n,buffer32:r}=this;this.finished=!0,A(this.buffer.subarray(n)),Y(r),this.compress(r,0,!0),Y(r);let s=Z(t);this.get().forEach((o,i)=>s[i]=O(o))}digest(){let{buffer:t,outputLen:n}=this;this.digestInto(t);let r=t.slice(0,n);return this.destroy(),r}_cloneInto(t){let{buffer:n,length:r,finished:s,destroyed:o,outputLen:i,pos:c}=this;return t||(t=new this.constructor({dkLen:i})),t.set(...this.get()),t.buffer.set(n),t.destroyed=o,t.finished=s,t.length=r,t.pos=c,t.outputLen=i,t}clone(){return this._cloneInto()}},Nt=class extends Vt{constructor(t={}){let n=t.dkLen===void 0?64:t.dkLen;super(128,n),this.v0l=U[0]|0,this.v0h=U[1]|0,this.v1l=U[2]|0,this.v1h=U[3]|0,this.v2l=U[4]|0,this.v2h=U[5]|0,this.v3l=U[6]|0,this.v3h=U[7]|0,this.v4l=U[8]|0,this.v4h=U[9]|0,this.v5l=U[10]|0,this.v5h=U[11]|0,this.v6l=U[12]|0,this.v6h=U[13]|0,this.v7l=U[14]|0,this.v7h=U[15]|0,Ie(n,t,64,16,16);let{key:r,personalization:s,salt:o}=t,i=0;if(r!==void 0&&(r=k(r),i=r.length),this.v0l^=this.outputLen|i<<8|65536|1<<24,o!==void 0){o=k(o);let c=Z(o);this.v4l^=O(c[0]),this.v4h^=O(c[1]),this.v5l^=O(c[2]),this.v5h^=O(c[3])}if(s!==void 0){s=k(s);let c=Z(s);this.v6l^=O(c[0]),this.v6h^=O(c[1]),this.v7l^=O(c[2]),this.v7h^=O(c[3])}if(r!==void 0){let c=new Uint8Array(this.blockLen);c.set(r),this.update(c)}}get(){let{v0l:t,v0h:n,v1l:r,v1h:s,v2l:o,v2h:i,v3l:c,v3h:h,v4l:f,v4h:a,v5l:l,v5h:x,v6l:b,v6h:d,v7l:p,v7h:y}=this;return[t,n,r,s,o,i,c,h,f,a,l,x,b,d,p,y]}set(t,n,r,s,o,i,c,h,f,a,l,x,b,d,p,y){this.v0l=t|0,this.v0h=n|0,this.v1l=r|0,this.v1h=s|0,this.v2l=o|0,this.v2h=i|0,this.v3l=c|0,this.v3h=h|0,this.v4l=f|0,this.v4h=a|0,this.v5l=l|0,this.v5h=x|0,this.v6l=b|0,this.v6h=d|0,this.v7l=p|0,this.v7h=y|0}compress(t,n,r){this.get().forEach((h,f)=>u[f]=h),u.set(U,16);let{h:s,l:o}=Qt(BigInt(this.length));u[24]=U[8]^o,u[25]=U[9]^s,r&&(u[28]=~u[28],u[29]=~u[29]);let i=0,c=se;for(let h=0;h<12;h++)W(0,4,8,12,t,n+2*c[i++]),j(0,4,8,12,t,n+2*c[i++]),W(1,5,9,13,t,n+2*c[i++]),j(1,5,9,13,t,n+2*c[i++]),W(2,6,10,14,t,n+2*c[i++]),j(2,6,10,14,t,n+2*c[i++]),W(3,7,11,15,t,n+2*c[i++]),j(3,7,11,15,t,n+2*c[i++]),W(0,5,10,15,t,n+2*c[i++]),j(0,5,10,15,t,n+2*c[i++]),W(1,6,11,12,t,n+2*c[i++]),j(1,6,11,12,t,n+2*c[i++]),W(2,7,8,13,t,n+2*c[i++]),j(2,7,8,13,t,n+2*c[i++]),W(3,4,9,14,t,n+2*c[i++]),j(3,4,9,14,t,n+2*c[i++]);this.v0l^=u[0]^u[16],this.v0h^=u[1]^u[17],this.v1l^=u[2]^u[18],this.v1h^=u[3]^u[19],this.v2l^=u[4]^u[20],this.v2h^=u[5]^u[21],this.v3l^=u[6]^u[22],this.v3h^=u[7]^u[23],this.v4l^=u[8]^u[24],this.v4h^=u[9]^u[25],this.v5l^=u[10]^u[26],this.v5h^=u[11]^u[27],this.v6l^=u[12]^u[28],this.v6h^=u[13]^u[29],this.v7l^=u[14]^u[30],this.v7h^=u[15]^u[31],A(u)}destroy(){this.destroyed=!0,A(this.buffer32),this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0)}},nt=oe(e=>new Nt(e));var Ct={Argond2d:0,Argon2i:1,Argon2id:2},ht=4,ie=e=>e===void 0?Uint8Array.of():Lt(e);function Wt(e,t){let n=e&65535,r=e>>>16,s=t&65535,o=t>>>16,i=Math.imul(n,s),c=Math.imul(r,s),h=Math.imul(n,o),f=Math.imul(r,o),a=(i>>>16)+(c&65535)+h,l=f+(c>>>16)+(a>>>16)|0,x=a<<16|i&65535;return{h:l,l:x}}function Ce(e,t){let{h:n,l:r}=Wt(e,t);return{h:(n<<1|r>>>31)&4294967295,l:r<<1&4294967295}}function It(e,t,n,r){let{h:s,l:o}=Ce(t,r),i=it(t,r,o);return{h:ct(i,e,n,s),l:i|0}}var m=new Uint32Array(256);function P(e,t,n,r){let s=m[2*e],o=m[2*e+1],i=m[2*t],c=m[2*t+1],h=m[2*n],f=m[2*n+1],a=m[2*r],l=m[2*r+1];({h:o,l:s}=It(o,s,c,i)),{Dh:l,Dl:a}={Dh:l^o,Dl:a^s},{Dh:l,Dl:a}={Dh:At(l,a),Dl:mt(l,a)},{h:f,l:h}=It(f,h,l,a),{Bh:c,Bl:i}={Bh:c^f,Bl:i^h},{Bh:c,Bl:i}={Bh:J(c,i,24),Bl:$(c,i,24)},{h:o,l:s}=It(o,s,c,i),{Dh:l,Dl:a}={Dh:l^o,Dl:a^s},{Dh:l,Dl:a}={Dh:J(l,a,16),Dl:$(l,a,16)},{h:f,l:h}=It(f,h,l,a),{Bh:c,Bl:i}={Bh:c^f,Bl:i^h},{Bh:c,Bl:i}={Bh:yt(c,i,63),Bl:wt(c,i,63)},m[2*e]=s,m[2*e+1]=o,m[2*t]=i,m[2*t+1]=c,m[2*n]=h,m[2*n+1]=f,m[2*r]=a,m[2*r+1]=l}function ce(e,t,n,r,s,o,i,c,h,f,a,l,x,b,d,p){P(e,s,h,x),P(t,o,f,b),P(n,i,a,d),P(r,c,l,p),P(e,o,a,p),P(t,i,l,x),P(n,c,h,b),P(r,s,f,d)}function ft(e,t,n,r,s){for(let o=0;o<256;o++)m[o]=e[t+o]^e[n+o];for(let o=0;o<128;o+=16)ce(o,o+1,o+2,o+3,o+4,o+5,o+6,o+7,o+8,o+9,o+10,o+11,o+12,o+13,o+14,o+15);for(let o=0;o<16;o+=2)ce(o,o+1,o+16,o+17,o+32,o+33,o+48,o+49,o+64,o+65,o+80,o+81,o+96,o+97,o+112,o+113);if(s)for(let o=0;o<256;o++)e[r+o]^=m[o]^e[t+o]^e[n+o];else for(let o=0;o<256;o++)e[r+o]=m[o]^e[t+o]^e[n+o];A(m)}function jt(e,t){let n=tt(e),r=new Uint32Array(1),s=tt(r);if(r[0]=t,t<=64)return nt.create({dkLen:t}).update(s).update(n).digest();let o=new Uint8Array(t),i=nt.create({}).update(s).update(n).digest(),c=0;for(o.set(i.subarray(0,32)),c+=32;t-c>64;c+=32){let h=nt.create({}).update(i);h.digestInto(i),h.destroy(),o.set(i.subarray(0,32),c)}return o.set(nt(i,{dkLen:t-c}),c),A(i,r),Z(o)}function ke(e,t,n,r,s,o,i=!1){let c;e===0?t===0?c=s-1:i?c=t*r+s-1:c=t*r+(s==0?-1:0):i?c=n-r+s-1:c=n-r+(s==0?-1:0);let h=e!==0&&t!==ht-1?(t+1)*r:0,f=c-1-Wt(c,Wt(o,o).h).h;return(h+f)%n}var he=Math.pow(2,32);function z(e){return Number.isSafeInteger(e)&&e>=0&&e<he}function Te(e){let t={version:19,dkLen:32,maxmem:he-1,asyncTick:10};for(let[h,f]of Object.entries(e))f!=null&&(t[h]=f);let{dkLen:n,p:r,m:s,t:o,version:i,onProgress:c}=t;if(!z(n)||n<4)throw new Error("dkLen should be at least 4 bytes");if(!z(r)||r<1||r>=Math.pow(2,24))throw new Error("p should be 1 <= p < 2^24");if(!z(s))throw new Error("m should be 0 <= m < 2^32");if(!z(o)||o<1)throw new Error("t (iterations) should be 1 <= t < 2^32");if(c!==void 0&&typeof c!="function")throw new Error("progressCb should be function");if(!z(s)||s<8*r)throw new Error("memory should be at least 8*p bytes");if(i!==16&&i!==19)throw new Error("unknown version="+i);return t}function De(e,t,n,r){if(e=Lt(e),t=Lt(t),_(e),_(t),!z(e.length))throw new Error("password should be less than 4 GB");if(!z(t.length)||t.length<8)throw new Error("salt should be at least 8 bytes and less than 4 GB");if(!Object.values(Ct).includes(n))throw new Error("invalid type");let{p:s,dkLen:o,m:i,t:c,version:h,key:f,personalization:a,maxmem:l,onProgress:x,asyncTick:b}=Te(r);f=ie(f),a=ie(a);let d=nt.create({}),p=new Uint32Array(1),y=tt(p);for(let S of[s,o,i,c,h,n])p[0]=S,d.update(y);for(let S of[e,t,f,a])p[0]=S.length,d.update(y).update(S);let w=new Uint32Array(18),g=tt(w);d.digestInto(g);let E=s,B=4*s*Math.floor(i/(ht*s)),L=Math.floor(B/s),K=Math.floor(L/ht),F=B*256;if(!z(l)||F>l)throw new Error("mem should be less than 2**32, got: maxmem="+l+", memused="+F);let st=new Uint32Array(F);for(let S=0;S<s;S++){let xt=256*L*S;w[17]=S,w[16]=0,st.set(jt(w,1024),xt),w[16]=1,st.set(jt(w,1024),xt+256)}let pt=()=>{};if(x){let S=c*ht*s*K,xt=Math.max(Math.floor(S/1e4),1),bt=0;pt=()=>{bt++,x&&(!(bt%xt)||bt===S)&&x(bt/S)}}return A(p,w),{type:n,mP:B,p:s,t:c,version:h,B:st,laneLen:L,lanes:E,segmentLen:K,dkLen:o,perBlock:pt,asyncTick:b}}function Oe(e,t,n,r){let s=new Uint32Array(256);for(let i=0;i<t;i++)for(let c=0;c<256;c++)s[c]^=e[256*(n*i+n-1)+c];let o=tt(jt(s,r));return A(s),o}function Me(e,t,n,r,s,o,i,c,h,f,a,l,x){f%i&&(a=f-1);let b,d;if(l){let g=o%128;g===0&&(t[268]++,ft(t,256,2*256,0,!1),ft(t,0,2*256,0,!1)),b=t[2*g],d=t[2*g+1]}else{let g=256*a;b=e[g],d=e[g+1]}let p=r===0&&s===0?n:d%h,y=ke(r,s,i,c,o,b,p==n),w=i*p+y;ft(e,256*a,256*w,f*256,x)}function Ke(e,t,n,r){let{mP:s,p:o,t:i,version:c,B:h,laneLen:f,lanes:a,segmentLen:l,dkLen:x,perBlock:b}=De(t,n,e,r),d=new Uint32Array(3*256);d[262]=s,d[264]=i,d[266]=e;for(let p=0;p<i;p++){let y=p!==0&&c===19;d[256]=p;for(let w=0;w<ht;w++){d[260]=w;let g=e==Ct.Argon2i||e==Ct.Argon2id&&p===0&&w<2;for(let E=0;E<o;E++){d[258]=E,d[268]=0;let B=0;p===0&&w===0&&(B=2,g&&(d[268]++,ft(d,256,2*256,0,!1),ft(d,0,2*256,0,!1)));let L=E*f+w*l+B,K=L%f?L-1:L+f-1;for(let F=B;F<l;F++,L++,K++)b(),Me(h,d,E,p,w,F,f,l,a,L,K,g,y)}}}return A(d),Oe(h,o,f,x)}var fe=(e,t,n)=>Ke(Ct.Argon2id,e,t,n);var kt=class extends N{constructor(t,n){super(),this.finished=!1,this.destroyed=!1,te(t);let r=k(n);if(this.iHash=t.create(),typeof this.iHash.update!="function")throw new Error("Expected instance of class which extends utils.Hash");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let s=this.blockLen,o=new Uint8Array(s);o.set(r.length>s?t.create().update(r).digest():r);for(let i=0;i<o.length;i++)o[i]^=54;this.iHash.update(o),this.oHash=t.create();for(let i=0;i<o.length;i++)o[i]^=106;this.oHash.update(o),A(o)}update(t){return G(this),this.iHash.update(t),this}digestInto(t){G(this),_(t,this.outputLen),this.finished=!0,this.iHash.digestInto(t),this.oHash.update(t),this.oHash.digestInto(t),this.destroy()}digest(){let t=new Uint8Array(this.oHash.outputLen);return this.digestInto(t),t}_cloneInto(t){t||(t=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:r,finished:s,destroyed:o,blockLen:i,outputLen:c}=this;return t=t,t.finished=s,t.destroyed=o,t.blockLen=i,t.outputLen=c,t.oHash=n._cloneInto(t.oHash),t.iHash=r._cloneInto(t.iHash),t}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Pt=(e,t,n)=>new kt(e,t).update(n).digest();Pt.create=(e,t)=>new kt(e,t);var lt=Uint32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]),R=new Uint32Array(80),Tt=class extends et{constructor(){super(64,20,8,!1),this.A=lt[0]|0,this.B=lt[1]|0,this.C=lt[2]|0,this.D=lt[3]|0,this.E=lt[4]|0}get(){let{A:t,B:n,C:r,D:s,E:o}=this;return[t,n,r,s,o]}set(t,n,r,s,o){this.A=t|0,this.B=n|0,this.C=r|0,this.D=s|0,this.E=o|0}process(t,n){for(let h=0;h<16;h++,n+=4)R[h]=t.getUint32(n,!1);for(let h=16;h<80;h++)R[h]=Ht(R[h-3]^R[h-8]^R[h-14]^R[h-16],1);let{A:r,B:s,C:o,D:i,E:c}=this;for(let h=0;h<80;h++){let f,a;h<20?(f=St(s,o,i),a=1518500249):h<40?(f=s^o^i,a=1859775393):h<60?(f=_t(s,o,i),a=2400959708):(f=s^o^i,a=3395469782);let l=Ht(r,5)+f+c+a+R[h]|0;c=i,i=o,o=Ht(s,30),s=r,r=l}r=r+this.A|0,s=s+this.B|0,o=o+this.C|0,i=i+this.D|0,c=c+this.E|0,this.set(r,s,o,i,c)}roundClean(){A(R)}destroy(){this.set(0,0,0,0,0),A(this.buffer)}},le=Et(()=>new Tt);var ae=le;var Fe=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),X=new Uint32Array(64),Dt=class extends et{constructor(t=32){super(64,t,8,!1),this.A=v[0]|0,this.B=v[1]|0,this.C=v[2]|0,this.D=v[3]|0,this.E=v[4]|0,this.F=v[5]|0,this.G=v[6]|0,this.H=v[7]|0}get(){let{A:t,B:n,C:r,D:s,E:o,F:i,G:c,H:h}=this;return[t,n,r,s,o,i,c,h]}set(t,n,r,s,o,i,c,h){this.A=t|0,this.B=n|0,this.C=r|0,this.D=s|0,this.E=o|0,this.F=i|0,this.G=c|0,this.H=h|0}process(t,n){for(let l=0;l<16;l++,n+=4)X[l]=t.getUint32(n,!1);for(let l=16;l<64;l++){let x=X[l-15],b=X[l-2],d=C(x,7)^C(x,18)^x>>>3,p=C(b,17)^C(b,19)^b>>>10;X[l]=p+X[l-7]+d+X[l-16]|0}let{A:r,B:s,C:o,D:i,E:c,F:h,G:f,H:a}=this;for(let l=0;l<64;l++){let x=C(c,6)^C(c,11)^C(c,25),b=a+x+St(c,h,f)+Fe[l]+X[l]|0,p=(C(r,2)^C(r,13)^C(r,22))+_t(r,s,o)|0;a=f,f=h,h=c,c=i+b|0,i=o,o=s,s=r,r=b+p|0}r=r+this.A|0,s=s+this.B|0,o=o+this.C|0,i=i+this.D|0,c=c+this.E|0,h=h+this.F|0,f=f+this.G|0,a=a+this.H|0,this.set(r,s,o,i,c,h,f,a)}roundClean(){A(X)}destroy(){this.set(0,0,0,0,0,0,0,0),A(this.buffer)}};var ue=Et(()=>new Dt);var de=ue;function pe(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"}function Ge(e){if(typeof e!="boolean")throw new Error(`boolean expected, not ${e}`)}function H(e,...t){if(!pe(e))throw new Error("Uint8Array expected");if(t.length>0&&!t.includes(e.length))throw new Error("Uint8Array expected of length "+t+", got length="+e.length)}function at(e,t=!0){if(e.destroyed)throw new Error("Hash instance has been destroyed");if(t&&e.finished)throw new Error("Hash#digest() has already been called")}function zt(e,t){H(e);let n=t.outputLen;if(e.length<n)throw new Error("digestInto() expects output buffer of length at least "+n)}function xe(e){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}function T(e){return new Uint32Array(e.buffer,e.byteOffset,Math.floor(e.byteLength/4))}function D(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function rt(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}var ve=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Ve(e){if(typeof e!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(e))}function ot(e){if(typeof e=="string")e=Ve(e);else if(pe(e))e=q(e);else throw new Error("Uint8Array expected, got "+typeof e);return e}function be(e,t){if(e.length!==t.length)return!1;let n=0;for(let r=0;r<e.length;r++)n|=e[r]^t[r];return n===0}var ge=(e,t)=>{function n(r,...s){if(H(r),!ve)throw new Error("Non little-endian hardware is not yet supported");if(e.nonceLength!==void 0){let a=s[0];if(!a)throw new Error("nonce / iv required");e.varSizeNonce?H(a):H(a,e.nonceLength)}let o=e.tagLength;o&&s[1]!==void 0&&H(s[1]);let i=t(r,...s),c=(a,l)=>{if(l!==void 0){if(a!==2)throw new Error("cipher output not supported");H(l)}},h=!1;return{encrypt(a,l){if(h)throw new Error("cannot encrypt() twice with same key + nonce");return h=!0,H(a),c(i.encrypt.length,l),i.encrypt(a,l)},decrypt(a,l){if(H(a),o&&a.length<o)throw new Error("invalid ciphertext length: smaller than tagLength="+o);return c(i.decrypt.length,l),i.decrypt(a,l)}}}return Object.assign(n,e),n};function ye(e,t,n=!0){if(t===void 0)return new Uint8Array(e);if(t.length!==e)throw new Error("invalid output length, expected "+e+", got: "+t.length);if(n&&!ut(t))throw new Error("invalid output, must be aligned");return t}function Ot(e,t,n,r){if(typeof e.setBigUint64=="function")return e.setBigUint64(t,n,r);let s=BigInt(32),o=BigInt(4294967295),i=Number(n>>s&o),c=Number(n&o),h=r?4:0,f=r?0:4;e.setUint32(t+h,i,r),e.setUint32(t+f,c,r)}function we(e,t,n){Ge(n);let r=new Uint8Array(16),s=rt(r);return Ot(s,0,BigInt(t),n),Ot(s,8,BigInt(e),n),r}function ut(e){return e.byteOffset%4===0}function q(e){return Uint8Array.from(e)}var V=16,Xt=new Uint8Array(16),M=T(Xt),Ne=225,We=(e,t,n,r)=>{let s=r&1;return{s3:n<<31|r>>>1,s2:t<<31|n>>>1,s1:e<<31|t>>>1,s0:e>>>1^Ne<<24&-(s&1)}},I=e=>(e>>>0&255)<<24|(e>>>8&255)<<16|(e>>>16&255)<<8|e>>>24&255|0;function je(e){e.reverse();let t=e[15]&1,n=0;for(let r=0;r<e.length;r++){let s=e[r];e[r]=s>>>1|n,n=(s&1)<<7}return e[0]^=-t&225,e}var Pe=e=>e>64*1024?8:e>1024?4:2,Mt=class{constructor(t,n){this.blockLen=V,this.outputLen=V,this.s0=0,this.s1=0,this.s2=0,this.s3=0,this.finished=!1,t=ot(t),H(t,16);let r=rt(t),s=r.getUint32(0,!1),o=r.getUint32(4,!1),i=r.getUint32(8,!1),c=r.getUint32(12,!1),h=[];for(let d=0;d<128;d++)h.push({s0:I(s),s1:I(o),s2:I(i),s3:I(c)}),{s0:s,s1:o,s2:i,s3:c}=We(s,o,i,c);let f=Pe(n||1024);if(![1,2,4,8].includes(f))throw new Error("ghash: invalid window size, expected 2, 4 or 8");this.W=f;let l=128/f,x=this.windowSize=2**f,b=[];for(let d=0;d<l;d++)for(let p=0;p<x;p++){let y=0,w=0,g=0,E=0;for(let B=0;B<f;B++){if(!(p>>>f-B-1&1))continue;let{s0:K,s1:F,s2:st,s3:pt}=h[f*d+B];y^=K,w^=F,g^=st,E^=pt}b.push({s0:y,s1:w,s2:g,s3:E})}this.t=b}_updateBlock(t,n,r,s){t^=this.s0,n^=this.s1,r^=this.s2,s^=this.s3;let{W:o,t:i,windowSize:c}=this,h=0,f=0,a=0,l=0,x=(1<<o)-1,b=0;for(let d of[t,n,r,s])for(let p=0;p<4;p++){let y=d>>>8*p&255;for(let w=8/o-1;w>=0;w--){let g=y>>>o*w&x,{s0:E,s1:B,s2:L,s3:K}=i[b*c+g];h^=E,f^=B,a^=L,l^=K,b+=1}}this.s0=h,this.s1=f,this.s2=a,this.s3=l}update(t){at(this),t=ot(t),H(t);let n=T(t),r=Math.floor(t.length/V),s=t.length%V;for(let o=0;o<r;o++)this._updateBlock(n[o*4+0],n[o*4+1],n[o*4+2],n[o*4+3]);return s&&(Xt.set(t.subarray(r*V)),this._updateBlock(M[0],M[1],M[2],M[3]),D(M)),this}destroy(){let{t}=this;for(let n of t)n.s0=0,n.s1=0,n.s2=0,n.s3=0}digestInto(t){at(this),zt(t,this),this.finished=!0;let{s0:n,s1:r,s2:s,s3:o}=this,i=T(t);return i[0]=n,i[1]=r,i[2]=s,i[3]=o,t}digest(){let t=new Uint8Array(V);return this.digestInto(t),this.destroy(),t}},Rt=class extends Mt{constructor(t,n){t=ot(t),H(t);let r=je(q(t));super(r,n),D(r)}update(t){t=ot(t),at(this);let n=T(t),r=t.length%V,s=Math.floor(t.length/V);for(let o=0;o<s;o++)this._updateBlock(I(n[o*4+3]),I(n[o*4+2]),I(n[o*4+1]),I(n[o*4+0]));return r&&(Xt.set(t.subarray(s*V)),this._updateBlock(I(M[3]),I(M[2]),I(M[1]),I(M[0])),D(M)),this}digestInto(t){at(this),zt(t,this),this.finished=!0;let{s0:n,s1:r,s2:s,s3:o}=this,i=T(t);return i[0]=n,i[1]=r,i[2]=s,i[3]=o,t.reverse()}};function Ae(e){let t=(r,s)=>e(s,r.length).update(ot(r)).digest(),n=e(new Uint8Array(16),0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.create=(r,s)=>e(r,s),t}var Zt=Ae((e,t)=>new Mt(e,t)),ze=Ae((e,t)=>new Rt(e,t));var qt=16,Re=4,Kt=new Uint8Array(qt),Xe=283;function Jt(e){return e<<1^Xe&-(e>>7)}function me(e,t){let n=0;for(;t>0;t>>=1)n^=e&-(t&1),e=Jt(e);return n}var Ze=(()=>{let e=new Uint8Array(256);for(let n=0,r=1;n<256;n++,r^=Jt(r))e[n]=r;let t=new Uint8Array(256);t[0]=99;for(let n=0;n<255;n++){let r=e[255-n];r|=r<<8,t[e[n]]=(r^r>>4^r>>5^r>>6^r>>7^99)&255}return D(e),t})();var Ye=e=>e<<24|e>>>8,Yt=e=>e<<8|e>>>24;function qe(e,t){if(e.length!==256)throw new Error("Wrong sbox length");let n=new Uint32Array(256).map((f,a)=>t(e[a])),r=n.map(Yt),s=r.map(Yt),o=s.map(Yt),i=new Uint32Array(256*256),c=new Uint32Array(256*256),h=new Uint16Array(256*256);for(let f=0;f<256;f++)for(let a=0;a<256;a++){let l=f*256+a;i[l]=n[f]^r[a],c[l]=s[f]^o[a],h[l]=e[f]<<8|e[a]}return{sbox:e,sbox2:h,T0:n,T1:r,T2:s,T3:o,T01:i,T23:c}}var Ue=qe(Ze,e=>me(e,3)<<24|e<<16|e<<8|me(e,2));var Je=(()=>{let e=new Uint8Array(16);for(let t=0,n=1;t<16;t++,n=Jt(n))e[t]=n;return e})();function $e(e){H(e);let t=e.length;if(![16,24,32].includes(t))throw new Error("aes: invalid key size, should be 16, 24 or 32, got "+t);let{sbox2:n}=Ue,r=[];ut(e)||r.push(e=q(e));let s=T(e),o=s.length,i=h=>dt(n,h,h,h,h),c=new Uint32Array(t+28);c.set(s);for(let h=o;h<c.length;h++){let f=c[h-1];h%o===0?f=i(Ye(f))^Je[h/o-1]:o>6&&h%o===4&&(f=i(f)),c[h]=c[h-o]^f}return D(...r),c}function Ft(e,t,n,r,s,o){return e[n<<8&65280|r>>>8&255]^t[s>>>8&65280|o>>>24&255]}function dt(e,t,n,r,s){return e[t&255|n&65280]|e[r>>>16&255|s>>>16&65280]<<16}function Be(e,t,n,r,s){let{sbox2:o,T01:i,T23:c}=Ue,h=0;t^=e[h++],n^=e[h++],r^=e[h++],s^=e[h++];let f=e.length/4-2;for(let d=0;d<f;d++){let p=e[h++]^Ft(i,c,t,n,r,s),y=e[h++]^Ft(i,c,n,r,s,t),w=e[h++]^Ft(i,c,r,s,t,n),g=e[h++]^Ft(i,c,s,t,n,r);t=p,n=y,r=w,s=g}let a=e[h++]^dt(o,t,n,r,s),l=e[h++]^dt(o,n,r,s,t),x=e[h++]^dt(o,r,s,t,n),b=e[h++]^dt(o,s,t,n,r);return{s0:a,s1:l,s2:x,s3:b}}function Gt(e,t,n,r,s){H(n,qt),H(r),s=ye(r.length,s);let o=n,i=T(o),c=rt(o),h=T(r),f=T(s),a=t?0:12,l=r.length,x=c.getUint32(a,t),{s0:b,s1:d,s2:p,s3:y}=Be(e,i[0],i[1],i[2],i[3]);for(let g=0;g+4<=h.length;g+=4)f[g+0]=h[g+0]^b,f[g+1]=h[g+1]^d,f[g+2]=h[g+2]^p,f[g+3]=h[g+3]^y,x=x+1>>>0,c.setUint32(a,x,t),{s0:b,s1:d,s2:p,s3:y}=Be(e,i[0],i[1],i[2],i[3]);let w=qt*Math.floor(h.length/Re);if(w<l){let g=new Uint32Array([b,d,p,y]),E=xe(g);for(let B=w,L=0;B<l;B++,L++)s[B]=r[B]^E[L];D(g)}return s}function Qe(e,t,n,r,s){let o=s?s.length:0,i=e.create(n,r.length+o);s&&i.update(s);let c=we(8*r.length,8*o,t);i.update(r),i.update(c);let h=i.digest();return D(c),h}var He=ge({blockSize:16,nonceLength:12,tagLength:16,varSizeNonce:!0},function(t,n,r){if(n.length<8)throw new Error("aes/gcm: invalid nonce length");let s=16;function o(c,h,f){let a=Qe(Zt,!1,c,f,r);for(let l=0;l<h.length;l++)a[l]^=h[l];return a}function i(){let c=$e(t),h=Kt.slice(),f=Kt.slice();if(Gt(c,!1,f,f,h),n.length===12)f.set(n);else{let l=Kt.slice(),x=rt(l);Ot(x,8,BigInt(n.length*8),!1);let b=Zt.create(h).update(n).update(l);b.digestInto(f),b.destroy()}let a=Gt(c,!1,f,Kt);return{xk:c,authKey:h,counter:f,tagMask:a}}return{encrypt(c){let{xk:h,authKey:f,counter:a,tagMask:l}=i(),x=new Uint8Array(c.length+s),b=[h,f,a,l];ut(c)||b.push(c=q(c)),Gt(h,!1,a,c,x.subarray(0,c.length));let d=o(f,l,x.subarray(0,x.length-s));return b.push(d),x.set(d,c.length),D(...b),x},decrypt(c){let{xk:h,authKey:f,counter:a,tagMask:l}=i(),x=[h,f,l,a];ut(c)||x.push(c=q(c));let b=c.subarray(0,-s),d=c.subarray(-s),p=o(f,l,b);if(x.push(p),!be(p,d))throw new Error("aes/gcm: invalid ghash tag");let y=Gt(h,!1,a,b);return D(...x),y}}});globalThis.KCMCrypto={argon2id:fe,hmac:Pt,sha1:ae,sha256:de,gcm:He};})();
/*! Bundled license information:

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/ciphers/esm/utils.js:
  (*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) *)
*/

/* ======================= VendorEC.gs ======================= */
/* P-256 signature check for passkeys: @noble/curves 1.4.2 (MIT, Paul Miller), bundled with esbuild. Exposes KCMEC.p256. */
(()=>{var pe=Object.defineProperty;var ge=(e,n)=>{for(var t in n)pe(e,t,{get:n[t],enumerable:!0})};function Mt(e){if(!Number.isSafeInteger(e)||e<0)throw new Error(`positive integer expected, not ${e}`)}function we(e){return e instanceof Uint8Array||e!=null&&typeof e=="object"&&e.constructor.name==="Uint8Array"}function dt(e,...n){if(!we(e))throw new Error("Uint8Array expected");if(n.length>0&&!n.includes(e.length))throw new Error(`Uint8Array expected of length ${n}, not of length=${e.length}`)}function Yt(e){if(typeof e!="function"||typeof e.create!="function")throw new Error("Hash should be wrapped by utils.wrapConstructor");Mt(e.outputLen),Mt(e.blockLen)}function ht(e,n=!0){if(e.destroyed)throw new Error("Hash instance has been destroyed");if(n&&e.finished)throw new Error("Hash#digest() has already been called")}function Wt(e,n){dt(e);let t=n.outputLen;if(e.length<t)throw new Error(`digestInto() expects output buffer of length at least ${t}`)}var xt=typeof globalThis=="object"&&"crypto"in globalThis?globalThis.crypto:void 0;var Et=e=>new DataView(e.buffer,e.byteOffset,e.byteLength),Y=(e,n)=>e<<32-n|e>>>n;var Fe=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function me(e){if(typeof e!="string")throw new Error(`utf8ToBytes expected string, got ${typeof e}`);return new Uint8Array(new TextEncoder().encode(e))}function yt(e){return typeof e=="string"&&(e=me(e)),dt(e),e}function Kt(...e){let n=0;for(let r=0;r<e.length;r++){let o=e[r];dt(o),n+=o.length}let t=new Uint8Array(n);for(let r=0,o=0;r<e.length;r++){let i=e[r];t.set(i,o),o+=i.length}return t}var pt=class{clone(){return this._cloneInto()}},tn={}.toString;function Gt(e){let n=r=>e().update(yt(r)).digest(),t=e();return n.outputLen=t.outputLen,n.blockLen=t.blockLen,n.create=()=>e(),n}function Pt(e=32){if(xt&&typeof xt.getRandomValues=="function")return xt.getRandomValues(new Uint8Array(e));throw new Error("crypto.getRandomValues must be defined")}function ye(e,n,t,r){if(typeof e.setBigUint64=="function")return e.setBigUint64(n,t,r);let o=BigInt(32),i=BigInt(4294967295),f=Number(t>>o&i),s=Number(t&i),c=r?4:0,a=r?0:4;e.setUint32(n+c,f,r),e.setUint32(n+a,s,r)}var Xt=(e,n,t)=>e&n^~e&t,Qt=(e,n,t)=>e&n^e&t^n&t,Bt=class extends pt{constructor(n,t,r,o){super(),this.blockLen=n,this.outputLen=t,this.padOffset=r,this.isLE=o,this.finished=!1,this.length=0,this.pos=0,this.destroyed=!1,this.buffer=new Uint8Array(n),this.view=Et(this.buffer)}update(n){ht(this);let{view:t,buffer:r,blockLen:o}=this;n=yt(n);let i=n.length;for(let f=0;f<i;){let s=Math.min(o-this.pos,i-f);if(s===o){let c=Et(n);for(;o<=i-f;f+=o)this.process(c,f);continue}r.set(n.subarray(f,f+s),this.pos),this.pos+=s,f+=s,this.pos===o&&(this.process(t,0),this.pos=0)}return this.length+=n.length,this.roundClean(),this}digestInto(n){ht(this),Wt(n,this),this.finished=!0;let{buffer:t,view:r,blockLen:o,isLE:i}=this,{pos:f}=this;t[f++]=128,this.buffer.subarray(f).fill(0),this.padOffset>o-f&&(this.process(r,0),f=0);for(let l=f;l<o;l++)t[l]=0;ye(r,o-8,BigInt(this.length*8),i),this.process(r,0);let s=Et(n),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen should be aligned to 32bit");let a=c/4,m=this.get();if(a>m.length)throw new Error("_sha2: outputLen bigger than state");for(let l=0;l<a;l++)s.setUint32(4*l,m[l],i)}digest(){let{buffer:n,outputLen:t}=this;this.digestInto(n);let r=n.slice(0,t);return this.destroy(),r}_cloneInto(n){n||(n=new this.constructor),n.set(...this.get());let{blockLen:t,buffer:r,length:o,finished:i,destroyed:f,pos:s}=this;return n.length=o,n.pos=s,n.finished=i,n.destroyed=f,o%t&&n.buffer.set(r),n}};var be=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),F=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),tt=new Uint32Array(64),_t=class extends Bt{constructor(){super(64,32,8,!1),this.A=F[0]|0,this.B=F[1]|0,this.C=F[2]|0,this.D=F[3]|0,this.E=F[4]|0,this.F=F[5]|0,this.G=F[6]|0,this.H=F[7]|0}get(){let{A:n,B:t,C:r,D:o,E:i,F:f,G:s,H:c}=this;return[n,t,r,o,i,f,s,c]}set(n,t,r,o,i,f,s,c){this.A=n|0,this.B=t|0,this.C=r|0,this.D=o|0,this.E=i|0,this.F=f|0,this.G=s|0,this.H=c|0}process(n,t){for(let l=0;l<16;l++,t+=4)tt[l]=n.getUint32(t,!1);for(let l=16;l<64;l++){let A=tt[l-15],I=tt[l-2],y=Y(A,7)^Y(A,18)^A>>>3,u=Y(I,17)^Y(I,19)^I>>>10;tt[l]=u+tt[l-7]+y+tt[l-16]|0}let{A:r,B:o,C:i,D:f,E:s,F:c,G:a,H:m}=this;for(let l=0;l<64;l++){let A=Y(s,6)^Y(s,11)^Y(s,25),I=m+A+Xt(s,c,a)+be[l]+tt[l]|0,u=(Y(r,2)^Y(r,13)^Y(r,22))+Qt(r,o,i)|0;m=a,a=c,c=s,s=f+I|0,f=i,i=o,o=r,r=I+u|0}r=r+this.A|0,o=o+this.B|0,i=i+this.C|0,f=f+this.D|0,s=s+this.E|0,c=c+this.F|0,a=a+this.G|0,m=m+this.H|0,this.set(r,o,i,f,s,c,a,m)}roundClean(){tt.fill(0)}destroy(){this.set(0,0,0,0,0,0,0,0),this.buffer.fill(0)}};var Jt=Gt(()=>new _t);var vt=class extends pt{constructor(n,t){super(),this.finished=!1,this.destroyed=!1,Yt(n);let r=yt(t);if(this.iHash=n.create(),typeof this.iHash.update!="function")throw new Error("Expected instance of class which extends utils.Hash");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let o=this.blockLen,i=new Uint8Array(o);i.set(r.length>o?n.create().update(r).digest():r);for(let f=0;f<i.length;f++)i[f]^=54;this.iHash.update(i),this.oHash=n.create();for(let f=0;f<i.length;f++)i[f]^=106;this.oHash.update(i),i.fill(0)}update(n){return ht(this),this.iHash.update(n),this}digestInto(n){ht(this),dt(n,this.outputLen),this.finished=!0,this.iHash.digestInto(n),this.oHash.update(n),this.oHash.digestInto(n),this.destroy()}digest(){let n=new Uint8Array(this.oHash.outputLen);return this.digestInto(n),n}_cloneInto(n){n||(n=Object.create(Object.getPrototypeOf(this),{}));let{oHash:t,iHash:r,finished:o,destroyed:i,blockLen:f,outputLen:s}=this;return n=n,n.finished=o,n.destroyed=i,n.blockLen=f,n.outputLen=s,n.oHash=t._cloneInto(n.oHash),n.iHash=r._cloneInto(n.iHash),n}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Lt=(e,n,t)=>new vt(e,n).update(t).digest();Lt.create=(e,n)=>new vt(e,n);var Ht={};ge(Ht,{abytes:()=>gt,bitGet:()=>Oe,bitLen:()=>Ae,bitMask:()=>bt,bitSet:()=>Ie,bytesToHex:()=>it,bytesToNumberBE:()=>K,bytesToNumberLE:()=>At,concatBytes:()=>wt,createHmacDrbg:()=>Ut,ensureBytes:()=>Z,equalBytes:()=>ve,hexToBytes:()=>st,hexToNumber:()=>Nt,isBytes:()=>et,numberToBytesBE:()=>nt,numberToBytesLE:()=>Ot,numberToHexUnpadded:()=>ne,numberToVarBytesBE:()=>Be,utf8ToBytes:()=>Se,validateObject:()=>rt});var ee=BigInt(0),St=BigInt(1),xe=BigInt(2);function et(e){return e instanceof Uint8Array||e!=null&&typeof e=="object"&&e.constructor.name==="Uint8Array"}function gt(e){if(!et(e))throw new Error("Uint8Array expected")}var Ee=Array.from({length:256},(e,n)=>n.toString(16).padStart(2,"0"));function it(e){gt(e);let n="";for(let t=0;t<e.length;t++)n+=Ee[e[t]];return n}function ne(e){let n=e.toString(16);return n.length&1?`0${n}`:n}function Nt(e){if(typeof e!="string")throw new Error("hex string expected, got "+typeof e);return BigInt(e===""?"0":`0x${e}`)}var W={_0:48,_9:57,_A:65,_F:70,_a:97,_f:102};function Ft(e){if(e>=W._0&&e<=W._9)return e-W._0;if(e>=W._A&&e<=W._F)return e-(W._A-10);if(e>=W._a&&e<=W._f)return e-(W._a-10)}function st(e){if(typeof e!="string")throw new Error("hex string expected, got "+typeof e);let n=e.length,t=n/2;if(n%2)throw new Error("padded hex string expected, got unpadded hex of length "+n);let r=new Uint8Array(t);for(let o=0,i=0;o<t;o++,i+=2){let f=Ft(e.charCodeAt(i)),s=Ft(e.charCodeAt(i+1));if(f===void 0||s===void 0){let c=e[i]+e[i+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+i)}r[o]=f*16+s}return r}function K(e){return Nt(it(e))}function At(e){return gt(e),Nt(it(Uint8Array.from(e).reverse()))}function nt(e,n){return st(e.toString(16).padStart(n*2,"0"))}function Ot(e,n){return nt(e,n).reverse()}function Be(e){return st(ne(e))}function Z(e,n,t){let r;if(typeof n=="string")try{r=st(n)}catch(i){throw new Error(`${e} must be valid hex string, got "${n}". Cause: ${i}`)}else if(et(n))r=Uint8Array.from(n);else throw new Error(`${e} must be hex string or Uint8Array`);let o=r.length;if(typeof t=="number"&&o!==t)throw new Error(`${e} expected ${t} bytes, got ${o}`);return r}function wt(...e){let n=0;for(let r=0;r<e.length;r++){let o=e[r];gt(o),n+=o.length}let t=new Uint8Array(n);for(let r=0,o=0;r<e.length;r++){let i=e[r];t.set(i,o),o+=i.length}return t}function ve(e,n){if(e.length!==n.length)return!1;let t=0;for(let r=0;r<e.length;r++)t|=e[r]^n[r];return t===0}function Se(e){if(typeof e!="string")throw new Error(`utf8ToBytes expected string, got ${typeof e}`);return new Uint8Array(new TextEncoder().encode(e))}function Ae(e){let n;for(n=0;e>ee;e>>=St,n+=1);return n}function Oe(e,n){return e>>BigInt(n)&St}function Ie(e,n,t){return e|(t?St:ee)<<BigInt(n)}var bt=e=>(xe<<BigInt(e-1))-St,qt=e=>new Uint8Array(e),te=e=>Uint8Array.from(e);function Ut(e,n,t){if(typeof e!="number"||e<2)throw new Error("hashLen must be a number");if(typeof n!="number"||n<2)throw new Error("qByteLen must be a number");if(typeof t!="function")throw new Error("hmacFn must be a function");let r=qt(e),o=qt(e),i=0,f=()=>{r.fill(1),o.fill(0),i=0},s=(...l)=>t(o,r,...l),c=(l=qt())=>{o=s(te([0]),l),r=s(),l.length!==0&&(o=s(te([1]),l),r=s())},a=()=>{if(i++>=1e3)throw new Error("drbg: tried 1000 values");let l=0,A=[];for(;l<n;){r=s();let I=r.slice();A.push(I),l+=r.length}return wt(...A)};return(l,A)=>{f(),c(l);let I;for(;!(I=A(a()));)c();return f(),I}}var Te={bigint:e=>typeof e=="bigint",function:e=>typeof e=="function",boolean:e=>typeof e=="boolean",string:e=>typeof e=="string",stringOrUint8Array:e=>typeof e=="string"||et(e),isSafeInteger:e=>Number.isSafeInteger(e),array:e=>Array.isArray(e),field:(e,n)=>n.Fp.isValid(e),hash:e=>typeof e=="function"&&Number.isSafeInteger(e.outputLen)};function rt(e,n,t={}){let r=(o,i,f)=>{let s=Te[i];if(typeof s!="function")throw new Error(`Invalid validator "${i}", expected function`);let c=e[o];if(!(f&&c===void 0)&&!s(c,e))throw new Error(`Invalid param ${String(o)}=${c} (${typeof c}), expected ${i}`)};for(let[o,i]of Object.entries(n))r(o,i,!1);for(let[o,i]of Object.entries(t))r(o,i,!0);return e}var H=BigInt(0),N=BigInt(1),ct=BigInt(2),_e=BigInt(3),Rt=BigInt(4),re=BigInt(5),oe=BigInt(8),Le=BigInt(9),qe=BigInt(16);function k(e,n){let t=e%n;return t>=H?t:n+t}function Ne(e,n,t){if(t<=H||n<H)throw new Error("Expected power/modulo > 0");if(t===N)return H;let r=N;for(;n>H;)n&N&&(r=r*e%t),e=e*e%t,n>>=N;return r}function It(e,n){if(e===H||n<=H)throw new Error(`invert: expected positive integers, got n=${e} mod=${n}`);let t=k(e,n),r=n,o=H,i=N,f=N,s=H;for(;t!==H;){let a=r/t,m=r%t,l=o-f*a,A=i-s*a;r=t,t=m,o=f,i=s,f=l,s=A}if(r!==N)throw new Error("invert: does not exist");return k(o,n)}function Ue(e){let n=(e-N)/ct,t,r,o;for(t=e-N,r=0;t%ct===H;t/=ct,r++);for(o=ct;o<e&&Ne(o,n,e)!==e-N;o++);if(r===1){let f=(e+N)/Rt;return function(c,a){let m=c.pow(a,f);if(!c.eql(c.sqr(m),a))throw new Error("Cannot find square root");return m}}let i=(t+N)/ct;return function(s,c){if(s.pow(c,n)===s.neg(s.ONE))throw new Error("Cannot find square root");let a=r,m=s.pow(s.mul(s.ONE,o),t),l=s.pow(c,i),A=s.pow(c,t);for(;!s.eql(A,s.ONE);){if(s.eql(A,s.ZERO))return s.ZERO;let I=1;for(let u=s.sqr(A);I<a&&!s.eql(u,s.ONE);I++)u=s.sqr(u);let y=s.pow(m,N<<BigInt(a-I-1));m=s.sqr(y),l=s.mul(l,y),A=s.mul(A,m),a=I}return l}}function He(e){if(e%Rt===_e){let n=(e+N)/Rt;return function(r,o){let i=r.pow(o,n);if(!r.eql(r.sqr(i),o))throw new Error("Cannot find square root");return i}}if(e%oe===re){let n=(e-re)/oe;return function(r,o){let i=r.mul(o,ct),f=r.pow(i,n),s=r.mul(o,f),c=r.mul(r.mul(s,ct),f),a=r.mul(s,r.sub(c,r.ONE));if(!r.eql(r.sqr(a),o))throw new Error("Cannot find square root");return a}}return e%qe,Ue(e)}var Re=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Ct(e){let n={ORDER:"bigint",MASK:"bigint",BYTES:"isSafeInteger",BITS:"isSafeInteger"},t=Re.reduce((r,o)=>(r[o]="function",r),n);return rt(e,t)}function Ce(e,n,t){if(t<H)throw new Error("Expected power > 0");if(t===H)return e.ONE;if(t===N)return n;let r=e.ONE,o=n;for(;t>H;)t&N&&(r=e.mul(r,o)),o=e.sqr(o),t>>=N;return r}function $e(e,n){let t=new Array(n.length),r=n.reduce((i,f,s)=>e.is0(f)?i:(t[s]=i,e.mul(i,f)),e.ONE),o=e.inv(r);return n.reduceRight((i,f,s)=>e.is0(f)?i:(t[s]=e.mul(i,t[s]),e.mul(i,f)),o),t}function $t(e,n){let t=n!==void 0?n:e.toString(2).length,r=Math.ceil(t/8);return{nBitLength:t,nByteLength:r}}function ie(e,n,t=!1,r={}){if(e<=H)throw new Error(`Expected Field ORDER > 0, got ${e}`);let{nBitLength:o,nByteLength:i}=$t(e,n);if(i>2048)throw new Error("Field lengths over 2048 bytes are not supported");let f=He(e),s=Object.freeze({ORDER:e,BITS:o,BYTES:i,MASK:bt(o),ZERO:H,ONE:N,create:c=>k(c,e),isValid:c=>{if(typeof c!="bigint")throw new Error(`Invalid field element: expected bigint, got ${typeof c}`);return H<=c&&c<e},is0:c=>c===H,isOdd:c=>(c&N)===N,neg:c=>k(-c,e),eql:(c,a)=>c===a,sqr:c=>k(c*c,e),add:(c,a)=>k(c+a,e),sub:(c,a)=>k(c-a,e),mul:(c,a)=>k(c*a,e),pow:(c,a)=>Ce(s,c,a),div:(c,a)=>k(c*It(a,e),e),sqrN:c=>c*c,addN:(c,a)=>c+a,subN:(c,a)=>c-a,mulN:(c,a)=>c*a,inv:c=>It(c,e),sqrt:r.sqrt||(c=>f(s,c)),invertBatch:c=>$e(s,c),cmov:(c,a,m)=>m?a:c,toBytes:c=>t?Ot(c,i):nt(c,i),fromBytes:c=>{if(c.length!==i)throw new Error(`Fp.fromBytes: expected ${i}, got ${c.length}`);return t?At(c):K(c)}});return Object.freeze(s)}function se(e){if(typeof e!="bigint")throw new Error("field order must be bigint");let n=e.toString(2).length;return Math.ceil(n/8)}function Vt(e){let n=se(e);return n+Math.ceil(n/2)}function ce(e,n,t=!1){let r=e.length,o=se(n),i=Vt(n);if(r<16||r<i||r>1024)throw new Error(`expected ${i}-1024 bytes of input, got ${r}`);let f=t?K(e):At(e),s=k(f,n-N)+N;return t?Ot(s,o):nt(s,o)}var Ze=BigInt(0),Zt=BigInt(1);function fe(e,n){let t=(o,i)=>{let f=i.negate();return o?f:i},r=o=>{let i=Math.ceil(n/o)+1,f=2**(o-1);return{windows:i,windowSize:f}};return{constTimeNegate:t,unsafeLadder(o,i){let f=e.ZERO,s=o;for(;i>Ze;)i&Zt&&(f=f.add(s)),s=s.double(),i>>=Zt;return f},precomputeWindow(o,i){let{windows:f,windowSize:s}=r(i),c=[],a=o,m=a;for(let l=0;l<f;l++){m=a,c.push(m);for(let A=1;A<s;A++)m=m.add(a),c.push(m);a=m.double()}return c},wNAF(o,i,f){let{windows:s,windowSize:c}=r(o),a=e.ZERO,m=e.BASE,l=BigInt(2**o-1),A=2**o,I=BigInt(o);for(let y=0;y<s;y++){let u=y*c,h=Number(f&l);f>>=I,h>c&&(h-=A,f+=Zt);let g=u,b=u+Math.abs(h)-1,E=y%2!==0,T=h<0;h===0?m=m.add(t(E,i[g])):a=a.add(t(T,i[b]))}return{p:a,f:m}},wNAFCached(o,i,f,s){let c=o._WINDOW_SIZE||1,a=i.get(o);return a||(a=this.precomputeWindow(o,c),c!==1&&i.set(o,s(a))),this.wNAF(c,a,f)}}}function kt(e){return Ct(e.Fp),rt(e,{n:"bigint",h:"bigint",Gx:"field",Gy:"field"},{nBitLength:"isSafeInteger",nByteLength:"isSafeInteger"}),Object.freeze({...$t(e.n,e.nBitLength),...e,p:e.Fp.ORDER})}function ke(e){let n=kt(e);rt(n,{a:"field",b:"field"},{allowedPrivateKeyLengths:"array",wrapPrivateKey:"boolean",isTorsionFree:"function",clearCofactor:"function",allowInfinityPoint:"boolean",fromBytes:"function",toBytes:"function"});let{endo:t,Fp:r,a:o}=n;if(t){if(!r.eql(o,r.ZERO))throw new Error("Endomorphism can only be defined for Koblitz curves that have a=0");if(typeof t!="object"||typeof t.beta!="bigint"||typeof t.splitScalar!="function")throw new Error("Expected endomorphism with beta: bigint and splitScalar: function")}return Object.freeze({...n})}var{bytesToNumberBE:je,hexToBytes:ze}=Ht,ft={Err:class extends Error{constructor(n=""){super(n)}},_parseInt(e){let{Err:n}=ft;if(e.length<2||e[0]!==2)throw new n("Invalid signature integer tag");let t=e[1],r=e.subarray(2,t+2);if(!t||r.length!==t)throw new n("Invalid signature integer: wrong length");if(r[0]&128)throw new n("Invalid signature integer: negative");if(r[0]===0&&!(r[1]&128))throw new n("Invalid signature integer: unnecessary leading zero");return{d:je(r),l:e.subarray(t+2)}},toSig(e){let{Err:n}=ft,t=typeof e=="string"?ze(e):e;gt(t);let r=t.length;if(r<2||t[0]!=48)throw new n("Invalid signature tag");if(t[1]!==r-2)throw new n("Invalid signature: incorrect length");let{d:o,l:i}=ft._parseInt(t.subarray(2)),{d:f,l:s}=ft._parseInt(i);if(s.length)throw new n("Invalid signature: left bytes after parsing");return{r:o,s:f}},hexFromSig(e){let n=a=>Number.parseInt(a[0],16)&8?"00"+a:a,t=a=>{let m=a.toString(16);return m.length&1?`0${m}`:m},r=n(t(e.s)),o=n(t(e.r)),i=r.length/2,f=o.length/2,s=t(i),c=t(f);return`30${t(f+i+4)}02${c}${o}02${s}${r}`}},G=BigInt(0),z=BigInt(1),bn=BigInt(2),ue=BigInt(3),xn=BigInt(4);function De(e){let n=ke(e),{Fp:t}=n,r=n.toBytes||((y,u,h)=>{let g=u.toAffine();return wt(Uint8Array.from([4]),t.toBytes(g.x),t.toBytes(g.y))}),o=n.fromBytes||(y=>{let u=y.subarray(1),h=t.fromBytes(u.subarray(0,t.BYTES)),g=t.fromBytes(u.subarray(t.BYTES,2*t.BYTES));return{x:h,y:g}});function i(y){let{a:u,b:h}=n,g=t.sqr(y),b=t.mul(g,y);return t.add(t.add(b,t.mul(y,u)),h)}if(!t.eql(t.sqr(n.Gy),i(n.Gx)))throw new Error("bad generator point: equation left != right");function f(y){return typeof y=="bigint"&&G<y&&y<n.n}function s(y){if(!f(y))throw new Error("Expected valid bigint: 0 < bigint < curve.n")}function c(y){let{allowedPrivateKeyLengths:u,nByteLength:h,wrapPrivateKey:g,n:b}=n;if(u&&typeof y!="bigint"){if(et(y)&&(y=it(y)),typeof y!="string"||!u.includes(y.length))throw new Error("Invalid key");y=y.padStart(h*2,"0")}let E;try{E=typeof y=="bigint"?y:K(Z("private key",y,h))}catch{throw new Error(`private key must be ${h} bytes, hex or bigint, not ${typeof y}`)}return g&&(E=k(E,b)),s(E),E}let a=new Map;function m(y){if(!(y instanceof l))throw new Error("ProjectivePoint expected")}class l{constructor(u,h,g){if(this.px=u,this.py=h,this.pz=g,u==null||!t.isValid(u))throw new Error("x required");if(h==null||!t.isValid(h))throw new Error("y required");if(g==null||!t.isValid(g))throw new Error("z required")}static fromAffine(u){let{x:h,y:g}=u||{};if(!u||!t.isValid(h)||!t.isValid(g))throw new Error("invalid affine point");if(u instanceof l)throw new Error("projective point not allowed");let b=E=>t.eql(E,t.ZERO);return b(h)&&b(g)?l.ZERO:new l(h,g,t.ONE)}get x(){return this.toAffine().x}get y(){return this.toAffine().y}static normalizeZ(u){let h=t.invertBatch(u.map(g=>g.pz));return u.map((g,b)=>g.toAffine(h[b])).map(l.fromAffine)}static fromHex(u){let h=l.fromAffine(o(Z("pointHex",u)));return h.assertValidity(),h}static fromPrivateKey(u){return l.BASE.multiply(c(u))}_setWindowSize(u){this._WINDOW_SIZE=u,a.delete(this)}assertValidity(){if(this.is0()){if(n.allowInfinityPoint&&!t.is0(this.py))return;throw new Error("bad point: ZERO")}let{x:u,y:h}=this.toAffine();if(!t.isValid(u)||!t.isValid(h))throw new Error("bad point: x or y not FE");let g=t.sqr(h),b=i(u);if(!t.eql(g,b))throw new Error("bad point: equation left != right");if(!this.isTorsionFree())throw new Error("bad point: not in prime-order subgroup")}hasEvenY(){let{y:u}=this.toAffine();if(t.isOdd)return!t.isOdd(u);throw new Error("Field doesn't support isOdd")}equals(u){m(u);let{px:h,py:g,pz:b}=this,{px:E,py:T,pz:S}=u,w=t.eql(t.mul(h,S),t.mul(E,b)),x=t.eql(t.mul(g,S),t.mul(T,b));return w&&x}negate(){return new l(this.px,t.neg(this.py),this.pz)}double(){let{a:u,b:h}=n,g=t.mul(h,ue),{px:b,py:E,pz:T}=this,S=t.ZERO,w=t.ZERO,x=t.ZERO,v=t.mul(b,b),j=t.mul(E,E),q=t.mul(T,T),O=t.mul(b,E);return O=t.add(O,O),x=t.mul(b,T),x=t.add(x,x),S=t.mul(u,x),w=t.mul(g,q),w=t.add(S,w),S=t.sub(j,w),w=t.add(j,w),w=t.mul(S,w),S=t.mul(O,S),x=t.mul(g,x),q=t.mul(u,q),O=t.sub(v,q),O=t.mul(u,O),O=t.add(O,x),x=t.add(v,v),v=t.add(x,v),v=t.add(v,q),v=t.mul(v,O),w=t.add(w,v),q=t.mul(E,T),q=t.add(q,q),v=t.mul(q,O),S=t.sub(S,v),x=t.mul(q,j),x=t.add(x,x),x=t.add(x,x),new l(S,w,x)}add(u){m(u);let{px:h,py:g,pz:b}=this,{px:E,py:T,pz:S}=u,w=t.ZERO,x=t.ZERO,v=t.ZERO,j=n.a,q=t.mul(n.b,ue),O=t.mul(h,E),$=t.mul(g,T),V=t.mul(b,S),P=t.add(h,g),d=t.add(E,T);P=t.mul(P,d),d=t.add(O,$),P=t.sub(P,d),d=t.add(h,b);let p=t.add(E,S);return d=t.mul(d,p),p=t.add(O,V),d=t.sub(d,p),p=t.add(g,b),w=t.add(T,S),p=t.mul(p,w),w=t.add($,V),p=t.sub(p,w),v=t.mul(j,d),w=t.mul(q,V),v=t.add(w,v),w=t.sub($,v),v=t.add($,v),x=t.mul(w,v),$=t.add(O,O),$=t.add($,O),V=t.mul(j,V),d=t.mul(q,d),$=t.add($,V),V=t.sub(O,V),V=t.mul(j,V),d=t.add(d,V),O=t.mul($,d),x=t.add(x,O),O=t.mul(p,d),w=t.mul(P,w),w=t.sub(w,O),O=t.mul(P,$),v=t.mul(p,v),v=t.add(v,O),new l(w,x,v)}subtract(u){return this.add(u.negate())}is0(){return this.equals(l.ZERO)}wNAF(u){return I.wNAFCached(this,a,u,h=>{let g=t.invertBatch(h.map(b=>b.pz));return h.map((b,E)=>b.toAffine(g[E])).map(l.fromAffine)})}multiplyUnsafe(u){let h=l.ZERO;if(u===G)return h;if(s(u),u===z)return this;let{endo:g}=n;if(!g)return I.unsafeLadder(this,u);let{k1neg:b,k1:E,k2neg:T,k2:S}=g.splitScalar(u),w=h,x=h,v=this;for(;E>G||S>G;)E&z&&(w=w.add(v)),S&z&&(x=x.add(v)),v=v.double(),E>>=z,S>>=z;return b&&(w=w.negate()),T&&(x=x.negate()),x=new l(t.mul(x.px,g.beta),x.py,x.pz),w.add(x)}multiply(u){s(u);let h=u,g,b,{endo:E}=n;if(E){let{k1neg:T,k1:S,k2neg:w,k2:x}=E.splitScalar(h),{p:v,f:j}=this.wNAF(S),{p:q,f:O}=this.wNAF(x);v=I.constTimeNegate(T,v),q=I.constTimeNegate(w,q),q=new l(t.mul(q.px,E.beta),q.py,q.pz),g=v.add(q),b=j.add(O)}else{let{p:T,f:S}=this.wNAF(h);g=T,b=S}return l.normalizeZ([g,b])[0]}multiplyAndAddUnsafe(u,h,g){let b=l.BASE,E=(S,w)=>w===G||w===z||!S.equals(b)?S.multiplyUnsafe(w):S.multiply(w),T=E(this,h).add(E(u,g));return T.is0()?void 0:T}toAffine(u){let{px:h,py:g,pz:b}=this,E=this.is0();u==null&&(u=E?t.ONE:t.inv(b));let T=t.mul(h,u),S=t.mul(g,u),w=t.mul(b,u);if(E)return{x:t.ZERO,y:t.ZERO};if(!t.eql(w,t.ONE))throw new Error("invZ was invalid");return{x:T,y:S}}isTorsionFree(){let{h:u,isTorsionFree:h}=n;if(u===z)return!0;if(h)return h(l,this);throw new Error("isTorsionFree() has not been declared for the elliptic curve")}clearCofactor(){let{h:u,clearCofactor:h}=n;return u===z?this:h?h(l,this):this.multiplyUnsafe(n.h)}toRawBytes(u=!0){return this.assertValidity(),r(l,this,u)}toHex(u=!0){return it(this.toRawBytes(u))}}l.BASE=new l(n.Gx,n.Gy,t.ONE),l.ZERO=new l(t.ZERO,t.ONE,t.ZERO);let A=n.nBitLength,I=fe(l,n.endo?Math.ceil(A/2):A);return{CURVE:n,ProjectivePoint:l,normPrivateKeyToScalar:c,weierstrassEquation:i,isWithinCurveOrder:f}}function Me(e){let n=kt(e);return rt(n,{hash:"hash",hmac:"function",randomBytes:"function"},{bits2int:"function",bits2int_modN:"function",lowS:"boolean"}),Object.freeze({lowS:!0,...n})}function ae(e){let n=Me(e),{Fp:t,n:r}=n,o=t.BYTES+1,i=2*t.BYTES+1;function f(d){return G<d&&d<t.ORDER}function s(d){return k(d,r)}function c(d){return It(d,r)}let{ProjectivePoint:a,normPrivateKeyToScalar:m,weierstrassEquation:l,isWithinCurveOrder:A}=De({...n,toBytes(d,p,B){let L=p.toAffine(),_=t.toBytes(L.x),U=wt;return B?U(Uint8Array.from([p.hasEvenY()?2:3]),_):U(Uint8Array.from([4]),_,t.toBytes(L.y))},fromBytes(d){let p=d.length,B=d[0],L=d.subarray(1);if(p===o&&(B===2||B===3)){let _=K(L);if(!f(_))throw new Error("Point is not on curve");let U=l(_),R;try{R=t.sqrt(U)}catch(D){let Q=D instanceof Error?": "+D.message:"";throw new Error("Point is not on curve"+Q)}let C=(R&z)===z;return(B&1)===1!==C&&(R=t.neg(R)),{x:_,y:R}}else if(p===i&&B===4){let _=t.fromBytes(L.subarray(0,t.BYTES)),U=t.fromBytes(L.subarray(t.BYTES,2*t.BYTES));return{x:_,y:U}}else throw new Error(`Point of length ${p} was invalid. Expected ${o} compressed bytes or ${i} uncompressed bytes`)}}),I=d=>it(nt(d,n.nByteLength));function y(d){let p=r>>z;return d>p}function u(d){return y(d)?s(-d):d}let h=(d,p,B)=>K(d.slice(p,B));class g{constructor(p,B,L){this.r=p,this.s=B,this.recovery=L,this.assertValidity()}static fromCompact(p){let B=n.nByteLength;return p=Z("compactSignature",p,B*2),new g(h(p,0,B),h(p,B,2*B))}static fromDER(p){let{r:B,s:L}=ft.toSig(Z("DER",p));return new g(B,L)}assertValidity(){if(!A(this.r))throw new Error("r must be 0 < r < CURVE.n");if(!A(this.s))throw new Error("s must be 0 < s < CURVE.n")}addRecoveryBit(p){return new g(this.r,this.s,p)}recoverPublicKey(p){let{r:B,s:L,recovery:_}=this,U=x(Z("msgHash",p));if(_==null||![0,1,2,3].includes(_))throw new Error("recovery id invalid");let R=_===2||_===3?B+n.n:B;if(R>=t.ORDER)throw new Error("recovery id 2 or 3 invalid");let C=_&1?"03":"02",X=a.fromHex(C+I(R)),D=c(R),Q=s(-U*D),mt=s(L*D),J=a.BASE.multiplyAndAddUnsafe(X,Q,mt);if(!J)throw new Error("point at infinify");return J.assertValidity(),J}hasHighS(){return y(this.s)}normalizeS(){return this.hasHighS()?new g(this.r,s(-this.s),this.recovery):this}toDERRawBytes(){return st(this.toDERHex())}toDERHex(){return ft.hexFromSig({r:this.r,s:this.s})}toCompactRawBytes(){return st(this.toCompactHex())}toCompactHex(){return I(this.r)+I(this.s)}}let b={isValidPrivateKey(d){try{return m(d),!0}catch{return!1}},normPrivateKeyToScalar:m,randomPrivateKey:()=>{let d=Vt(n.n);return ce(n.randomBytes(d),n.n)},precompute(d=8,p=a.BASE){return p._setWindowSize(d),p.multiply(BigInt(3)),p}};function E(d,p=!0){return a.fromPrivateKey(d).toRawBytes(p)}function T(d){let p=et(d),B=typeof d=="string",L=(p||B)&&d.length;return p?L===o||L===i:B?L===2*o||L===2*i:d instanceof a}function S(d,p,B=!0){if(T(d))throw new Error("first arg must be private key");if(!T(p))throw new Error("second arg must be public key");return a.fromHex(p).multiply(m(d)).toRawBytes(B)}let w=n.bits2int||function(d){let p=K(d),B=d.length*8-n.nBitLength;return B>0?p>>BigInt(B):p},x=n.bits2int_modN||function(d){return s(w(d))},v=bt(n.nBitLength);function j(d){if(typeof d!="bigint")throw new Error("bigint expected");if(!(G<=d&&d<v))throw new Error(`bigint expected < 2^${n.nBitLength}`);return nt(d,n.nByteLength)}function q(d,p,B=O){if(["recovered","canonical"].some(ot=>ot in B))throw new Error("sign() legacy options not supported");let{hash:L,randomBytes:_}=n,{lowS:U,prehash:R,extraEntropy:C}=B;U==null&&(U=!0),d=Z("msgHash",d),R&&(d=Z("prehashed msgHash",L(d)));let X=x(d),D=m(p),Q=[j(D),j(X)];if(C!=null&&C!==!1){let ot=C===!0?_(t.BYTES):C;Q.push(Z("extraEntropy",ot))}let mt=wt(...Q),J=X;function Tt(ot){let ut=w(ot);if(!A(ut))return;let jt=c(ut),at=a.BASE.multiply(ut).toAffine(),M=s(at.x);if(M===G)return;let lt=s(jt*s(J+M*D));if(lt===G)return;let zt=(at.x===M?0:2)|Number(at.y&z),Dt=lt;return U&&y(lt)&&(Dt=u(lt),zt^=1),new g(M,Dt,zt)}return{seed:mt,k2sig:Tt}}let O={lowS:n.lowS,prehash:!1},$={lowS:n.lowS,prehash:!1};function V(d,p,B=O){let{seed:L,k2sig:_}=q(d,p,B),U=n;return Ut(U.hash.outputLen,U.nByteLength,U.hmac)(L,_)}a.BASE._setWindowSize(8);function P(d,p,B,L=$){var at;let _=d;if(p=Z("msgHash",p),B=Z("publicKey",B),"strict"in L)throw new Error("options.strict was renamed to lowS");let{lowS:U,prehash:R}=L,C,X;try{if(typeof _=="string"||et(_))try{C=g.fromDER(_)}catch(M){if(!(M instanceof ft.Err))throw M;C=g.fromCompact(_)}else if(typeof _=="object"&&typeof _.r=="bigint"&&typeof _.s=="bigint"){let{r:M,s:lt}=_;C=new g(M,lt)}else throw new Error("PARSE");X=a.fromHex(B)}catch(M){if(M.message==="PARSE")throw new Error("signature must be Signature instance, Uint8Array or hex string");return!1}if(U&&C.hasHighS())return!1;R&&(p=n.hash(p));let{r:D,s:Q}=C,mt=x(p),J=c(Q),Tt=s(mt*J),ot=s(D*J),ut=(at=a.BASE.multiplyAndAddUnsafe(X,Tt,ot))==null?void 0:at.toAffine();return ut?s(ut.x)===D:!1}return{CURVE:n,getPublicKey:E,getSharedSecret:S,sign:V,verify:P,ProjectivePoint:a,Signature:g,utils:b}}function Ye(e){return{hash:e,hmac:(n,...t)=>Lt(e,n,Kt(...t)),randomBytes:Pt}}function le(e,n){let t=r=>ae({...e,...Ye(r)});return Object.freeze({...t(n),create:t})}var de=ie(BigInt("0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff")),We=de.create(BigInt("-3")),Ke=BigInt("0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b"),he=le({a:We,b:Ke,Fp:de,n:BigInt("0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551"),Gx:BigInt("0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296"),Gy:BigInt("0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5"),h:BigInt(1),lowS:!1},Jt);globalThis.KCMEC={p256:he};})();
/*! Bundled license information:

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/abstract/utils.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/abstract/modular.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/abstract/curve.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/abstract/weierstrass.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/_shortw_utils.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/p256.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/

/* ======================= Security.gs ======================= */
/**
 * M-Tech security layer: roles & permissions, Argon2id passwords, TOTP multi-factor authentication,
 * AES-256-GCM encryption for stored secrets, and session handling.
 *
 * Crypto primitives come from Vendor.gs (bundled @noble/hashes + @noble/ciphers, MIT licence, audited libraries),
 * verified against RFC 9106 (Argon2id), RFC 6238 (TOTP) and AES-GCM test vectors before shipping.
 * All secrets (password pepper, data-encryption keys) live in Script Properties, never in this code.
 */

/* =====================================================================
 * Roles and permissions (enforced on every protected action, server-side)
 * ===================================================================== */

const ROLE = { SUPER_ADMIN: 'SUPER_ADMIN', ADMIN: 'ADMIN', MANAGEMENT: 'MANAGEMENT', FINANCE: 'FINANCE', OPERATIONS: 'OPERATIONS', CLIENT: 'CLIENT' };
const ALL_ROLES = Object.keys(ROLE);
const STAFF_ROLES = ['SUPER_ADMIN', 'ADMIN', 'MANAGEMENT', 'FINANCE', 'OPERATIONS'];
const LEGACY_ROLES = {};

/* ---------------------------------------------------------------------
 * Access profiles. A ROLE says what kind of account it is (staff, client, super admin).
 * What a staff member can SEE and DO comes from the access profiles they hold (one or more):
 * effective permissions = union of their profiles. Built-in profiles can be edited, Administrator is fixed.
 * --------------------------------------------------------------------- */

/** kind 'tab' = shows a menu item (read access); 'action' = something they can change. */
const PERM_CATALOG = [
  { id: 'dashboard.view', kind: 'tab', group: 'Overview', label: 'Dashboard', help: 'Company figures, charts and what needs attention.' },
  { id: 'leads.view', kind: 'tab', group: 'Pipeline', label: 'Leads', help: 'Enquiries and sales opportunities.' },
  { id: 'clients.view', kind: 'tab', group: 'Pipeline', label: 'Clients', help: 'Client records and everything linked to them.' },
  { id: 'projects.view', kind: 'tab', group: 'Delivery', label: 'Projects and tasks', help: 'Projects, stages, progress and tasks.' },
  { id: 'systems.view', kind: 'tab', group: 'Delivery', label: 'Systems', help: 'Every website and system we run, with links and status.' },
  { id: 'support.view', kind: 'tab', group: 'Delivery', label: 'Support tickets', help: 'Client support requests.' },
  { id: 'quotes.view', kind: 'tab', group: 'Finance', label: 'Quotations', help: 'Quotations and their status.' },
  { id: 'invoices.view', kind: 'tab', group: 'Finance', label: 'Invoices and payments', help: 'Invoices, payments and balances.' },
  { id: 'subs.view', kind: 'tab', group: 'Finance', label: 'Subscriptions and care plans', help: 'Monthly plans, billing and term progress.' },
  { id: 'reports.view', kind: 'tab', group: 'Company', label: 'Reports', help: 'Revenue, pipeline, delivery and support reports with CSV export.' },
  { id: 'audit.view', kind: 'tab', group: 'Company', label: 'Activity log', help: 'Who did what, when.' },
  { id: 'users.view', kind: 'tab', group: 'Company', label: 'Team and access', help: 'Staff accounts and access profiles.' },
  { id: 'settings.view', kind: 'tab', group: 'Company', label: 'Settings', help: 'Company, document and connection settings.' },
  { id: 'leads.edit', kind: 'action', group: 'Pipeline', label: 'Add and update leads', help: 'Create leads, move stages, convert won leads.' },
  { id: 'clients.edit', kind: 'action', group: 'Pipeline', label: 'Add and update clients', help: 'Create and edit client records.' },
  { id: 'projects.edit', kind: 'action', group: 'Delivery', label: 'Manage projects and all tasks', help: 'Create projects, change stages, edit anyone\'s tasks.' },
  { id: 'tasks.edit.own', kind: 'action', group: 'Delivery', label: 'Update own tasks', help: 'Add tasks and update tasks assigned to them.' },
  { id: 'systems.edit', kind: 'action', group: 'Delivery', label: 'Manage systems', help: 'Add systems, record deployments, run status checks.' },
  { id: 'support.edit', kind: 'action', group: 'Delivery', label: 'Work on support tickets', help: 'Log, assign and resolve tickets.' },
  { id: 'quotes.edit', kind: 'action', group: 'Finance', label: 'Prepare quotations', help: 'Create and edit draft quotations.' },
  { id: 'quotes.approve', kind: 'action', group: 'Finance', label: 'Send and close quotations', help: 'Mark quotations sent, accepted or declined.' },
  { id: 'invoices.edit', kind: 'action', group: 'Finance', label: 'Create invoices', help: 'Create invoices, from quotes or subscriptions.' },
  { id: 'pay.record', kind: 'action', group: 'Finance', label: 'Record payments', help: 'Recorded payments stay unverified until finance checks them.' },
  { id: 'pay.verify', kind: 'action', group: 'Finance', label: 'Verify payments', help: 'Confirm payments against the bank statement.' },
  { id: 'subs.edit', kind: 'action', group: 'Finance', label: 'Manage subscriptions and billing', help: 'Start, suspend and bill subscriptions and care plans.' },
  { id: 'users.manage', kind: 'action', group: 'Company', label: 'Create and manage staff accounts', help: 'Add employees, temporary passwords, profiles, disable accounts.' },
  { id: 'profiles.manage', kind: 'action', group: 'Company', label: 'Build access profiles', help: 'Create and edit access profiles.' },
  { id: 'settings.manage', kind: 'action', group: 'Company', label: 'Change settings', help: 'Company details, VAT, bank details on invoices.' },
  { id: 'data.erase', kind: 'action', group: 'Company', label: 'Delete records', help: 'Delete leads, clients and other records (POPIA requests, mistakes).' },
];
const ALL_PERMS = PERM_CATALOG.map(p => p.id);
/** Holding any of these means the account must use an authenticator app. */
const PRIVILEGED_PERMS = ['users.manage', 'profiles.manage', 'pay.verify', 'settings.manage', 'data.erase'];

const BUILTIN_PROFILES = [
  { id: 'administrator', name: 'Administrator', description: 'Everything, including staff accounts, access profiles and settings. Cannot be edited.', perms: ALL_PERMS.slice(), locked: true },
  { id: 'manager', name: 'Manager', description: 'Runs the business day to day: all modules, reports and staff accounts. No deleting records or settings.',
    perms: ALL_PERMS.filter(p => ['data.erase', 'settings.manage', 'profiles.manage'].indexOf(p) === -1) },
  { id: 'finance', name: 'Finance', description: 'Quotations, invoices, payments and subscriptions. Reads clients and projects.',
    perms: ['dashboard.view', 'clients.view', 'projects.view', 'quotes.view', 'invoices.view', 'subs.view', 'reports.view', 'quotes.edit', 'quotes.approve', 'invoices.edit', 'pay.record', 'pay.verify', 'subs.edit'] },
  { id: 'developer', name: 'Developer / Consultant', description: 'Projects, tasks, systems and support. Updates their own tasks.',
    perms: ['dashboard.view', 'clients.view', 'projects.view', 'systems.view', 'support.view', 'tasks.edit.own', 'systems.edit', 'support.edit'] },
  { id: 'sales', name: 'Sales', description: 'Leads, clients and quotations.',
    perms: ['dashboard.view', 'leads.view', 'clients.view', 'quotes.view', 'leads.edit', 'clients.edit', 'quotes.edit', 'tasks.edit.own', 'projects.view'] },
  { id: 'readonly', name: 'Read-only', description: 'Can look at everything except staff accounts and settings, cannot change anything.',
    perms: PERM_CATALOG.filter(p => p.kind === 'tab' && ['users.view', 'settings.view', 'audit.view'].indexOf(p.id) === -1).map(p => p.id) },
];
const ROLE_DEFAULT_PROFILE = { ADMIN: 'administrator', MANAGEMENT: 'manager', FINANCE: 'finance', OPERATIONS: 'developer' };

let PROFILE_CACHE_ = null;
function profiles_() {
  if (PROFILE_CACHE_) return PROFILE_CACHE_;
  const stored = {};
  readTable_('AccessProfiles').forEach(r => { stored[r.ProfileID] = r; });
  const list = BUILTIN_PROFILES.map(b => {
    const r = stored[b.id];
    return { id: b.id, name: r && !b.locked ? r.Name : b.name, description: r && !b.locked ? r.Description : b.description,
      perms: r && !b.locked ? cleanPerms_(r.Permissions) : b.perms.slice(), builtIn: true, locked: !!b.locked };
  });
  Object.keys(stored).filter(id => !BUILTIN_PROFILES.some(b => b.id === id)).forEach(id => {
    const r = stored[id];
    list.push({ id, name: r.Name, description: r.Description, perms: cleanPerms_(r.Permissions), builtIn: false, locked: false });
  });
  PROFILE_CACHE_ = list;
  return list;
}
function cleanPerms_(v) { return (Array.isArray(v) ? v : String(v || '').split(',')).map(x => String(x).trim()).filter(x => ALL_PERMS.indexOf(x) !== -1); }
function profileIdsOf_(u) {
  const ids = String((u && u.Profiles) || '').split(',').map(s => s.trim()).filter(Boolean);
  if (ids.length) return ids;
  const d = ROLE_DEFAULT_PROFILE[roleOf_(u)];
  return d ? [d] : [];
}

function roleOf_(u) {
  const r = String((u && u.Role) || '');
  if (LEGACY_ROLES[r]) return LEGACY_ROLES[r];
  return ALL_ROLES.indexOf(r) !== -1 ? r : 'CLIENT';
}
function isStaff_(u) { return STAFF_ROLES.indexOf(roleOf_(u)) !== -1; }
/** Effective permissions: super admin has everything; clients never hold staff permissions. */
function permissionsOf_(u) {
  if (!u) return [];
  if (u.__perms) return u.__perms;
  let out = [];
  if (roleOf_(u) === 'SUPER_ADMIN') out = ALL_PERMS.slice();
  else if (isStaff_(u)) {
    const ids = profileIdsOf_(u), seen = {};
    profiles_().filter(p => ids.indexOf(p.id) !== -1).forEach(p => p.perms.forEach(x => { seen[x] = 1; }));
    out = ALL_PERMS.filter(x => seen[x]);
  }
  try { Object.defineProperty(u, '__perms', { value: out, enumerable: false, configurable: true }); } catch (e) { /* frozen object */ }
  return out;
}
function can_(u, perm) { return permissionsOf_(u).indexOf(perm) !== -1; }
function needsMfa_(u) { if (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_) return false; return roleOf_(u) === 'SUPER_ADMIN' || permissionsOf_(u).some(p => PRIVILEGED_PERMS.indexOf(p) !== -1); }
/** Account tier stored in Users.Role for staff, derived from what their profiles allow (used for labels and older code paths). */
function tierFor_(perms) {
  if (perms.indexOf('users.manage') !== -1 && perms.indexOf('data.erase') !== -1) return 'ADMIN';
  if (perms.indexOf('users.manage') !== -1 || perms.indexOf('projects.edit') !== -1 && perms.indexOf('leads.edit') !== -1) return 'MANAGEMENT';
  if (perms.indexOf('pay.verify') !== -1 || perms.indexOf('invoices.edit') !== -1) return 'FINANCE';
  return 'OPERATIONS';
}
function permsOfProfiles_(ids) {
  const seen = {};
  profiles_().filter(p => ids.indexOf(p.id) !== -1).forEach(p => p.perms.forEach(x => { seen[x] = 1; }));
  return ALL_PERMS.filter(x => seen[x]);
}
/** Staff holding a permission (for notifications). */
function staffWith_(perm) { return readTable_('Users').filter(u => u.Status !== 'disabled' && isStaff_(u) && can_(u, perm)); }

/** Signed-in user holding a permission. Privileged sessions must have passed MFA. */
function requirePerm_(token, perm) {
  const user = requireUser_(token);
  if (!can_(user, perm)) throw userError_('You do not have access to this.', 'forbidden');
  return user;
}
/** Back-compat for older call sites: any of the listed permissions. */
function requireAnyPerm_(token, perms) {
  const user = requireUser_(token);
  if (!perms.some(p => can_(user, p))) throw userError_('You do not have access to this.', 'forbidden');
  return user;
}

/* =====================================================================
 * Byte helpers (Apps Script has no TextEncoder / crypto.getRandomValues)
 * ===================================================================== */

function utf8_(s) { const b = unescape(encodeURIComponent(String(s))); const out = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i); return out; }
function utf8Decode_(bytes) { let s = ''; for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return decodeURIComponent(escape(s)); }
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function b64_(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const n = (bytes[i] << 16) | ((bytes[i + 1] || 0) << 8) | (bytes[i + 2] || 0);
    s += B64[(n >> 18) & 63] + B64[(n >> 12) & 63] + (i + 1 < bytes.length ? B64[(n >> 6) & 63] : '=') + (i + 2 < bytes.length ? B64[n & 63] : '=');
  }
  return s;
}
function unb64_(s) {
  s = String(s).replace(/[^A-Za-z0-9+/]/g, '');
  const out = [];
  for (let i = 0; i < s.length; i += 4) {
    const n = (B64.indexOf(s[i]) << 18) | (B64.indexOf(s[i + 1]) << 12) | ((B64.indexOf(s[i + 2]) & 63) << 6) | (B64.indexOf(s[i + 3]) & 63);
    out.push((n >> 16) & 255); if (s[i + 2]) out.push((n >> 8) & 255); if (s[i + 3]) out.push(n & 255);
  }
  return new Uint8Array(out);
}
function hex_(bytes) { let s = ''; for (let i = 0; i < bytes.length; i++) s += ('0' + (bytes[i] & 255).toString(16)).slice(-2); return s; }
/** Cryptographically secure random bytes: SHA-256 over server-generated random UUIDs (v4, SecureRandom-backed). */
function randomBytes_(n) {
  const out = new Uint8Array(n);
  let filled = 0;
  while (filled < n) {
    const d = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Utilities.getUuid() + filled);
    for (let i = 0; i < d.length && filled < n; i++) out[filled++] = d[i] & 255;
  }
  return out;
}
function randomToken_() { return hex_(randomBytes_(32)); }
/** Uniform random integer in [0, max) without modulo bias. */
function randomInt_(max) {
  const limit = Math.floor(4294967296 / max) * max;
  for (;;) { const b = randomBytes_(4); const v = ((b[0] << 24) >>> 0) + (b[1] << 16) + (b[2] << 8) + b[3]; if (v < limit) return v % max; }
}
function constantTimeEqual_(a, b) {
  a = String(a); b = String(b);
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

/* =====================================================================
 * Passwords: Argon2id (RFC 9106), OWASP minimum parameters m=19 MiB, t=2, p=1.
 * The private pepper (Script Properties) is passed as the Argon2 secret key.
 * Older iterated-SHA-256 hashes still verify and are upgraded on the next successful sign-in.
 * ===================================================================== */

const ARGON = { m: 19456, t: 2, p: 1, dkLen: 32 };

function argonHash_(password, saltBytes, usePepper) {
  const opts = { t: ARGON.t, m: ARGON.m, p: ARGON.p, dkLen: ARGON.dkLen };
  if (usePepper) opts.key = utf8_(pepper_());
  return KCMCrypto.argon2id(utf8_(password), saltBytes, opts);
}
/** Returns the PHC-format string stored in Users.PasswordHash; Users.PasswordSalt holds the scheme marker. */
function newPasswordHash_(password) {
  const salt = randomBytes_(16);
  return { hash: `$argon2id$v=19$m=${ARGON.m},t=${ARGON.t},p=${ARGON.p}$${b64_(salt).replace(/=+$/, '')}$${b64_(argonHash_(password, salt, true)).replace(/=+$/, '')}`, scheme: 'argon2id' };
}
/** true / false. Supports argon2id (peppered), argon2id-np (built-in test admin, no pepper) and the legacy scheme. */
function verifyPassword_(user, password) {
  const stored = String(user.PasswordHash || ''), scheme = String(user.PasswordSalt || '');
  if (!stored) return false;
  if (stored.indexOf('$argon2id$') === 0) {
    const parts = stored.split('$'); // ['', 'argon2id', 'v=19', 'm=..,t=..,p=..', salt, hash]
    const params = {}; parts[3].split(',').forEach(kv => { const [k, v] = kv.split('='); params[k] = Number(v); });
    const opts = { t: params.t, m: params.m, p: params.p, dkLen: 32 };
    if (scheme !== 'argon2id-np') opts.key = utf8_(pepper_());
    const out = KCMCrypto.argon2id(utf8_(password), unb64_(parts[4]), opts);
    return constantTimeEqual_(b64_(out).replace(/=+$/, ''), parts[5]);
  }
  return constantTimeEqual_(legacyHashPassword_(password, scheme), stored); // pre-1.4 scheme
}
function legacyHashPassword_(password, salt) {
  let h = salt + ':' + password + ':' + (String(salt).indexOf('np:') === 0 ? '' : pepper_());
  for (let i = 0; i < 1000; i++) h = hash_(h + ':' + salt);
  return h;
}

/* =====================================================================
 * Application-level encryption: AES-256-GCM with versioned keys (rotation-ready).
 * Format: "v<keyVersion>:<base64(iv[12] | ciphertext+tag)>". Keys: Script Properties DATA_KEY_V<n>.
 * ===================================================================== */

function dataKey_(version) {
  const props = PropertiesService.getScriptProperties();
  let v = version || Number(props.getProperty('DATA_KEY_VERSION') || 0);
  if (!v) { v = 1; props.setProperty('DATA_KEY_V1', b64_(randomBytes_(32))); props.setProperty('DATA_KEY_VERSION', '1'); }
  const k = props.getProperty('DATA_KEY_V' + v);
  if (!k) throw new Error('Missing data key v' + v);
  return { version: v, key: unb64_(k) };
}
function encrypt_(plain) {
  const { version, key } = dataKey_();
  const iv = randomBytes_(12);
  const ct = KCMCrypto.gcm(key, iv).encrypt(utf8_(plain));
  const buf = new Uint8Array(12 + ct.length); buf.set(iv, 0); buf.set(ct, 12);
  return 'v' + version + ':' + b64_(buf);
}
function decrypt_(blob) {
  const m = String(blob || '').match(/^v(\d+):(.+)$/);
  if (!m) throw new Error('Bad ciphertext');
  const { key } = dataKey_(Number(m[1]));
  const buf = unb64_(m[2]);
  return utf8Decode_(KCMCrypto.gcm(key, buf.slice(0, 12)).decrypt(buf.slice(12)));
}
/** Creates a new key version and re-encrypts stored secrets. Old key versions are kept so old backups stay readable. */
function rotateDataKey_() {
  const props = PropertiesService.getScriptProperties();
  const next = Number(props.getProperty('DATA_KEY_VERSION') || 1) + 1;
  props.setProperty('DATA_KEY_V' + next, b64_(randomBytes_(32)));
  const col = TABS.Users.indexOf('MfaSecret');
  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const plain = rows.map((r, i) => (i > 0 && r[col] ? decrypt_(r[col]) : null)); // decrypt with old versions first
    props.setProperty('DATA_KEY_VERSION', String(next));
    plain.forEach((p, i) => { if (p) sh.getRange(i + 1, col + 1).setValue(encrypt_(p)); });
  });
  return next;
}

/* =====================================================================
 * TOTP multi-factor authentication (RFC 6238, 30 s, 6 digits, SHA-1 for authenticator-app compatibility)
 * ===================================================================== */

const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
function base32_(bytes) { let bits = '', s = ''; bytes.forEach(b => { bits += ('00000000' + b.toString(2)).slice(-8); }); for (let i = 0; i + 5 <= bits.length; i += 5) s += B32[parseInt(bits.substr(i, 5), 2)]; return s; }
function unbase32_(s) { let bits = ''; String(s).toUpperCase().replace(/[^A-Z2-7]/g, '').split('').forEach(c => { bits += ('00000' + B32.indexOf(c).toString(2)).slice(-5); }); const out = []; for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.substr(i, 8), 2)); return new Uint8Array(out); }
function totpAt_(secretB32, step) {
  const msg = new Uint8Array(8);
  let x = step; for (let i = 7; i >= 0; i--) { msg[i] = x & 255; x = Math.floor(x / 256); }
  const h = KCMCrypto.hmac(KCMCrypto.sha1, unbase32_(secretB32), msg);
  const o = h[19] & 15;
  return String((((h[o] & 127) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3]) % 1000000).padStart(6, '0');
}
/** Accepts the current code ±1 step (clock drift) and refuses a code that was already used (replay). */
function verifyTotp_(email, secretB32, code) {
  code = String(code || '').replace(/\D/g, '');
  if (code.length !== 6) return false;
  const now = Math.floor(Date.now() / 30000);
  const cache = CacheService.getScriptCache();
  const last = Number(cache.get('totp-last:' + email) || 0);
  for (let d = -1; d <= 1; d++) {
    const step = now + d;
    if (step <= last) continue;
    if (constantTimeEqual_(totpAt_(secretB32, step), code)) { cache.put('totp-last:' + email, String(step), 300); return true; }
  }
  return false;
}

/* =====================================================================
 * Login completion: every sign-in method (password, email code, Google, password reset) ends here,
 * so the MFA requirement cannot be bypassed by choosing a different method.
 * ===================================================================== */

function finishLogin_(email, opts) {
  const user = upsertUser_(email, opts);
  if (!opts.registering) accessGate_(user);
  if (!needsMfa_(user)) return startSession_(email, Object.assign({}, opts, { mfa: false }));
  const challenge = randomToken_();
  const enrolled = !!user.MfaSecret;
  const state = { email, provider: opts.provider || '', stage: enrolled ? 'verify' : 'setup', attempts: 0 };
  let out = { mfa: state.stage, challenge };
  if (!enrolled) {
    state.secret = base32_(randomBytes_(20));
    const label = encodeURIComponent(APP.name + ':' + email);
    out = Object.assign(out, { secret: state.secret, otpauth: `otpauth://totp/${label}?secret=${state.secret}&issuer=${encodeURIComponent(APP.name)}&period=30&digits=6` });
  }
  CacheService.getScriptCache().put('mfa:' + hash_(challenge), JSON.stringify(state), 600);
  log_(email, 'mfa_challenge', email, state.stage);
  return out;
}

function mfaState_(challenge) {
  const key = 'mfa:' + hash_(String(challenge || ''));
  const raw = CacheService.getScriptCache().get(key);
  if (!raw) throw userError_('This sign-in step has expired. Please sign in again.', 'auth');
  const st = JSON.parse(raw);
  st.attempts++;
  if (st.attempts > 5) { CacheService.getScriptCache().remove(key); throw userError_('Too many wrong codes. Please sign in again.', 'auth'); }
  CacheService.getScriptCache().put(key, JSON.stringify(st), 600);
  return { key, st };
}

/** Second step for enrolled users: 6-digit authenticator code or a one-time recovery code. */
function mfaVerify_(b) {
  const { key, st } = mfaState_(b.challenge);
  if (st.stage !== 'verify') throw userError_('Please finish setting up your authenticator app.');
  const user = findUser_(st.email);
  if (!user || !user.MfaSecret) throw userError_('Please sign in again.', 'auth');
  let ok = false, usedRecovery = false;
  if (b.recoveryCode) {
    const codes = JSON.parse(user.RecoveryCodes || '[]');
    const h = hash_(String(b.recoveryCode).replace(/[^A-Za-z0-9]/g, '').toUpperCase() + ':' + st.email);
    const idx = codes.indexOf(h);
    if (idx !== -1) { codes.splice(idx, 1); setUserFields_(st.email, { RecoveryCodes: JSON.stringify(codes) }); ok = true; usedRecovery = true; }
  } else {
    ok = verifyTotp_(st.email, decrypt_(user.MfaSecret), b.code);
  }
  if (!ok) { log_(st.email, 'mfa_failed', st.email, ''); throw userError_('That code is not right. Check the time on your phone and try the newest code.'); }
  CacheService.getScriptCache().remove(key);
  if (usedRecovery) log_(st.email, 'mfa_recovery_code_used', st.email, '');
  return startSession_(st.email, { provider: st.provider, mfa: true });
}

/** First-time setup: the user scanned the QR code / typed the key and confirms with a current code. */
function mfaSetupConfirm_(b) {
  const { key, st } = mfaState_(b.challenge);
  if (st.stage !== 'setup' || !st.secret) throw userError_('Please sign in again.', 'auth');
  if (!verifyTotp_(st.email, st.secret, b.code)) throw userError_('That code is not right. Make sure you added the key to your authenticator app and use the newest code.');
  const recovery = [], hashes = [];
  for (let i = 0; i < 8; i++) {
    let c = ''; for (let j = 0; j < 10; j++) c += 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[randomInt_(32)];
    recovery.push(c.slice(0, 5) + '-' + c.slice(5)); hashes.push(hash_(c + ':' + st.email));
  }
  setUserFields_(st.email, { MfaSecret: encrypt_(st.secret), MfaEnabledAt: new Date(), RecoveryCodes: JSON.stringify(hashes) });
  CacheService.getScriptCache().remove(key);
  log_(st.email, 'mfa_enabled', st.email, '');
  return Object.assign(startSession_(st.email, { provider: st.provider, mfa: true }), { recoveryCodes: recovery });
}

/** Admins can reset another person's authenticator (lost phone). Never their own, and admins cannot reset the super admin. */
function resetUserMfa_(b) {
  const actor = requirePerm_(b.token, 'users.manage');
  const email = cleanEmail_(b.email);
  if (email === actor.Email) throw userError_('You cannot reset your own authenticator. Ask another administrator.');
  const target = findUser_(email);
  if (!target) throw userError_('User not found.');
  if (roleOf_(target) === 'SUPER_ADMIN') throw userError_('Only the super admin can reset this account.');
  setUserFields_(email, { MfaSecret: '', MfaEnabledAt: '', RecoveryCodes: '' });
  if (typeof dropPasskeys_ === 'function') dropPasskeys_(email);
  revokeSessions_(email);
  log_(actor.Email, 'mfa_reset', email, '');
  return { reset: true };
}

function revokeSessions_(email) {
  withLock_(() => {
    const sh = sheet_('Sessions');
    const rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) if (rows[i][1] === email) { CacheService.getScriptCache().remove('sess:' + rows[i][0]); sh.deleteRow(i + 1); }
  });
}

/* ======================= Core.gs ======================= */
/**
 * M-Tech Business Solutions — Operations Centre backend (Google Apps Script + Google Sheets)
 * ------------------------------------------------------------------------------------------
 * The Google Sheet this script is attached to is the database (one tab per table, created by setup()).
 * Deploy as a Web app (Execute as: Me · Who has access: Anyone) and put the /exec URL in the website
 * setting Site:ApiUrl. Full steps: backend/SETUP.md.
 *
 * Files (paste dist/MTech-Backend.gs, which combines them in this order):
 *   Vendor.gs (audited crypto library) · Security.gs · Core.gs (this) · Ops.gs (business modules) · Seed.gs
 *
 * Security
 *  - No secrets in these files. Keys, pepper and settings live in Script Properties / the Settings tab.
 *  - Passwords: Argon2id. Accounts that can manage users, verify payments, change settings or delete
 *    records must use an authenticator app (TOTP). Sessions: random token, only its SHA-256 hash is stored.
 *  - Every protected action checks a permission on the server (PERM_CATALOG in Security.gs).
 *  - Sheet text is sanitised against formula injection (safe_).
 */

const APP = {
  name: 'M-Tech Business Solutions',
  short: 'M-Tech',
  version: '2.2.0',
  sessionDays: 7,
  privilegedSessionHours: 12,
  codeMinutes: 15,
};

/** Every tab and its columns. Columns may be appended in later versions, never reordered. */
const TABS = {
  Users: ['Email', 'Name', 'Role', 'Status', 'Provider', 'Picture', 'Created', 'LastLogin', 'InvitedBy', 'PasswordHash', 'PasswordSalt', 'MfaSecret', 'MfaEnabledAt', 'RecoveryCodes',
    'Username', 'JobTitle', 'Profiles', 'MustChangePassword', 'ClientID'],
  AccessProfiles: ['ProfileID', 'Name', 'Description', 'Permissions', 'Updated', 'UpdatedBy'],
  Clients: ['ClientID', 'Created', 'Name', 'Industry', 'ContactPerson', 'Email', 'Phone', 'VatNumber', 'Address', 'Website', 'Status', 'Owner', 'Notes', 'Updated', 'Demo', 'Color', 'PortalToken', 'PortalUntil'],
  Leads: ['LeadID', 'Created', 'Name', 'Company', 'Email', 'Phone', 'Service', 'Budget', 'Message', 'Source', 'Stage', 'Owner', 'Value', 'NextAction', 'NextDate',
    'ClientID', 'ProjectID', 'LostReason', 'Updated', 'Demo'],
  Projects: ['ProjectID', 'Created', 'Name', 'ClientID', 'Service', 'Model', 'Package', 'Stage', 'Health', 'Progress', 'Owner', 'Start', 'Due', 'Value',
    'Summary', 'Updated', 'Demo', 'Color', 'FolderID'],
  Tasks: ['TaskID', 'Created', 'ProjectID', 'Title', 'Owner', 'Due', 'Priority', 'Status', 'Notes', 'Completed', 'CreatedBy', 'Demo'],
  Systems: ['SystemID', 'Created', 'Name', 'ClientID', 'ProjectID', 'Type', 'Status', 'Version', 'LiveUrl', 'AdminUrl', 'RepoUrl', 'Backend', 'Hosting', 'Domain',
    'LastDeploy', 'Health', 'HealthCode', 'LastChecked', 'Notes', 'Updated', 'Demo', 'Color'],
  SystemDocs: ['DocID', 'Created', 'SystemID', 'Title', 'Industry', 'Version', 'Summary', 'Modules', 'Roles', 'Workflows', 'DataModel', 'TechStack', 'Security', 'Deployment', 'Testing', 'Handover', 'Reuse', 'Effort', 'Lessons', 'Updated', 'UpdatedBy', 'Demo'],
  Requests: ['RequestID', 'Created', 'Channel', 'Name', 'Company', 'Email', 'Phone', 'Industry', 'Package', 'Option', 'OnceOff', 'Monthly', 'Upfront', 'Spec', 'Message',
    'QuoteID', 'LeadID', 'ClientID', 'Status', 'Owner', 'NextAction', 'NextDate', 'Updated', 'Demo'],
  Tickets: ['TicketID', 'Created', 'ClientID', 'SystemID', 'Subject', 'Detail', 'Priority', 'Status', 'Owner', 'Minutes', 'Resolved', 'Updated', 'Demo'],
  Quotes: ['QuoteID', 'Created', 'ClientID', 'LeadID', 'ProjectID', 'Title', 'Lines', 'Subtotal', 'VatRate', 'Vat', 'Total', 'Status', 'ValidUntil', 'Notes',
    'CreatedBy', 'Updated', 'Demo', 'Option', 'Monthly', 'Spec', 'AcceptToken', 'AcceptedBy', 'AcceptedAt'],
  Invoices: ['InvoiceID', 'Created', 'ClientID', 'ProjectID', 'QuoteID', 'SubscriptionID', 'Kind', 'Period', 'Lines', 'Subtotal', 'VatRate', 'Vat', 'Total',
    'Status', 'Issued', 'Due', 'Notes', 'CreatedBy', 'Updated', 'Demo'],
  Payments: ['PaymentID', 'Created', 'InvoiceID', 'ClientID', 'Amount', 'Date', 'Method', 'Reference', 'Status', 'RecordedBy', 'VerifiedBy', 'VerifiedAt', 'Notes', 'Demo'],
  Subscriptions: ['SubscriptionID', 'Created', 'ClientID', 'ProjectID', 'SystemID', 'Plan', 'Kind', 'Monthly', 'Onboarding', 'Start', 'TermMonths', 'BillingDay',
    'Status', 'Notes', 'Updated', 'Demo'],
  Settings: ['Key', 'Value', 'Updated', 'UpdatedBy'],
  Counters: ['Prefix', 'Next'],
  Activity: ['Time', 'Actor', 'Action', 'Target', 'Details'],
  Sessions: ['TokenHash', 'Email', 'Created', 'Expires', 'MFA'],
  Passkeys: ['CredID', 'Email', 'PublicKey', 'SignCount', 'Name', 'Created', 'LastUsed'],
  Codes: ['Email', 'CodeHash', 'Expires', 'Attempts'],
};

/* =====================================================================
 * Web entry points
 * ===================================================================== */

function doGet() {
  return json_({ ok: true, data: { name: APP.name, version: APP.version } });
}

function doPost(e) {
  let body = {};
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json_({ ok: false, error: 'Bad request' });
  }
  return json_(handle_(body));
}

/** Runs one action. Also used directly by the local test server and the browser demo. */
function handle_(body) {
  const action = String(body.action || '');
  const handler = ACTIONS[action];
  if (!handler) return { ok: false, error: 'Unknown action' };
  try {
    PROFILE_CACHE_ = null; TABLE_CACHE_ = {}; TV_ = null; TOUCHED_ = {}; NAMES_ = null; COLORS_ = null; if (typeof SETTINGS_CACHE_ !== "undefined") SETTINGS_CACHE_ = null;
    return { ok: true, data: handler(body) };
  } catch (err) {
    const msg = err && err.userMessage ? err.userMessage : 'Something went wrong. Please try again.';
    if (!(err && err.userMessage)) console.error(action, err && err.stack || err);
    return { ok: false, error: msg, code: err && err.code || 'error' };
  }
}

const ACTIONS = {
  // public
  ping: () => ({ name: APP.name, version: APP.version, demo: typeof BROWSER_DEMO_ !== 'undefined' && !!BROWSER_DEMO_ }),
  signIn: signIn_,
  requestCode: requestCode_,
  resetPassword: resetPassword_,
  setFirstPassword: setFirstPassword_,
  mfaVerify: mfaVerify_,
  mfaSetupConfirm: mfaSetupConfirm_,
  submitEnquiry: b => submitEnquiry_(b),
  // signed in
  me: b => meSummary_(requireUser_(b.token)),
  // one call when the app opens: who I am, the settings and the dashboard (saves two round trips)
  boot: b => ({ me: meSummary_(requireUser_(b.token)), settings: getSettings_(b), dashboard: dashboard_(b), version: APP.version }),
  signOut: signOut_,
  changeMyPassword: changeMyPassword_,
  // team & access
  listUsers: listUsers_,
  saveUser: saveUser_,
  listProfiles: listProfiles_,
  saveProfile: saveProfile_,
  deleteProfile: deleteProfile_,
  resetUserMfa: resetUserMfa_,
  activity: activity_,
};

/** What the signed-in person may see: who they are, their permissions, and the names of staff (for owner pickers). */
function meSummary_(u) {
  const staff = readTable_('Users').filter(x => isStaff_(x) && x.Status !== 'disabled').map(x => ({ email: x.Email, name: x.Name || x.Email }));
  return Object.assign(publicUser_(u), { staff });
}

/** What the browser may know about a user. Never includes hashes, secrets or recovery codes. */
function publicUser_(u) {
  return { email: u.Email, name: u.Name || '', username: u.Username || '', jobTitle: u.JobTitle || '', role: roleOf_(u), isStaff: isStaff_(u),
    permissions: permissionsOf_(u), profiles: isStaff_(u) ? profileIdsOf_(u) : [], mfaRequired: needsMfa_(u), mfaEnabled: !!u.MfaSecret };
}

/** Who may open a session. */
function accessGate_(user) {
  if (user.Status === 'disabled') throw userError_('This account has been disabled. Please contact your administrator.');
  if (!isStaff_(user) && roleOf_(user) !== 'CLIENT') throw userError_('This account cannot sign in.');
}

/** Creates the account row if needed (owner = super admin) and records the sign-in time. Never creates staff accounts for strangers. */
function upsertUser_(email, opts) {
  opts = opts || {};
  const owner = String(prop_('OWNER_EMAIL') || '').toLowerCase();
  let result = null;
  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === email);
    const now = new Date();
    if (idx === -1) {
      if (email !== owner && !opts.allowCreate) throw userError_('There is no account for this email. Ask your administrator.');
      const row = TABS.Users.map(() => '');
      Object.assign(row, { 0: email, 1: safe_(opts.name || ''), 2: email === owner ? 'SUPER_ADMIN' : (opts.role || 'CLIENT'), 3: 'active', 4: opts.provider || '', 6: now, 7: now });
      sh.appendRow(row);
      result = rowToObj_(TABS.Users, row);
    } else {
      const r = rows[idx];
      if (email === owner && roleOf_({ Role: r[2] }) !== 'SUPER_ADMIN') { r[2] = 'SUPER_ADMIN'; sh.getRange(idx + 1, 3).setValue('SUPER_ADMIN'); }
      sh.getRange(idx + 1, 8).setValue(now);
      if (opts.provider && !r[4]) sh.getRange(idx + 1, 5).setValue(opts.provider);
      result = rowToObj_(TABS.Users, r);
    }
  });
  TABLE_CACHE_ = {};
  return result;
}

function sendMail_(to, subject, html, opts) {
  if (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_) return true;
  opts = opts || {};
  try {
    const company = setting_('company_name') || APP.name;
    MailApp.sendEmail(Object.assign({
      to, subject, name: company,
      htmlBody: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0f172a;max-width:560px">${html}
        ${opts.raw ? '' : `<hr style="border:0;border-top:1px solid #e2e8f0;margin:24px 0"><p style="font-size:12px;color:#64748b">${esc_(company)}${setting_('company_email') ? ' · ' + esc_(setting_('company_email')) : ''}</p>`}</div>`,
    }, opts.attachments ? { attachments: opts.attachments } : {}, opts.replyTo ? { replyTo: opts.replyTo } : {}));
    return true;
  } catch (e) { console.error('Mail failed', to, e); return false; }
}

function siteUrl_(path) { return String(prop_('SITE_URL') || 'https://mathonsimm.github.io/M-Tech-Business-Solutions').replace(/\/$/, '') + (path || ''); }
function siteLink_(path, label) {
  return `<p><a href="${siteUrl_(path)}" style="display:inline-block;background:#1d4ed8;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:700">${label}</a></p>`;
}
function day_(d) { if (!d) return 0; const t = new Date(d).getTime(); return isNaN(t) ? 0 : t; }
function ymd_(d) { const t = d ? new Date(d) : null; if (!t || isNaN(t.getTime())) return ''; return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2); }

/** Users.MustChangePassword and other per-field updates. */
function setUserFields_(email, fields) {
  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === email);
    if (idx < 1) return;
    Object.keys(fields).forEach(k => { const c = TABS.Users.indexOf(k); if (c !== -1) sh.getRange(idx + 1, c + 1).setValue(fields[k]); });
  });
  TABLE_CACHE_ = {};
}

function requestCode_(b) {
  const email = cleanEmail_(b.email);
  const cache = CacheService.getScriptCache();
  const key = 'code-rate:' + email;
  const count = Number(cache.get(key) || 0);
  if (count >= 5) throw userError_('Too many codes requested. Please wait 15 minutes and try again.');
  cache.put(key, String(count + 1), 15 * 60);

  const code = String(100000 + randomInt_(900000));
  withLock_(() => {
    const sh = sheet_('Codes');
    deleteRowsWhere_(sh, r => r[0] === email);
    sh.appendRow([email, hash_(code + ':' + email), new Date(Date.now() + APP.codeMinutes * 60000), 0]);
  });
  sendMail_(email, `Your ${APP.name} sign-in code: ${code}`,
    `<p>Hi,</p><p>Your sign-in code is:</p><p style="font-size:28px;font-weight:700;letter-spacing:4px">${code}</p>
     <p>It expires in ${APP.codeMinutes} minutes. If you didn't ask for this code, you can ignore this email.</p>`);
  return { sent: true };
}

function verifyCodeOnly_(email, rawCode) {
  const code = String(rawCode || '').replace(/\D/g, '');
  let ok = false;
  withLock_(() => {
    const sh = sheet_('Codes');
    const rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) {
      if (rows[i][0] !== email) continue;
      const expired = new Date(rows[i][2]).getTime() < Date.now();
      const attempts = Number(rows[i][3] || 0);
      if (expired || attempts >= 5) { sh.deleteRow(i + 1); break; }
      if (rows[i][1] === hash_(code + ':' + email)) { ok = true; sh.deleteRow(i + 1); }
      else sh.getRange(i + 1, 4).setValue(attempts + 1);
      break;
    }
  });
  if (!ok) throw userError_('That code is wrong or has expired. Please request a new one.');
}

/* ---------- passwords (hashing lives in Security.gs) ---------- */
function pepper_() {
  const props = PropertiesService.getScriptProperties();
  let p = props.getProperty('PASSWORD_PEPPER');
  if (!p) { p = randomToken_(); props.setProperty('PASSWORD_PEPPER', p); }
  return p;
}

function checkPassword_(password) {
  const pw = String(password || '');
  if (pw.length < 10 || pw.length > 128) throw userError_('Your password must be at least 10 characters.');
  if (!/[A-Za-z]/.test(pw) || !/[0-9]/.test(pw)) throw userError_('Use letters and at least one number in your password.');
  if (/^(password|kcm|admin|qwerty|123456)/i.test(pw)) throw userError_('Please choose a less common password.');
  return pw;
}

function setPassword_(email, password) {
  const h = newPasswordHash_(password);
  setUserFields_(email, { PasswordHash: h.hash, PasswordSalt: h.scheme });
}

function loginRateLimit_(email) {
  const cache = CacheService.getScriptCache();
  const key = 'login-rate:' + email;
  const n = Number(cache.get(key) || 0);
  if (n >= 8) throw userError_('Too many sign-in attempts. Please wait 15 minutes, or reset your password.');
  cache.put(key, String(n + 1), 15 * 60);
  // global brake against password spraying across many accounts (Apps Script cannot see client IPs)
  const g = 'login-global:' + Math.floor(Date.now() / 60000);
  const gn = Number(cache.get(g) || 0);
  if (gn >= 60) throw userError_('Sign-in is busy. Please try again in a minute.');
  cache.put(g, String(gn + 1), 120);
}

/** Turns what the person typed (email or username) into the account email, or '' if there is no such account. */
function loginEmail_(id) {
  const v = String(id || '').trim().toLowerCase().slice(0, 254);
  if (!v) return '';
  if (v.indexOf('@') !== -1) return cleanEmail_(v);
  const u = readTable_('Users').find(x => String(x.Username || '').toLowerCase() === v);
  return u ? u.Email : '';
}

function tempPasswordExpired_(u) { const t = day_(u.MustChangePassword); return !!t && t < Date.now(); }

/** Email-or-username + password sign-in. */
function signIn_(b) {
  const typed = String(b.email || b.login || '').trim().toLowerCase();
  if (!typed) throw userError_('Enter your email or username.');
  loginRateLimit_(typed);
  const email = loginEmail_(typed);
  const user = email ? findUser_(email) : null;
  const wrong = userError_('That email, username or password is incorrect. First time signing in? Use the temporary password your manager gave you, or "Forgot or set password".');
  const password = String(b.password || '').slice(0, 128);
  if (!user || !user.PasswordHash) { if (!user) argonHash_(password, randomBytes_(16), false); throw wrong; } // same work either way (timing)
  if (!verifyPassword_(user, password)) { log_(email, 'sign_in_failed', email, ''); throw wrong; }
  CacheService.getScriptCache().remove('login-rate:' + typed);
  if (String(user.PasswordHash).indexOf('$argon2id$') !== 0) { setPassword_(email, password); log_(email, 'password_rehashed', email, 'argon2id'); }
  if (user.MustChangePassword) {
    if (user.Status === 'disabled') accessGate_(user);
    if (tempPasswordExpired_(user)) throw userError_('Your temporary password has expired. Ask your manager to set a new one.');
    const challenge = randomToken_();
    CacheService.getScriptCache().put('pwchg:' + hash_(challenge), JSON.stringify({ email, attempts: 0 }), 600);
    return { mustChangePassword: true, challenge, name: String(user.Name || '').split(' ')[0] };
  }
  return finishLogin_(email, { provider: 'password' });
}

/** First sign-in with a temporary password: the person chooses their own password, then continues (authenticator if required). */
function setFirstPassword_(b) {
  const key = 'pwchg:' + hash_(String(b.challenge || ''));
  const raw = CacheService.getScriptCache().get(key);
  if (!raw) throw userError_('This step has expired. Please sign in again with your temporary password.', 'auth');
  const st = JSON.parse(raw);
  const password = checkPassword_(b.password);
  const user = findUser_(st.email);
  if (!user || !user.MustChangePassword) throw userError_('Please sign in again.', 'auth');
  if (verifyPassword_(user, password)) throw userError_('Choose a new password, not the temporary one.');
  CacheService.getScriptCache().remove(key);
  setPassword_(st.email, password);
  setUserFields_(st.email, { MustChangePassword: '' });
  log_(st.email, 'password_changed', st.email, 'first sign-in');
  return finishLogin_(st.email, { provider: 'password' });
}

/** Signed in: change my own password. Needs the current one; other devices are signed out. */
function changeMyPassword_(b) {
  const user = requireUser_(b.token);
  if (!user.PasswordHash || !verifyPassword_(user, String(b.current || '').slice(0, 128))) {
    log_(user.Email, 'password_change_failed', user.Email, '');
    throw userError_('Your current password is not right.');
  }
  const password = checkPassword_(b.password);
  if (password === String(b.current)) throw userError_('Your new password must be different from the current one.');
  setPassword_(user.Email, password);
  setUserFields_(user.Email, { MustChangePassword: '' });
  const keep = hash_(String(b.token));
  withLock_(() => {
    const sh = sheet_('Sessions');
    const rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) if (rows[i][1] === user.Email && rows[i][0] !== keep) { CacheService.getScriptCache().remove('sess:' + rows[i][0]); sh.deleteRow(i + 1); }
  });
  log_(user.Email, 'password_changed', user.Email, 'self-service');
  return { changed: true };
}

/** Forgot / first-time password: verify the emailed code, then save the new password and sign in. */
function resetPassword_(b) {
  const email = cleanEmail_(b.email);
  const password = checkPassword_(b.password);
  verifyCodeOnly_(email, b.code);
  if (!findUser_(email)) throw userError_('We couldn\'t find an account for that email. Ask your administrator to create one.');
  setPassword_(email, password);
  setUserFields_(email, { MustChangePassword: '' });
  revokeSessions_(email); // a password reset signs out every other device
  log_(email, 'password_set', email, '');
  return finishLogin_(email, { provider: 'password' });
}

/** Only called after every required factor has been checked (finishLogin_ in Security.gs, or registration). */
function startSession_(email, opts) {
  const user = findUser_(email) || upsertUser_(email, opts);
  const token = randomToken_();
  const ms = needsMfa_(user) ? APP.privilegedSessionHours * 3600000 : APP.sessionDays * 86400000;
  withLock_(() => {
    const sh = sheet_('Sessions');
    deleteRowsWhere_(sh, r => new Date(r[3]).getTime() < Date.now()); // tidy expired sessions
    sh.appendRow([hash_(token), email, new Date(), new Date(Date.now() + ms), opts.mfa ? 'yes' : '']);
  });
  log_(email, 'sign_in', email, (opts.provider || '') + (opts.mfa ? ' + MFA' : ''));
  return { token, user: publicUser_(user) };
}

function signOut_(b) {
  const h = hash_(String(b.token || ''));
  withLock_(() => deleteRowsWhere_(sheet_('Sessions'), r => r[0] === h));
  CacheService.getScriptCache().remove('sess:' + h);
  return { signedOut: true };
}

/** Signed-in user for a session token (throws if missing or expired). */
function requireUser_(token, allowPending) {
  if (!token) throw userError_('Please sign in.', 'auth');
  const h = hash_(String(token));
  const cache = CacheService.getScriptCache();
  let sess = cache.get('sess:' + h);
  if (!sess) {
    const rows = sheet_('Sessions').getDataRange().getValues();
    const row = rows.find((r, i) => i > 0 && r[0] === h && new Date(r[3]).getTime() > Date.now());
    if (!row) throw userError_('Your session has expired. Please sign in again.', 'auth');
    sess = row[1] + '|' + (row[4] === 'yes' ? 'mfa' : '') + '|' + new Date(row[3]).getTime();
    cache.put('sess:' + h, sess, 300);
  }
  const [email, mfa, expires] = sess.split('|');
  if (Number(expires) < Date.now()) throw userError_('Your session has expired. Please sign in again.', 'auth');
  const user = findUser_(email);
  if (!user || user.Status === 'disabled') throw userError_('Please sign in.', 'auth');
  // a session opened before the user became privileged (or without MFA) cannot use a privileged role
  if (needsMfa_(user) && mfa !== 'mfa') throw userError_('Please sign in again with your authenticator app.', 'auth');
  if (user.Status === 'pending' && !allowPending) accessGate_(user);
  return user;
}

function findUser_(email) {
  return readTable_('Users').find(u => u.Email === email) || null;
}

function listUsers_(b) {
  requirePerm_(b.token, 'users.view');
  return readTable_('Users').map(u => ({ email: u.Email, name: u.Name, username: u.Username || '', jobTitle: u.JobTitle || '', role: roleOf_(u), status: u.Status,
    provider: u.Provider, created: iso_(u.Created), lastLogin: iso_(u.LastLogin), invitedBy: u.InvitedBy, mfa: !!u.MfaSecret, mfaRequired: needsMfa_(u),
    profiles: isStaff_(u) ? profileIdsOf_(u) : [], mustChangePassword: !!u.MustChangePassword, tempExpired: tempPasswordExpired_(u) }));
}

const USERNAME_RE = /^[a-z0-9][a-z0-9._-]{2,29}$/;

/**
 * Create a staff account or change one. Admins and managers (users.manage) have the same powers here, except:
 * nobody changes their own access, the super admin can't be created or changed, and nobody can give a profile
 * that allows more than they are allowed themselves (no privilege escalation).
 * A temporary password works once: at first sign-in the employee must choose their own (expires after 7 days).
 * Client accounts can only be enabled or disabled here.
 */
function saveUser_(b) {
  const actor = requirePerm_(b.token, 'users.manage');
  const email = cleanEmail_(b.email);
  const status = String(b.status || 'active');
  if (['active', 'disabled'].indexOf(status) === -1) throw userError_('Invalid status.');
  if (email === actor.Email) throw userError_('You cannot change your own access. Ask another administrator or manager.');
  if (String(b.role || '').toUpperCase() === 'SUPER_ADMIN') throw userError_('The super admin role cannot be assigned here.');
  const target = findUser_(email);
  if (target && roleOf_(target) === 'SUPER_ADMIN') throw userError_('The super admin account cannot be changed.');

  // client accounts: status only
  if (target && !isStaff_(target) || String(b.role || '').toUpperCase() === 'CLIENT') {
    if (!target) throw userError_('Client accounts are created from the client record.');
    setUserFields_(email, { Status: status });
    if (status === 'disabled') revokeSessions_(email);
    log_(actor.Email, 'user_updated', email, roleOf_(target) + ' / ' + status);
    return { saved: true };
  }

  // which profiles: explicit list, or (older callers) the default profile for a role
  let ids = Array.isArray(b.profiles) ? b.profiles.map(String) : null;
  if (!ids && b.role) { const d = ROLE_DEFAULT_PROFILE[LEGACY_ROLES[String(b.role)] || String(b.role).toUpperCase()]; if (!d) throw userError_('Invalid role.'); ids = [d]; }
  if (!ids && target) ids = profileIdsOf_(target);
  const known = profiles_().map(p => p.id);
  ids = ids.filter((x, i) => known.indexOf(x) !== -1 && ids.indexOf(x) === i);
  if (!ids.length) throw userError_('Give at least one access profile.');
  const perms = permsOfProfiles_(ids);
  const mine = permissionsOf_(actor);
  const over = perms.filter(p => mine.indexOf(p) === -1);
  if (over.length) throw userError_('You cannot give access you do not have yourself (' + over.map(x => (PERM_CATALOG.find(c => c.id === x) || {}).label || x).join(', ') + ').', 'forbidden');
  if (target && roleOf_(target) === 'ADMIN' && mine.indexOf('data.erase') === -1) throw userError_('Only an administrator can change an administrator.', 'forbidden');

  const name = safe_(String(b.name || (target && target.Name) || '').replace(/\s+/g, ' ').trim(), 80);
  if (!target && name.split(' ').filter(Boolean).length < 2 && Array.isArray(b.profiles)) throw userError_('Enter the employee\'s name and surname.');
  let username = String(b.username !== undefined ? b.username : (target && target.Username) || '').trim().toLowerCase();
  if (username) {
    if (!USERNAME_RE.test(username)) throw userError_('Usernames are 3 to 30 characters: letters, numbers, dots, dashes or underscores.');
    if (readTable_('Users').some(u => u.Email !== email && String(u.Username || '').toLowerCase() === username)) throw userError_('That username is taken. Try another.');
  }
  const jobTitle = safe_(String(b.jobTitle !== undefined ? b.jobTitle : (target && target.JobTitle) || '').trim(), 60);
  const temp = b.tempPassword ? checkPassword_(b.tempPassword) : '';
  if (!target && Array.isArray(b.profiles) && !temp) throw userError_('Set a temporary password for the new employee.');
  const tier = tierFor_(perms);

  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === email);
    if (idx === -1) {
      const row = TABS.Users.map(() => '');
      Object.assign(row, { 0: email, 1: name, 2: tier, 3: status, 4: 'invited', 6: new Date(), 8: actor.Email });
      sh.appendRow(row);
    }
  });
  const fields = { Name: name, Role: tier, Status: status, Username: username, JobTitle: jobTitle, Profiles: ids.join(',') };
  setUserFields_(email, fields);
  if (temp) { setPassword_(email, temp); setUserFields_(email, { MustChangePassword: new Date(Date.now() + 7 * 86400000).toISOString() }); }
  const before = target ? profileIdsOf_(target).join(',') : '';
  if (target && (before !== ids.join(',') || status === 'disabled' || temp)) revokeSessions_(email); // changes apply immediately
  log_(actor.Email, target ? 'user_updated' : 'user_created', email, (target ? before + ' → ' : '') + ids.join(',') + ' / ' + status + (temp ? ' / temporary password set' : ''));
  if (!target) {
    const how = temp ? `Your manager will give you a <strong>temporary password</strong>. Sign in with ${username ? `your username <strong>${esc_(username)}</strong> or ` : ''}this email address, then choose your own password.`
      : `Open the Operations Centre sign-in page, then choose <strong>Forgot or set password</strong> to create your password with this email address (${esc_(email)}).`;
    sendMail_(email, `Your ${APP.name} staff account`,
      `<p>Hi${name ? ' ' + esc_(name.split(' ')[0]) : ''},</p><p>${esc_(actor.Name || actor.Email)} has created your staff account for the ${APP.name} Operations Centre${jobTitle ? ' (' + esc_(jobTitle) + ')' : ''}.</p>
       <p>${how}${needsMfa_({ Role: tier, Profiles: ids.join(',') }) ? ' You\'ll also be asked to set up an authenticator app (such as Google Authenticator or Microsoft Authenticator) on your phone.' : ''}</p>${siteLink_('/portal/', 'Open the Operations Centre')}`);
  }
  return { saved: true };
}

/* ---------- access profiles ---------- */

function listProfiles_(b) {
  requirePerm_(b.token, 'users.view');
  const users = readTable_('Users').filter(u => isStaff_(u) && roleOf_(u) !== 'SUPER_ADMIN');
  return { catalog: PERM_CATALOG, profiles: profiles_().map(p => Object.assign({}, p, { users: users.filter(u => profileIdsOf_(u).indexOf(p.id) !== -1 && u.Status !== 'disabled').length })) };
}

function saveProfile_(b) {
  const actor = requirePerm_(b.token, 'profiles.manage');
  const d = b.profile || {};
  const name = safe_(String(d.name || '').trim(), 50);
  if (name.length < 3) throw userError_('Give the profile a name.');
  const perms = cleanPerms_(d.permissions);
  if (!perms.length) throw userError_('Tick at least one tab or action.');
  const mine = permissionsOf_(actor);
  const over = perms.filter(p => mine.indexOf(p) === -1);
  if (over.length) throw userError_('You cannot build a profile with access you do not have yourself.', 'forbidden');
  let id = String(d.id || '').trim();
  const existing = id ? profiles_().find(p => p.id === id) : null;
  if (id && !existing) throw userError_('Profile not found.', 'notfound');
  if (existing && existing.locked) throw userError_('The Administrator profile cannot be changed.');
  if (profiles_().some(p => p.id !== id && p.name.toLowerCase() === name.toLowerCase())) throw userError_('There is already a profile with that name.');
  if (!id) id = 'p-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) + '-' + randomCode_(4).toLowerCase();
  const row = { ProfileID: id, Name: name, Description: safe_(d.description || '', 200), Permissions: perms.join(','), Updated: new Date(), UpdatedBy: actor.Email };
  withLock_(() => {
    const sh = sheet_('AccessProfiles');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === id);
    const vals = TABS.AccessProfiles.map(h => row[h]);
    if (idx > 0) sh.getRange(idx + 1, 1, 1, vals.length).setValues([vals]); else sh.appendRow(vals);
  });
  PROFILE_CACHE_ = null;
  log_(actor.Email, existing ? 'profile_updated' : 'profile_created', id, name + ': ' + perms.join(', '));
  return { id };
}

function deleteProfile_(b) {
  const actor = requirePerm_(b.token, 'profiles.manage');
  const id = String(b.id || '');
  const p = profiles_().find(x => x.id === id);
  if (!p) throw userError_('Profile not found.', 'notfound');
  if (p.builtIn) throw userError_('Built-in profiles cannot be deleted. You can edit them instead.');
  const inUse = readTable_('Users').filter(u => isStaff_(u) && profileIdsOf_(u).indexOf(id) !== -1);
  if (inUse.length) throw userError_('Remove this profile from ' + inUse.length + ' person(s) first.');
  withLock_(() => deleteRowsWhere_(sheet_('AccessProfiles'), r => r[0] === id));
  PROFILE_CACHE_ = null;
  log_(actor.Email, 'profile_deleted', id, p.name);
  return { deleted: true };
}

function activity_(b) {
  requirePerm_(b.token, 'audit.view');
  return readTable_('Activity').slice(-300).reverse().map(a => ({ time: iso_(a.Time), actor: a.Actor, action: a.Action, target: a.Target, details: a.Details }));
}

function publicRateLimit_() {
  if (typeof DEMO_MODE_ !== 'undefined' && DEMO_MODE_) return;
  const cache = CacheService.getScriptCache();
  const key = 'public-rate:' + Math.floor(Date.now() / 60000);
  const n = Number(cache.get(key) || 0);
  if (n >= 30) throw userError_('We are receiving a lot of requests. Please try again in a minute.');
  cache.put(key, String(n + 1), 120);
}

let SS_ = null, SHEETS_ = {};
function sheet_(name) {
  if (LOCK_DEPTH > 0) TOUCHED_[name] = 1; // anything used inside a write lock counts as changed
  if (SHEETS_[name]) return SHEETS_[name];
  const ss = SS_ || (SS_ = SpreadsheetApp.getActiveSpreadsheet());
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, TABS[name].length).setValues([TABS[name]]).setFontWeight('bold');
    sh.setFrozenRows(1);
  } else if (TABS[name] && !headersChecked_(name)) {
    // columns added in a later version: write the missing header cells once (existing rows keep their data)
    const have = sh.getLastColumn();
    if (have < TABS[name].length) sh.getRange(1, have + 1, 1, TABS[name].length - have).setValues([TABS[name].slice(have)]).setFontWeight('bold');
    markHeadersChecked_(name);
  }
  return (SHEETS_[name] = sh);
}

/* Header check once per backend version (remembered for 6 hours), instead of on every request. */
let HDR_OK_ = null;
function headersChecked_(name) {
  if (HDR_OK_ === null) { try { HDR_OK_ = JSON.parse(CacheService.getScriptCache().get('hdr:' + APP.version) || '{}'); } catch (e) { HDR_OK_ = {}; } }
  return !!HDR_OK_[name];
}
function markHeadersChecked_(name) {
  HDR_OK_[name] = 1;
  try { CacheService.getScriptCache().put('hdr:' + APP.version, JSON.stringify(HDR_OK_), 21600); } catch (e) { /* cache is optional */ }
}

/* Shared table cache between requests (Google's script cache). Any write bumps the data version, so a
   request never mixes old and new data from different versions. Sign-in tables are never cached. */
const NO_SHARED_CACHE_ = { Users: 1, Sessions: 1, Codes: 1, Activity: 1, Counters: 1 };
let TV_ = null, TOUCHED_ = {};
/** Version of each table in the shared cache (one cache call per request). */
function tableVersion_(name) {
  if (!TV_) { try { TV_ = CacheService.getScriptCache().getAll(Object.keys(TABS).map(t => 'tv:' + t)); } catch (e) { TV_ = {}; } }
  return TV_['tv:' + name] || '0';
}
/** Someone edited the Google Sheet by hand: that tab's cached copy is dropped straight away (simple trigger). */
function onEdit(e) {
  try { const name = e && e.range && e.range.getSheet().getName(); if (name && TABS[name]) CacheService.getScriptCache().put('tv:' + name, String(Date.now()), 21600); } catch (x) { /* cache is optional */ }
}
/** Called when a write lock is released: the tables touched get a new version, so old copies are ignored. */
function dataChanged_() {
  const names = Object.keys(TOUCHED_); TOUCHED_ = {};
  if (!names.length) return;
  const v = String(Date.now()) + Math.floor(Math.random() * 1000), put = {};
  names.forEach(n => { put['tv:' + n] = v; if (TV_) TV_['tv:' + n] = v; });
  try { CacheService.getScriptCache().putAll(put, 21600); } catch (e) { /* cache is optional */ }
}
const DATE_TAG_ = '\u0000d';
function sharedGet_(name) {
  if (NO_SHARED_CACHE_[name] || (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_)) return null;
  try {
    const c = CacheService.getScriptCache(), base = 'tb:' + name + ':' + tableVersion_(name), n = Number(c.get(base));
    if (!n) return null;
    const keys = []; for (let i = 0; i < n; i++) keys.push(base + ':' + i);
    const got = c.getAll(keys); if (Object.keys(got).length !== n) return null;
    return JSON.parse(keys.map(k => got[k]).join(''), (k, v) => (typeof v === 'string' && v.indexOf(DATE_TAG_) === 0 ? new Date(Number(v.slice(DATE_TAG_.length))) : v));
  } catch (e) { return null; }
}
function sharedPut_(name, values) {
  if (NO_SHARED_CACHE_[name] || (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_)) return;
  try {
    const json = JSON.stringify(values, function (k, v) { const raw = this[k]; return raw instanceof Date ? DATE_TAG_ + raw.getTime() : v; });
    if (json.length > 900000) return; // very large tables are read directly
    const c = CacheService.getScriptCache(), base = 'tb:' + name + ':' + tableVersion_(name), size = 90000, put = {};
    let n = 0; for (let i = 0; i < json.length; i += size) put[base + ':' + n++] = json.slice(i, i + size);
    put[base] = String(n);
    c.putAll(put, 1800); // 30 minutes at most, as a safety net for changes made outside the app
  } catch (e) { /* cache is optional */ }
}

let TABLE_CACHE_ = {};
function readTable_(name) {
  if (TABLE_CACHE_[name]) return TABLE_CACHE_[name];
  let values = sharedGet_(name);
  if (!values) { values = sheet_(name).getDataRange().getValues(); sharedPut_(name, values); }
  const headers = TABS[name];
  return (TABLE_CACHE_[name] = values.slice(1).filter(r => r[0] !== '').map(r => rowToObj_(headers, r)));
}

function rowToObj_(headers, row) {
  const o = {};
  headers.forEach((h, i) => { o[h] = row[i] === undefined ? '' : row[i]; });
  return o;
}

function deleteRowsWhere_(sh, pred) {
  const rows = sh.getDataRange().getValues();
  for (let i = rows.length - 1; i >= 1; i--) if (pred(rows[i])) sh.deleteRow(i + 1);
}

/** One script-wide lock serialises every write (Sheets has no transactions). Re-entrant within one request. */
let LOCK_DEPTH = 0;

function withLock_(fn) {
  if (LOCK_DEPTH > 0) { LOCK_DEPTH++; try { return fn(); } finally { LOCK_DEPTH--; } }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  LOCK_DEPTH = 1;
  try { return fn(); } finally { LOCK_DEPTH = 0; lock.releaseLock(); TABLE_CACHE_ = {}; dataChanged_(); }
}

/** Append-only audit trail. There is no API to edit or delete Activity rows. */
function log_(actor, action, target, details) {
  try { sheet_('Activity').appendRow([new Date(), safe_(actor), action, safe_(target), safe_(details, 2000)]); } catch (e) { console.error(e); }
  delete TABLE_CACHE_.Activity;
}

/** The last n rows of a table (the activity log grows forever; the dashboard only needs the latest). */
function readTail_(name, n) {
  const sh = sheet_(name), last = sh.getLastRow();
  if (last < 2) return [];
  const from = Math.max(2, last - n + 1);
  return sh.getRange(from, 1, last - from + 1, TABS[name].length).getValues().filter(r => r[0] !== '').map(r => rowToObj_(TABS[name], r));
}

function prop_(key) { return PropertiesService.getScriptProperties().getProperty(key); }

function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }

function hash_(s) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join(''); }

function randomCode_(n) { const c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < n; i++) s += c[randomInt_(c.length)]; return s; }

function iso_(v) { if (!v) return ''; const d = v instanceof Date ? v : new Date(v); return isNaN(d.getTime()) ? '' : d.toISOString(); }

function num_(v) { const n = Number(v); return isFinite(n) ? n : 0; }

function esc_(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function userError_(message, code) { const e = new Error(message); e.userMessage = message; e.code = code || 'user'; return e; }

function cleanEmail_(v) {
  const email = String(v || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) throw userError_('Please enter a valid email address.');
  return email;
}

/** Cleans text for the sheet: trims, limits length and stops spreadsheet formula injection. */
/** 12 345 or 6 727.50 (no currency sign): one format for emails, alerts and messages. */
function zar_(n) {
  const v = Math.round((Number(n) || 0) * 100) / 100, parts = Math.abs(v).toFixed(2).split('.');
  return (v < 0 ? '-' : '') + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (parts[1] !== '00' ? '.' + parts[1] : '');
}

function safe_(v, max) {
  let s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max || 200);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

/* ======================= Ops.gs ======================= */
/**
 * M-Tech Operations Centre: business modules.
 * One generic record engine (list / get / save / delete with validation and permissions) for every table,
 * plus the workflows: website enquiry → lead, lead → client + project, quote → invoice, payments and
 * verification, monthly subscription billing, system status checks, dashboard, reports and search.
 */

/* =====================================================================
 * Lists of values
 * ===================================================================== */

const LEAD_STAGES = ['New', 'Contacted', 'Discovery call', 'Proposal sent', 'Won', 'Lost'];
const LEAD_OPEN = ['New', 'Contacted', 'Discovery call', 'Proposal sent'];
const LEAD_SOURCES = ['Website', 'WhatsApp', 'Referral', 'Phone call', 'Email', 'Social media', 'Walk-in', 'Other'];
const SERVICES = ['Website Development', 'Software & Business Systems', 'Data & Business Intelligence', 'Automation & AI', 'Business Strategy & Blueprints', 'Support & care', 'Other'];
const CLIENT_STATUSES = ['Prospect', 'Active', 'Past'];
const PROJECT_STAGES = ['Discovery', 'Design', 'Build', 'Testing', 'Launch', 'Support', 'Completed', 'On hold', 'Cancelled'];
const PROJECT_OPEN = ['Discovery', 'Design', 'Build', 'Testing', 'Launch', 'Support'];
const PROJECT_HEALTH = ['On track', 'At risk', 'Blocked'];
const MODELS = ['Once-off', '24-month subscription', 'Care plan', 'Internal'];
const TASK_STATUSES = ['To do', 'In progress', 'Waiting', 'Done'];
const PRIORITIES = ['Low', 'Normal', 'High', 'Urgent'];
const SYSTEM_TYPES = ['Website', 'Business system', 'Website + business system', 'Web app', 'Dashboard', 'Automation'];
const SYSTEM_STATUSES = ['Planned', 'In progress', 'Live', 'Paused', 'Retired'];
const TICKET_STATUSES = ['Open', 'In progress', 'Waiting on client', 'Resolved'];
const REQ_STATUSES = ['New', 'Confirmed', 'In discussion', 'Revised', 'Accepted', 'Declined'];
const REQ_CHANNELS = ['Email', 'WhatsApp', 'Email and WhatsApp'];
const REQ_OPEN = ['New', 'Confirmed', 'In discussion', 'Revised'];
const QUOTE_STATUSES = ['Draft', 'Sent', 'Accepted', 'Declined', 'Expired'];
const INVOICE_KINDS = ['Deposit', 'Milestone', 'Final', 'Once-off', 'Onboarding', 'Subscription', 'Care plan', 'Add-on', 'Other'];
const INVOICE_SET_STATUSES = ['Draft', 'Sent', 'Cancelled'];
const PAY_METHODS = ['EFT', 'Debit order', 'Card', 'Cash', 'Other'];
const SUB_KINDS = ['Lease-to-own (24 months)', 'Care plan', 'Hosting'];
const SUB_STATUSES = ['Pending', 'Active', 'Suspended', 'Cancelled', 'Completed'];
const SUB_PLANS = { 'M-Tech Launch': [699, 1500], 'M-Tech Business': [1299, 2500], 'M-Tech Growth': [2299, 4500], 'M-Tech Enterprise': [3999, 0],
  'Basic Care': [349, 0], 'Professional Care': [699, 0], 'Business Care': [1199, 0], 'Advanced Systems Care': [1999, 0], 'Managed hosting': [249, 0], 'Custom': [0, 0] };

/* =====================================================================
 * Record engine
 * ===================================================================== */

/** f(type, options): text | long | email | phone | url | num | money | pct | date | enum | ref | lines | staff */
const ENTITIES = {
  clients: { tab: 'Clients', id: 'ClientID', prefix: 'C-', view: 'clients.view', edit: 'clients.edit', title: r => r.Name,
    fields: { Name: ['text', { req: 1, max: 120 }], Industry: ['text', { max: 80 }], ContactPerson: ['text', { max: 80 }], Email: ['email'], Phone: ['phone'],
      VatNumber: ['text', { max: 30 }], Address: ['long', { max: 300 }], Website: ['url'], Status: ['enum', { opts: CLIENT_STATUSES, def: 'Active' }],
      Owner: ['staff'], Notes: ['long', { max: 2000 }], Color: ['color'] } },
  leads: { tab: 'Leads', id: 'LeadID', prefix: 'L-', view: 'leads.view', edit: 'leads.edit', title: r => r.Name + (r.Company ? ' (' + r.Company + ')' : ''),
    fields: { Name: ['text', { req: 1, max: 80 }], Company: ['text', { max: 120 }], Email: ['email'], Phone: ['phone'], Service: ['enum', { opts: SERVICES, def: 'Other' }],
      Budget: ['text', { max: 60 }], Message: ['long', { max: 3000 }], Source: ['enum', { opts: LEAD_SOURCES, def: 'Other' }], Stage: ['enum', { opts: LEAD_STAGES, def: 'New' }],
      Owner: ['staff'], Value: ['money'], NextAction: ['text', { max: 160 }], NextDate: ['date'], ClientID: ['ref', { to: 'clients' }], ProjectID: ['ref', { to: 'projects' }],
      LostReason: ['text', { max: 200 }] } },
  projects: { tab: 'Projects', id: 'ProjectID', prefix: 'P-', view: 'projects.view', edit: 'projects.edit', title: r => r.Name,
    fields: { Name: ['text', { req: 1, max: 120 }], ClientID: ['ref', { to: 'clients' }], Service: ['enum', { opts: SERVICES, def: 'Website Development' }],
      Model: ['enum', { opts: MODELS, def: 'Once-off' }], Package: ['text', { max: 60 }], Stage: ['enum', { opts: PROJECT_STAGES, def: 'Discovery' }],
      Health: ['enum', { opts: PROJECT_HEALTH, def: 'On track' }], Progress: ['pct'], Owner: ['staff'], Start: ['date'], Due: ['date'], Value: ['money'],
      Summary: ['long', { max: 3000 }], Color: ['color'] } },
  tasks: { tab: 'Tasks', id: 'TaskID', prefix: 'T-', view: 'projects.view', edit: 'projects.edit', title: r => r.Title,
    fields: { ProjectID: ['ref', { to: 'projects' }], Title: ['text', { req: 1, max: 160 }], Owner: ['staff'], Due: ['date'], Priority: ['enum', { opts: PRIORITIES, def: 'Normal' }],
      Status: ['enum', { opts: TASK_STATUSES, def: 'To do' }], Notes: ['long', { max: 2000 }] } },
  systems: { tab: 'Systems', id: 'SystemID', prefix: 'SYS-', view: 'systems.view', edit: 'systems.edit', title: r => r.Name,
    fields: { Name: ['text', { req: 1, max: 120 }], ClientID: ['ref', { to: 'clients' }], ProjectID: ['ref', { to: 'projects' }], Type: ['enum', { opts: SYSTEM_TYPES, def: 'Website' }],
      Status: ['enum', { opts: SYSTEM_STATUSES, def: 'In progress' }], Version: ['text', { max: 30 }], LiveUrl: ['url'], AdminUrl: ['url'], RepoUrl: ['url'],
      Backend: ['text', { max: 120 }], Hosting: ['text', { max: 120 }], Domain: ['text', { max: 120 }], LastDeploy: ['date'], Notes: ['long', { max: 3000 }], Color: ['color'] } },
  systemDocs: { tab: 'SystemDocs', id: 'DocID', prefix: 'KB-', view: 'systems.view', edit: 'systems.edit', title: r => r.Title,
    fields: { Title: ['text', { req: 1, max: 160 }], SystemID: ['ref', { to: 'systems' }], Industry: ['text', { max: 80 }], Version: ['text', { max: 60 }], Summary: ['long', { max: 20000 }], Modules: ['long', { max: 20000 }], Roles: ['long', { max: 20000 }], Workflows: ['long', { max: 20000 }], DataModel: ['long', { max: 20000 }], TechStack: ['long', { max: 20000 }], Security: ['long', { max: 20000 }], Deployment: ['long', { max: 20000 }], Testing: ['long', { max: 20000 }], Handover: ['long', { max: 20000 }], Reuse: ['long', { max: 20000 }], Effort: ['long', { max: 20000 }], Lessons: ['long', { max: 20000 }] } },
  requests: { tab: 'Requests', id: 'RequestID', prefix: 'REQ-', view: 'leads.view', edit: 'leads.edit', title: r => r.Name + (r.Company ? ' (' + r.Company + ')' : ''),
    fields: { Name: ['text', { req: 1, max: 80 }], Company: ['text', { max: 120 }], Email: ['email'], Phone: ['phone'], Industry: ['text', { max: 80 }],
      Channel: ['enum', { opts: REQ_CHANNELS, def: 'Email' }], Package: ['text', { max: 60 }], Option: ['enum', { opts: ['Once-off', 'Subscription'] }],
      OnceOff: ['money'], Monthly: ['money'], Upfront: ['money'], Status: ['enum', { opts: REQ_STATUSES, def: 'New' }], Owner: ['staff'],
      NextAction: ['text', { max: 160 }], NextDate: ['date'], Message: ['long', { max: 3000 }], QuoteID: ['ref', { to: 'quotes' }], LeadID: ['ref', { to: 'leads' }], ClientID: ['ref', { to: 'clients' }] } },
  tickets: { tab: 'Tickets', id: 'TicketID', prefix: 'SUP-', view: 'support.view', edit: 'support.edit', title: r => r.Subject,
    fields: { ClientID: ['ref', { to: 'clients' }], SystemID: ['ref', { to: 'systems' }], Subject: ['text', { req: 1, max: 160 }], Detail: ['long', { max: 3000 }],
      Priority: ['enum', { opts: PRIORITIES, def: 'Normal' }], Status: ['enum', { opts: TICKET_STATUSES, def: 'Open' }], Owner: ['staff'], Minutes: ['num'] } },
  quotes: { tab: 'Quotes', id: 'QuoteID', prefix: 'Q-', view: 'quotes.view', edit: 'quotes.edit', title: r => r.Title,
    fields: { ClientID: ['ref', { to: 'clients', req: 1 }], LeadID: ['ref', { to: 'leads' }], ProjectID: ['ref', { to: 'projects' }], Title: ['text', { req: 1, max: 160 }],
      Lines: ['lines'], ValidUntil: ['date'], Notes: ['long', { max: 2000 }], Option: ['enum', { opts: ['Once-off', 'Subscription'] }], Monthly: ['money'], Spec: ['long', { max: 3000 }] } },
  invoices: { tab: 'Invoices', id: 'InvoiceID', prefix: 'INV-', view: 'invoices.view', edit: 'invoices.edit', title: r => r.InvoiceID,
    fields: { ClientID: ['ref', { to: 'clients', req: 1 }], ProjectID: ['ref', { to: 'projects' }], QuoteID: ['ref', { to: 'quotes' }], SubscriptionID: ['ref', { to: 'subscriptions' }],
      Kind: ['enum', { opts: INVOICE_KINDS, def: 'Once-off' }], Period: ['text', { max: 7 }], Lines: ['lines'], Issued: ['date'], Due: ['date'],
      Status: ['enum', { opts: INVOICE_SET_STATUSES, def: 'Draft' }], Notes: ['long', { max: 2000 }] } },
  payments: { tab: 'Payments', id: 'PaymentID', prefix: 'PAY-', view: 'invoices.view', edit: 'pay.record', title: r => r.PaymentID,
    fields: { InvoiceID: ['ref', { to: 'invoices', req: 1 }], Amount: ['money', { req: 1 }], Date: ['date', { req: 1 }], Method: ['enum', { opts: PAY_METHODS, def: 'EFT' }],
      Reference: ['text', { max: 80 }], Notes: ['long', { max: 1000 }] } },
  subscriptions: { tab: 'Subscriptions', id: 'SubscriptionID', prefix: 'S-', view: 'subs.view', edit: 'subs.edit', title: r => r.Plan,
    fields: { ClientID: ['ref', { to: 'clients', req: 1 }], ProjectID: ['ref', { to: 'projects' }], SystemID: ['ref', { to: 'systems' }], Plan: ['enum', { opts: Object.keys(SUB_PLANS), def: 'M-Tech Launch' }],
      Kind: ['enum', { opts: SUB_KINDS, def: 'Lease-to-own (24 months)' }], Monthly: ['money', { req: 1 }], Onboarding: ['money'], Start: ['date', { req: 1 }],
      TermMonths: ['num'], BillingDay: ['num'], Status: ['enum', { opts: SUB_STATUSES, def: 'Pending' }], Notes: ['long', { max: 2000 }] } },
};

function entity_(name) {
  const e = ENTITIES[String(name || '')];
  if (!e) throw userError_('Unknown record type.');
  return e;
}

/** Next readable ID per prefix (L-1001, INV-1001 …), kept in the Counters tab. */
function nextId_(prefix) {
  return withLock_(() => {
    const sh = sheet_('Counters');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === prefix);
    let n = 1001;
    if (idx > 0) { n = Number(rows[idx][1]) || 1001; sh.getRange(idx + 1, 2).setValue(n + 1); }
    else sh.appendRow([prefix, n + 1]);
    return prefix + n;
  });
}

function findRow_(e, id) { return readTable_(e.tab).find(r => r[e.id] === id) || null; }
function mustFind_(e, id) { const r = findRow_(e, String(id || '')); if (!r) throw userError_('That record no longer exists.', 'notfound'); return r; }

/** Validates and cleans one field value from the browser. */
function cleanField_(name, def, v) {
  const [type, o] = def; const opt = o || {};
  if (v === undefined || v === null) v = '';
  if (typeof v === 'string') v = v.trim();
  if (v === '' && opt.req) throw userError_(fieldLabel_(name) + ' is required.');
  if (v === '') return opt.def !== undefined && type === 'enum' ? opt.def : '';
  switch (type) {
    case 'text': case 'long': return safe_(v, opt.max || 200);
    case 'email': return cleanEmail_(v);
    case 'phone': { const s = String(v).replace(/[^\d+ ()-]/g, '').slice(0, 25); return s ? "'" + s : ''; }
    case 'url': { const s = String(v).slice(0, 300); if (!/^https?:\/\/[^\s]+$/i.test(s)) throw userError_(fieldLabel_(name) + ' must be a web address starting with https://'); return s; }
    case 'num': case 'money': { const n = Number(String(v).replace(/[\s,R]/g, '')); if (!isFinite(n) || n < 0) throw userError_(fieldLabel_(name) + ' must be a number.'); return type === 'money' ? Math.round(n * 100) / 100 : n; }
    case 'pct': { const n = Math.round(Number(v)); if (!isFinite(n) || n < 0 || n > 100) throw userError_('Progress is a percentage from 0 to 100.'); return n; }
    case 'date': { const s = String(v).slice(0, 10); if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || isNaN(new Date(s).getTime())) throw userError_(fieldLabel_(name) + ' must be a date.'); return s; }
    case 'enum': if (opt.opts.indexOf(v) === -1) throw userError_(fieldLabel_(name) + ': choose one of the options.'); return v;
    case 'staff': { const email = String(v).toLowerCase(); const u = findUser_(email); if (!u || !isStaff_(u)) throw userError_('Choose a team member as owner.'); return email; }
    case 'ref': { const t = entity_(opt.to); if (!findRow_(t, String(v))) throw userError_(fieldLabel_(name) + ' was not found.'); return String(v); }
    case 'lines': return JSON.stringify(cleanLines_(v));
    case 'color': { const s = String(v).toLowerCase(); if (!/^#[0-9a-f]{6}$/.test(s)) throw userError_('Choose a colour from the list.'); return s; }
  }
  return safe_(v);
}
function fieldLabel_(n) { return String(n).replace(/ID$/, '').replace(/([a-z])([A-Z])/g, '$1 $2'); }
function cleanLines_(v) {
  let arr = v;
  if (typeof v === 'string') { try { arr = JSON.parse(v || '[]'); } catch (e) { arr = []; } }
  if (!Array.isArray(arr)) arr = [];
  return arr.slice(0, 40).map(l => ({ d: safe_(l.d || l.description || '', 300).replace(/^'/, ''), q: Math.max(0, Number(l.q || l.qty || 0)) || 0, p: Math.round(Math.max(0, Number(l.p || l.price || 0)) * 100) / 100 }))
    .filter(l => l.d && l.q > 0);
}
function linesTotal_(lines) { return Math.round(lines.reduce((s, l) => s + l.q * l.p, 0) * 100) / 100; }
function parseLines_(s) { try { const a = JSON.parse(s || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }

/** Plain object for the browser: dates as yyyy-mm-dd, phone without the text marker, Lines parsed, plus derived fields. */
function view_(name, r) {
  const e = entity_(name), o = {};
  TABS[e.tab].forEach(h => {
    let v = r[h];
    if (v instanceof Date) v = h === 'Created' || h === 'Updated' || h === 'LastChecked' ? iso_(v) : ymd_(v);
    if (typeof v === 'string' && v[0] === "'") v = v.slice(1);
    o[h] = v;
  });
  o.id = r[e.id];
  if ('AcceptToken' in o) { o.OnlineLink = !!o.AcceptToken; delete o.AcceptToken; }
  if ('PortalToken' in o) { o.PortalOn = !!o.PortalToken && !!o.PortalUntil && new Date(o.PortalUntil) >= startOfToday_(); delete o.PortalToken; }
  if (o.AcceptedAt) o.AcceptedAt = iso_(r.AcceptedAt);
  if ('Lines' in o) o.Lines = parseLines_(r.Lines);
  if ((name === 'quotes' || name === 'requests') && o.Spec) { try { o.SpecObj = JSON.parse(String(o.Spec)); } catch (e) { o.SpecObj = null; } }
  if (name === 'invoices') Object.assign(o, invoiceMoney_(r));
  if (name === 'subscriptions') Object.assign(o, subProgress_(r));
  if (name === 'tasks') o.Overdue = o.Status !== 'Done' && !!o.Due && day_(o.Due) < startOfToday_();
  return o;
}
function startOfToday_() { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }

function canEditRecord_(user, name, row) {
  const e = entity_(name);
  if (can_(user, e.edit)) return true;
  if (name === 'tasks' && can_(user, 'tasks.edit.own')) return !row || String(row.Owner || '').toLowerCase() === user.Email || String(row.CreatedBy || '') === user.Email;
  return false;
}

/** List: everything the person may see in one table (newest first). */
function listRecords_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requirePerm_(b.token, e.view);
  let rows = readTable_(e.tab).slice().reverse();
  if (b.filter && typeof b.filter === 'object') Object.keys(b.filter).forEach(k => { if (TABS[e.tab].indexOf(k) !== -1 && b.filter[k] !== '') rows = rows.filter(r => String(r[k]) === String(b.filter[k])); });
  return { rows: rows.map(r => view_(name, r)), canEdit: can_(user, e.edit) || (name === 'tasks' && can_(user, 'tasks.edit.own')), names: namesMap_(), colors: colorsMap_() };
}

/** One record with what is linked to it. */
function getRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requirePerm_(b.token, e.view);
  const r = mustFind_(e, b.id);
  const out = { record: view_(name, r), canEdit: canEditRecord_(user, name, r), names: namesMap_(), colors: colorsMap_(), related: {} };
  const rel = (ent, key, val) => { const t = entity_(ent); if (!can_(user, t.view)) return; out.related[ent] = readTable_(t.tab).filter(x => String(x[key]) === String(val)).reverse().map(x => view_(ent, x)); };
  if (name === 'clients') { ['requests', 'leads', 'projects', 'systems', 'tickets', 'quotes', 'invoices', 'subscriptions'].forEach(t => rel(t, 'ClientID', r.ClientID)); rel('payments', 'ClientID', r.ClientID); }
  if (name === 'projects') { rel('tasks', 'ProjectID', r.ProjectID); rel('systems', 'ProjectID', r.ProjectID); rel('quotes', 'ProjectID', r.ProjectID); rel('invoices', 'ProjectID', r.ProjectID); rel('subscriptions', 'ProjectID', r.ProjectID); }
  if (name === 'systems') { rel('tickets', 'SystemID', r.SystemID); rel('subscriptions', 'SystemID', r.SystemID); rel('systemDocs', 'SystemID', r.SystemID); }
  if (name === 'invoices') rel('payments', 'InvoiceID', r.InvoiceID);
  if (name === 'subscriptions') rel('invoices', 'SubscriptionID', r.SubscriptionID);
  if (name === 'leads') { rel('requests', 'LeadID', r.LeadID); rel('quotes', 'LeadID', r.LeadID); }
  if (name === 'requests' && r.LeadID) rel('quotes', 'LeadID', r.LeadID);
  if (name === 'quotes') rel('invoices', 'QuoteID', r.QuoteID);
  out.activity = readTable_('Activity').filter(a => a.Target === r[e.id]).slice(-30).reverse().map(a => ({ time: iso_(a.Time), actor: namesMap_()[a.Actor] || a.Actor, action: a.Action, details: a.Details }));
  return out;
}

/** Create or update. Only fields defined for the table are written; system fields are set here. */
function saveRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireUser_(b.token);
  const d = b.data || {};
  const id = String(d.id || d[e.id] || '');
  const existing = id ? mustFind_(e, id) : null;
  if (!canEditRecord_(user, name, existing)) throw userError_('You do not have access to change this.', 'forbidden');
  const clean = {};
  Object.keys(e.fields).forEach(f => { if (f in d || !existing) clean[f] = cleanField_(f, e.fields[f], d[f]); });
  if (name === 'tasks' && !can_(user, e.edit) && clean.Owner && clean.Owner !== user.Email && existing && String(existing.Owner).toLowerCase() !== clean.Owner) {
    throw userError_('You can only assign tasks to yourself.', 'forbidden');
  }
  beforeSave_(name, clean, existing, user);
  const now = new Date();
  let recId = id;
  withLock_(() => {
    const sh = sheet_(e.tab);
    const head = TABS[e.tab];
    if (!existing) {
      recId = nextId_(e.prefix);
      const row = head.map(h => (h === e.id ? recId : h === 'Created' ? now : h === 'Updated' ? now : h === 'CreatedBy' ? user.Email : h === 'Demo' ? (d.Demo ? 'yes' : '') : (h in clean ? clean[h] : '')));
      sh.appendRow(row);
    } else {
      const rows = sh.getDataRange().getValues();
      const idx = rows.findIndex((r, i) => i > 0 && r[0] === id);
      if (idx < 1) throw userError_('That record no longer exists.', 'notfound');
      const row = rows[idx];
      head.forEach((h, c) => { if (h in clean) row[c] = clean[h]; if (h === 'Updated') row[c] = now; });
      sh.getRange(idx + 1, 1, 1, row.length).setValues([row]);
    }
  });
  const changed = existing ? Object.keys(clean).filter(k => String(clean[k]) !== String(existing[k] instanceof Date ? ymd_(existing[k]) : existing[k])) : [];
  log_(user.Email, existing ? name + '_updated' : name + '_created', recId, existing ? changed.map(k => k + ': ' + String(clean[k]).replace(/^'/, '').slice(0, 60)).join('; ') : e.title(Object.assign({}, clean, { [e.id]: recId })));
  afterSave_(name, recId, clean, existing, user);
  if (name === 'projects' && (!existing || 'Name' in clean)) ensureProjectFolder_(recId);
  return { id: recId, record: view_(name, findRow_(e, recId)) };
}

/** Per-table rules applied before writing. */
function beforeSave_(name, c, existing, user) {
  if (name === 'quotes' || name === 'invoices') {
    if ('Lines' in c) {
      const lines = parseLines_(c.Lines);
      const rate = vatRate_();
      c.Subtotal = linesTotal_(lines); c.VatRate = rate; c.Vat = Math.round(c.Subtotal * rate) / 100; c.Total = Math.round((c.Subtotal + c.Vat) * 100) / 100;
    }
  }
  if (name === 'quotes') {
    if (existing && existing.Status !== 'Draft' && ('Lines' in c)) {
      const before = parseLines_(existing.Lines);
      if (JSON.stringify(before) !== c.Lines) throw userError_('This quotation has been sent. Make a new quotation instead of changing its lines.');
    }
    if (!existing) { c.Status = 'Draft'; if (!c.ValidUntil) c.ValidUntil = ymd_(new Date(Date.now() + (Number(setting_('quote_valid_days')) || 30) * 86400000)); }
  }
  if (name === 'invoices') {
    if (existing && existing.Status !== 'Draft' && ('Lines' in c) && JSON.stringify(parseLines_(existing.Lines)) !== c.Lines && payments_(existing.InvoiceID).length) {
      throw userError_('Payments are recorded on this invoice. Cancel it and make a new one instead of changing its lines.');
    }
    if (!c.Issued && !existing) c.Issued = ymd_(new Date());
    if (!c.Due && !existing) c.Due = ymd_(new Date(day_(c.Issued) + (Number(setting_('invoice_terms_days')) || 7) * 86400000));
  }
  if (name === 'payments') {
    const inv = mustFind_(entity_('invoices'), c.InvoiceID || (existing && existing.InvoiceID));
    if (existing && existing.Status === 'Verified') throw userError_('Verified payments cannot be changed.');
    c.ClientID = inv.ClientID;
    if (!existing) c.Status = 'Recorded';
    c.RecordedBy = existing ? existing.RecordedBy : user.Email;
  }
  if (name === 'subscriptions') {
    if (!c.TermMonths && c.TermMonths !== 0 && !existing) c.TermMonths = c.Kind === 'Lease-to-own (24 months)' ? 24 : 0;
    if (c.Kind === 'Lease-to-own (24 months)' && 'TermMonths' in c && !c.TermMonths) c.TermMonths = 24;
    if ('BillingDay' in c && c.BillingDay !== '' && (c.BillingDay < 1 || c.BillingDay > 28)) throw userError_('Billing day must be between 1 and 28.');
    if (!existing && !c.BillingDay) c.BillingDay = 1;
  }
  if (name === 'tasks') {
    if ('Status' in c) c.Completed = c.Status === 'Done' ? (existing && existing.Completed ? existing.Completed : new Date()) : '';
    if (!existing && !c.Owner) c.Owner = user.Email;
  }
  if (name === 'tickets' && 'Status' in c) c.Resolved = c.Status === 'Resolved' ? (existing && existing.Resolved ? existing.Resolved : new Date()) : '';
  if (name === 'leads' && 'Stage' in c && c.Stage === 'Lost' && !c.LostReason && !(existing && existing.LostReason)) throw userError_('Add a short reason why the lead was lost.');
  if (name === 'projects' && 'Stage' in c && c.Stage === 'Completed') c.Progress = 100;
}

function afterSave_(name, id, c, existing, user) {
  if (name === 'projects' && !existing && c.ClientID) setClientActive_(c.ClientID);
}
function setClientActive_(clientId) {
  const e = entity_('clients');
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === clientId);
    const col = TABS.Clients.indexOf('Status');
    if (idx > 0 && rows[idx][col] === 'Prospect') sh.getRange(idx + 1, col + 1).setValue('Active');
  });
}

function deleteRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireUser_(b.token);
  const r = mustFind_(e, b.id);
  const ownDraftTask = name === 'tasks' && canEditRecord_(user, name, r) && String(r.CreatedBy) === user.Email;
  if (!can_(user, 'data.erase') && !ownDraftTask) throw userError_('You do not have access to delete records.', 'forbidden');
  if (name === 'invoices' && payments_(r.InvoiceID).length) throw userError_('This invoice has payments. Cancel it instead of deleting it.');
  if (name === 'payments' && r.Status === 'Verified' && !can_(user, 'data.erase')) throw userError_('Verified payments cannot be deleted.');
  withLock_(() => deleteRowsWhere_(sheet_(e.tab), row => row[0] === r[e.id]));
  log_(user.Email, name + '_deleted', r[e.id], e.title(r));
  return { deleted: true };
}

/** ID → display name for every table the UI links to (clients, projects, systems, leads, quotes, staff). */
let NAMES_ = null;
/** Colour per client, project, system and invoice. A project without its own colour uses its client's;
 *  a system uses its own, then its project's, then its client's. Every linked record shows the same colour. */
let COLORS_ = null;
function colorsMap_() {
  if (COLORS_ && COLORS_.ver === TABLE_CACHE_) return COLORS_.m;
  const m = {};
  readTable_('Clients').forEach(r => { if (r.Color) m[r.ClientID] = r.Color; });
  readTable_('Projects').forEach(r => { const c = r.Color || m[r.ClientID]; if (c) m[r.ProjectID] = c; });
  readTable_('Systems').forEach(r => { const c = r.Color || m[r.ProjectID] || m[r.ClientID]; if (c) m[r.SystemID] = c; });
  readTable_('Invoices').forEach(r => { const c = m[r.ProjectID] || m[r.ClientID]; if (c) m[r.InvoiceID] = c; });
  COLORS_ = { m, ver: TABLE_CACHE_ };
  return m;
}

function namesMap_() {
  if (NAMES_ && NAMES_.ver === TABLE_CACHE_) return NAMES_.m;
  const m = {};
  readTable_('Clients').forEach(r => { m[r.ClientID] = r.Name; });
  readTable_('Projects').forEach(r => { m[r.ProjectID] = r.Name; });
  readTable_('Systems').forEach(r => { m[r.SystemID] = r.Name; });
  readTable_('Leads').forEach(r => { m[r.LeadID] = r.Name; });
  readTable_('Quotes').forEach(r => { m[r.QuoteID] = r.QuoteID + ' ' + r.Title; });
  readTable_('Subscriptions').forEach(r => { m[r.SubscriptionID] = r.Plan; });
  readTable_('Invoices').forEach(r => { m[r.InvoiceID] = r.InvoiceID; });
  readTable_('Users').forEach(u => { if (isStaff_(u)) m[u.Email] = u.Name || u.Email; });
  NAMES_ = { m, ver: TABLE_CACHE_ };
  return m;
}

/* =====================================================================
 * Money
 * ===================================================================== */

function vatRate_() { return String(setting_('vat_registered')).toLowerCase() === 'yes' ? (Number(setting_('vat_rate')) || 15) : 0; }
function payments_(invoiceId) { return readTable_('Payments').filter(p => p.InvoiceID === invoiceId); }

/** Paid, balance and the status shown (Draft/Cancelled as set; otherwise Paid / Part paid / Overdue / Sent). */
function invoiceMoney_(inv) {
  const pays = payments_(inv.InvoiceID);
  const paid = Math.round(pays.reduce((s, p) => s + num_(p.Amount), 0) * 100) / 100;
  const verified = Math.round(pays.filter(p => p.Status === 'Verified').reduce((s, p) => s + num_(p.Amount), 0) * 100) / 100;
  const total = num_(inv.Total);
  const balance = Math.max(0, Math.round((total - paid) * 100) / 100);
  let shown = inv.Status || 'Draft';
  if (shown !== 'Draft' && shown !== 'Cancelled') {
    if (total > 0 && paid >= total) shown = 'Paid';
    else if (paid > 0) shown = day_(inv.Due) && day_(inv.Due) < startOfToday_() ? 'Overdue' : 'Part paid';
    else if (day_(inv.Due) && day_(inv.Due) < startOfToday_()) shown = 'Overdue';
    else shown = 'Sent';
  }
  return { Paid: paid, Verified: verified, Balance: shown === 'Cancelled' || shown === 'Draft' ? 0 : balance, Shown: shown, Unverified: Math.round((paid - verified) * 100) / 100 };
}

function verifyPayment_(b) {
  const user = requirePerm_(b.token, 'pay.verify');
  const e = entity_('payments');
  const p = mustFind_(e, b.id);
  if (p.Status === 'Verified') return { verified: true };
  if (String(p.RecordedBy) === user.Email && readTable_('Users').filter(u => u.Status !== 'disabled' && can_(u, 'pay.verify')).length > 1) {
    throw userError_('Someone else must verify a payment you recorded.');
  }
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === p.PaymentID);
    const H = TABS.Payments;
    sh.getRange(idx + 1, H.indexOf('Status') + 1).setValue('Verified');
    sh.getRange(idx + 1, H.indexOf('VerifiedBy') + 1).setValue(user.Email);
    sh.getRange(idx + 1, H.indexOf('VerifiedAt') + 1).setValue(new Date());
  });
  log_(user.Email, 'payment_verified', p.PaymentID, zar_(p.Amount) + ' on ' + p.InvoiceID);
  return { verified: true };
}

/** Quote → invoice. Deposit invoices use the deposit % (default 50%); 'full' uses the whole quote. */
function quoteToInvoice_(b) {
  const user = requirePerm_(b.token, 'invoices.edit');
  const q = mustFind_(entity_('quotes'), b.id);
  if (q.Status !== 'Accepted') throw userError_('Mark the quotation accepted first.');
  const lines = parseLines_(q.Lines);
  const kind = ['Deposit', 'Milestone', 'Final', 'Once-off'].indexOf(b.kind) !== -1 ? b.kind : 'Deposit';
  let invLines = lines;
  if (kind !== 'Once-off') {
    const pct = Math.min(100, Math.max(1, Number(b.percent) || (kind === 'Deposit' ? 50 : kind === 'Milestone' ? 30 : 20)));
    invLines = [{ d: kind + ' (' + pct + '%) for ' + q.QuoteID + ': ' + String(q.Title).replace(/^'/, ''), q: 1, p: Math.round(linesTotal_(lines) * pct) / 100 }];
  }
  return saveRecord_({ token: b.token, entity: 'invoices', data: { ClientID: q.ClientID, ProjectID: q.ProjectID, QuoteID: q.QuoteID, Kind: kind, Lines: invLines, Status: 'Draft', Demo: q.Demo } });
}

function setQuoteStatus_(b) {
  const user = requirePerm_(b.token, 'quotes.approve');
  const e = entity_('quotes');
  const q = mustFind_(e, b.id);
  const status = String(b.status);
  if (QUOTE_STATUSES.indexOf(status) === -1) throw userError_('Invalid status.');
  if (status === 'Sent' && !parseLines_(q.Lines).length) throw userError_('Add at least one line before sending.');
  writeCell_(e, q.QuoteID, 'Status', status);
  log_(user.Email, 'quote_' + status.toLowerCase(), q.QuoteID, q.Title);
  if (status === 'Accepted' && q.LeadID) { const l = findRow_(entity_('leads'), q.LeadID); if (l && LEAD_OPEN.indexOf(l.Stage) !== -1) writeCell_(entity_('leads'), l.LeadID, 'Stage', 'Won'); }
  if (status === 'Sent' && q.LeadID) { const l = findRow_(entity_('leads'), q.LeadID); if (l && ['New', 'Contacted', 'Discovery call'].indexOf(l.Stage) !== -1) writeCell_(entity_('leads'), l.LeadID, 'Stage', 'Proposal sent'); }
  return { status };
}

function writeCell_(e, id, col, value) {
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === id);
    if (idx < 1) throw userError_('That record no longer exists.', 'notfound');
    sh.getRange(idx + 1, TABS[e.tab].indexOf(col) + 1).setValue(value);
    const u = TABS[e.tab].indexOf('Updated'); if (u !== -1) sh.getRange(idx + 1, u + 1).setValue(new Date());
  });
}

/* =====================================================================
 * Leads
 * ===================================================================== */

/** Public: the website contact form. Creates a lead and emails the team. */
function submitEnquiry_(b) {
  if (b.website || b.company_site) return { received: true }; // honeypot: pretend success
  publicRateLimit_();
  const name = safe_(b.name, 80), email = cleanEmail_(b.email);
  if (name.length < 2) throw userError_('Please enter your name.');
  const message = safe_(b.message, 3000);
  if (message.length < 5) throw userError_('Please tell us a little about what you need.');
  const service = SERVICES.indexOf(b.service) !== -1 ? b.service : 'Other';
  const interest = service === 'Other' && b.service ? 'Interested in: ' + safe_(b.service, 80).replace(/^'/, '') + '\n\n' : '';
  const id = nextId_('L-');
  withLock_(() => {
    const row = TABS.Leads.map(h => ({ LeadID: id, Created: new Date(), Name: name, Company: safe_(b.company, 120), Email: email, Phone: b.phone ? "'" + String(b.phone).replace(/[^\d+ ()-]/g, '').slice(0, 25) : '',
      Service: service, Budget: safe_(b.budget, 60), Message: interest + message, Source: 'Website', Stage: 'New', Updated: new Date() }[h] || ''));
    sheet_('Leads').appendRow(row);
  });
  log_('website', 'leads_created', id, name + ' via website form');
  const to = readTable_('Users').filter(u => u.Status !== 'disabled' && isStaff_(u) && can_(u, 'leads.view')).map(u => u.Email).filter(e => !/\.test$/.test(e));
  if (to.length) sendMail_(to.join(','), 'New enquiry: ' + name + (b.company ? ' (' + safe_(b.company, 120) + ')' : ''),
    `<p><b>${esc_(name)}</b> sent an enquiry from the website.</p><p>Service: ${esc_(service)}<br>Email: ${esc_(email)}${b.phone ? '<br>Phone: ' + esc_(b.phone) : ''}</p><p>${esc_(message).replace(/\n/g, '<br>')}</p>${siteLink_('/portal/#/leads/' + id, 'Open the lead')}`, { replyTo: email });
  return { received: true, id };
}

/** Won lead → client (new or existing) + project, both linked back to the lead. */
function convertLead_(b) {
  const user = requirePerm_(b.token, 'leads.edit');
  if (!can_(user, 'projects.edit') || !can_(user, 'clients.edit')) throw userError_('Converting needs access to add clients and projects.', 'forbidden');
  const L = entity_('leads');
  const lead = mustFind_(L, b.id);
  if (lead.ProjectID) throw userError_('This lead already has a project.');
  let clientId = lead.ClientID || String(b.clientId || '');
  const demo = lead.Demo ? 'yes' : '';
  if (!clientId) {
    clientId = saveRecord_({ token: b.token, entity: 'clients', data: { Name: String(lead.Company || lead.Name).replace(/^'/, ''), ContactPerson: lead.Name, Email: lead.Email, Phone: String(lead.Phone).replace(/^'/, ''), Status: 'Active', Owner: lead.Owner || user.Email, Demo: demo } }).id;
  }
  const proj = saveRecord_({ token: b.token, entity: 'projects', data: { Name: safe_(b.projectName || (lead.Service + ' for ' + String(lead.Company || lead.Name).replace(/^'/, '')), 120), ClientID: clientId, Service: lead.Service || 'Other',
    Stage: 'Discovery', Owner: lead.Owner || user.Email, Start: ymd_(new Date()), Value: num_(lead.Value) || '', Summary: String(lead.Message || '').replace(/^'/, ''), Demo: demo } });
  withLock_(() => {
    const sh = sheet_(L.tab); const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === lead.LeadID);
    const H = TABS.Leads;
    sh.getRange(idx + 1, H.indexOf('ClientID') + 1).setValue(clientId);
    sh.getRange(idx + 1, H.indexOf('ProjectID') + 1).setValue(proj.id);
    sh.getRange(idx + 1, H.indexOf('Stage') + 1).setValue('Won');
  });
  log_(user.Email, 'lead_converted', lead.LeadID, clientId + ' / ' + proj.id);
  return { clientId, projectId: proj.id };
}

/* =====================================================================
 * Subscriptions
 * ===================================================================== */

function monthsBetween_(a, b) { const x = new Date(a), y = new Date(b); return (y.getFullYear() - x.getFullYear()) * 12 + (y.getMonth() - x.getMonth()); }
function period_(d) { const t = new Date(d); return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2); }

function subProgress_(s) {
  const invs = readTable_('Invoices').filter(i => i.SubscriptionID === s.SubscriptionID && i.Kind !== 'Onboarding' && i.Status !== 'Cancelled');
  const billed = invs.length;
  const paid = invs.filter(i => invoiceMoney_(i).Shown === 'Paid').length;
  const term = num_(s.TermMonths);
  const start = day_(s.Start);
  let next = '';
  if (s.Status === 'Active' && (!term || billed < term)) {
    const base = start ? new Date(start) : new Date();
    const n = new Date(base.getFullYear(), base.getMonth() + billed, Math.min(28, num_(s.BillingDay) || 1));
    next = ymd_(n);
  }
  const ends = term && start ? ymd_(new Date(new Date(start).getFullYear(), new Date(start).getMonth() + term, new Date(start).getDate())) : '';
  return { MonthsBilled: billed, MonthsPaid: paid, MonthsLeft: term ? Math.max(0, term - paid) : '', NextBilling: next, TermEnds: ends,
    OwnershipDue: s.Kind === 'Lease-to-own (24 months)' && term && paid >= term };
}

/** Creates the month's invoices for every active subscription that started on or before that month (once per month). */
function billSubscriptions_(b) {
  const user = requirePerm_(b.token, 'subs.edit');
  if (!can_(user, 'invoices.edit')) throw userError_('Billing needs access to create invoices.', 'forbidden');
  const period = /^\d{4}-\d{2}$/.test(String(b.period || '')) ? String(b.period) : period_(new Date());
  const created = [], skipped = [];
  readTable_('Subscriptions').filter(s => s.Status === 'Active').forEach(s => {
    if (!s.Start || period_(s.Start) > period) { skipped.push(s.SubscriptionID + ': starts later'); return; }
    const invs = readTable_('Invoices').filter(i => i.SubscriptionID === s.SubscriptionID && i.Status !== 'Cancelled');
    if (invs.some(i => i.Period === period && i.Kind !== 'Onboarding')) { skipped.push(s.SubscriptionID + ': already billed'); return; }
    const term = num_(s.TermMonths);
    if (term && invs.filter(i => i.Kind !== 'Onboarding').length >= term) { skipped.push(s.SubscriptionID + ': term complete'); return; }
    const n = invs.filter(i => i.Kind !== 'Onboarding').length + 1;
    const [y, m] = period.split('-').map(Number);
    const issued = ymd_(new Date(y, m - 1, Math.min(28, num_(s.BillingDay) || 1)));
    const label = String(s.Plan) + ' – ' + period + (term ? ' (month ' + n + ' of ' + term + ')' : '');
    const r = saveRecord_({ token: b.token, entity: 'invoices', data: { ClientID: s.ClientID, ProjectID: s.ProjectID, SubscriptionID: s.SubscriptionID,
      Kind: s.Kind === 'Care plan' ? 'Care plan' : 'Subscription', Period: period, Lines: [{ d: label, q: 1, p: num_(s.Monthly) }], Issued: issued,
      Due: issued, Status: 'Sent', Demo: s.Demo } });
    created.push(r.id);
  });
  log_(user.Email, 'subscriptions_billed', period, created.length + ' invoice(s)');
  return { period, created, skipped };
}

function onboardingInvoice_(b) {
  const user = requirePerm_(b.token, 'invoices.edit');
  const s = mustFind_(entity_('subscriptions'), b.id);
  if (!num_(s.Onboarding)) throw userError_('This subscription has no onboarding fee.');
  if (readTable_('Invoices').some(i => i.SubscriptionID === s.SubscriptionID && i.Kind === 'Onboarding' && i.Status !== 'Cancelled')) throw userError_('The onboarding invoice already exists.');
  return saveRecord_({ token: b.token, entity: 'invoices', data: { ClientID: s.ClientID, ProjectID: s.ProjectID, SubscriptionID: s.SubscriptionID, Kind: 'Onboarding',
    Lines: [{ d: 'Onboarding fee: ' + s.Plan, q: 1, p: num_(s.Onboarding) }], Status: 'Draft', Demo: s.Demo } });
}

/* =====================================================================
 * Systems: status checks against the live address
 * ===================================================================== */

function checkSystems_(b) {
  const user = requirePerm_(b.token, 'systems.view');
  const e = entity_('systems');
  const list = readTable_(e.tab).filter(s => s.LiveUrl && (!b.id || s.SystemID === b.id) && s.Status !== 'Retired');
  const results = checkUrls_(list.map(s => s.LiveUrl));
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues(); const H = TABS.Systems;
    list.forEach((s, k) => {
      const idx = rows.findIndex((r, i) => i > 0 && r[0] === s.SystemID);
      if (idx < 1) return;
      sh.getRange(idx + 1, H.indexOf('Health') + 1).setValue(results[k].up ? 'Up' : 'Down');
      sh.getRange(idx + 1, H.indexOf('HealthCode') + 1).setValue(results[k].code);
      sh.getRange(idx + 1, H.indexOf('LastChecked') + 1).setValue(new Date());
    });
  });
  if (user) log_(user.Email, 'systems_checked', b.id || 'all', results.filter(r => r.up).length + ' up, ' + results.filter(r => !r.up).length + ' down');
  return { checked: list.map((s, k) => ({ id: s.SystemID, name: s.Name, up: results[k].up, code: results[k].code })) };
}
function checkUrls_(urls) {
  if (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_) return urls.map(() => ({ up: true, code: 'demo' }));
  if (!urls.length) return [];
  try {
    const res = UrlFetchApp.fetchAll(urls.map(u => ({ url: u, muteHttpExceptions: true, followRedirects: true, validateHttpsCertificates: true })));
    return res.map(r => { const c = r.getResponseCode(); return { up: c >= 200 && c < 400, code: c }; });
  } catch (e) {
    return urls.map(u => { try { const c = UrlFetchApp.fetch(u, { muteHttpExceptions: true }).getResponseCode(); return { up: c >= 200 && c < 400, code: c }; } catch (x) { return { up: false, code: 'error' }; } });
  }
}
/** Time-driven trigger (installed from the sheet menu): daily check, emails the owner if something is down. */
function dailySystemCheck() {
  const e = entity_('systems');
  const list = readTable_(e.tab).filter(s => s.LiveUrl && s.Status === 'Live');
  const res = checkUrls_(list.map(s => s.LiveUrl));
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues(); const H = TABS.Systems;
    list.forEach((s, k) => { const idx = rows.findIndex((r, i) => i > 0 && r[0] === s.SystemID); if (idx < 1) return;
      sh.getRange(idx + 1, H.indexOf('Health') + 1).setValue(res[k].up ? 'Up' : 'Down'); sh.getRange(idx + 1, H.indexOf('HealthCode') + 1).setValue(res[k].code); sh.getRange(idx + 1, H.indexOf('LastChecked') + 1).setValue(new Date()); });
  });
  const down = list.filter((s, k) => !res[k].up);
  if (down.length && prop_('OWNER_EMAIL')) sendMail_(prop_('OWNER_EMAIL'), 'System check: ' + down.length + ' system(s) not responding', '<p>' + down.map(s => esc_(s.Name) + ' (' + esc_(s.LiveUrl) + ')').join('<br>') + '</p>' + siteLink_('/portal/#/systems', 'Open Systems'));
}

/* =====================================================================
 * Settings
 * ===================================================================== */

const SETTING_KEYS = { company_name: 'Company name on documents', company_reg: 'Company registration number', company_vat_no: 'VAT number', company_email: 'Email on documents',
  company_phone: 'Phone on documents', company_address: 'Address on documents', vat_registered: 'VAT registered (yes / no)', vat_rate: 'VAT rate %',
  invoice_terms_days: 'Days to pay an invoice', quote_valid_days: 'Days a quotation is valid', bank_name: 'Bank', bank_account_name: 'Account name',
  bank_account_no: 'Account number', bank_branch: 'Branch code', document_footer: 'Footer on quotations and invoices', terms_url: 'Terms and conditions link',
  whatsapp_number: 'WhatsApp number for clients (with country code)', monthly_target: 'Monthly revenue target (rand, for the dashboard)', notify_email: 'Who gets new website quotations (emails, comma separated; blank = owner)' };
const SETTING_DEFAULTS = { company_name: 'M-Tech Business Solutions', vat_registered: 'no', vat_rate: '15', invoice_terms_days: '7', quote_valid_days: '30',
  document_footer: 'Thank you for your business. All terms and conditions apply.', terms_url: 'https://mathonsimm.github.io/M-Tech-Business-Solutions/terms/',
  company_phone: '072 259 2240', whatsapp_number: '27722592240' };

let SETTINGS_CACHE_ = null;
function setting_(k) {
  if (!SETTINGS_CACHE_) { SETTINGS_CACHE_ = {}; readTable_('Settings').forEach(r => { SETTINGS_CACHE_[r.Key] = String(r.Value).replace(/^'/, ''); }); }
  return SETTINGS_CACHE_[k] !== undefined && SETTINGS_CACHE_[k] !== '' ? SETTINGS_CACHE_[k] : (SETTING_DEFAULTS[k] || '');
}
function getSettings_(b) {
  const user = requireUser_(b.token);
  const showBank = can_(user, 'settings.view') || can_(user, 'invoices.view');
  const values = {};
  Object.keys(SETTING_KEYS).forEach(k => { if (k.indexOf('bank_') !== 0 || showBank) values[k] = setting_(k); });
  return { labels: SETTING_KEYS, values, canEdit: can_(user, 'settings.manage'), version: APP.version, lists: lists_() };
}
function saveSettings_(b) {
  const user = requirePerm_(b.token, 'settings.manage');
  const v = b.values || {};
  withLock_(() => {
    const sh = sheet_('Settings'); const rows = sh.getDataRange().getValues();
    Object.keys(SETTING_KEYS).forEach(k => {
      if (!(k in v)) return;
      let val = safe_(v[k], 300);
      if (k === 'vat_registered') val = /^y/i.test(val) ? 'yes' : 'no';
      if (['vat_rate', 'invoice_terms_days', 'quote_valid_days'].indexOf(k) !== -1 && !(Number(val) >= 0)) throw userError_(SETTING_KEYS[k] + ' must be a number.');
      const idx = rows.findIndex((r, i) => i > 0 && r[0] === k);
      if (idx > 0) sh.getRange(idx + 1, 2, 1, 3).setValues([[val, new Date(), user.Email]]); else sh.appendRow([k, val, new Date(), user.Email]);
    });
  });
  SETTINGS_CACHE_ = null;
  log_(user.Email, 'settings_saved', 'Settings', Object.keys(v).filter(k => k in SETTING_KEYS && k.indexOf('bank_') !== 0).join(', ') + (Object.keys(v).some(k => k.indexOf('bank_') === 0) ? ', bank details' : ''));
  return { saved: true };
}
function lists_() {
  return { leadStages: LEAD_STAGES, leadSources: LEAD_SOURCES, services: SERVICES, clientStatuses: CLIENT_STATUSES, projectStages: PROJECT_STAGES, health: PROJECT_HEALTH,
    models: MODELS, taskStatuses: TASK_STATUSES, priorities: PRIORITIES, systemTypes: SYSTEM_TYPES, systemStatuses: SYSTEM_STATUSES, ticketStatuses: TICKET_STATUSES, reqStatuses: REQ_STATUSES, reqChannels: REQ_CHANNELS,
    quoteStatuses: QUOTE_STATUSES, invoiceKinds: INVOICE_KINDS, invoiceStatuses: INVOICE_SET_STATUSES, payMethods: PAY_METHODS, subKinds: SUB_KINDS, subStatuses: SUB_STATUSES,
    subPlans: SUB_PLANS };
}

/* =====================================================================
 * Dashboard, reports and search
 * ===================================================================== */

function monthKeys_(n) { const out = [], d = new Date(); d.setDate(1); for (let i = n - 1; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); out.push(period_(x)); } return out; }
function monthLabel_(k) { const [y, m] = k.split('-').map(Number); return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1] + (m === 1 ? ' ' + String(y).slice(2) : ''); }

function dashboard_(b) {
  const user = requirePerm_(b.token, 'dashboard.view');
  const C = p => can_(user, p);
  const today = startOfToday_(), in14 = today + 14 * 86400000, monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime();
  const out = { kpis: {}, charts: {}, attention: [], deadlines: [], activity: [], systems: [], me: user.Email };
  const months = monthKeys_(6);
  out.charts.months = months.map(monthLabel_);
  if (C('leads.view')) {
    const leads = readTable_('Leads');
    const open = leads.filter(l => LEAD_OPEN.indexOf(l.Stage) !== -1);
    out.kpis.openLeads = open.length;
    out.kpis.pipelineValue = open.reduce((s, l) => s + num_(l.Value), 0);
    out.kpis.newLeads30 = leads.filter(l => day_(l.Created) >= today - 30 * 86400000).length;
    out.kpis.wonThisMonth = leads.filter(l => l.Stage === 'Won' && day_(l.Updated) >= monthStart).length;
    out.charts.leads = months.map(m => leads.filter(l => period_(l.Created) === m).length);
    out.charts.pipeline = LEAD_OPEN.map(s => [s, open.filter(l => l.Stage === s).length, open.filter(l => l.Stage === s).reduce((a, l) => a + num_(l.Value), 0)]);
    open.filter(l => l.NextDate && day_(l.NextDate) < today + 86400000).slice(0, 6).forEach(l => out.attention.push({ kind: 'lead', id: l.LeadID, text: 'Follow up ' + l.Name + (l.NextAction ? ': ' + l.NextAction : ''), when: ymd_(l.NextDate) }));
    open.filter(l => l.Stage === 'New' && !l.Owner).slice(0, 4).forEach(l => out.attention.push({ kind: 'lead', id: l.LeadID, text: 'New lead nobody owns yet: ' + l.Name, when: ymd_(l.Created) }));
  }
  if (C('leads.view')) {
    const reqs = readTable_('Requests');
    out.kpis.newRequests = reqs.filter(r => r.Status === 'New').length;
    out.kpis.openRequests = reqs.filter(r => REQ_OPEN.indexOf(r.Status) !== -1).length;
    reqs.filter(r => r.Status === 'New').slice(-6).reverse().forEach(r => out.attention.unshift({ kind: 'request', id: r.RequestID, text: 'New website request: ' + r.Name + (r.Company ? ' (' + r.Company + ')' : '') + ', ' + r.Package + ' via ' + r.Channel, when: ymd_(r.Created) }));
    // sales funnel, last 90 days: website requests → quotations sent → accepted
    const since = today - 90 * 86400000, quotes = readTable_('Quotes');
    const sentQ = quotes.filter(q => day_(q.Created) >= since && ['Sent', 'Accepted', 'Declined', 'Expired'].indexOf(q.Status) !== -1);
    const accQ = quotes.filter(q => q.Status === 'Accepted' && day_(q.AcceptedAt || q.Updated) >= since);
    const leads90 = readTable_('Leads').filter(l => day_(l.Created) >= since).length;
    out.funnel = { days: 90, steps: [['Enquiries and leads', leads90], ['Website requests', reqs.filter(r => day_(r.Created) >= since).length], ['Quotations sent', sentQ.length], ['Accepted', accQ.length]],
      acceptedValue: accQ.reduce((a, q) => a + num_(q.Total), 0), acceptedOnline: accQ.filter(q => q.AcceptedBy).length,
      monthlyWon: accQ.filter(q => q.Option === 'Subscription').reduce((a, q) => a + num_(q.Monthly), 0),
      winRate: sentQ.length ? Math.round(accQ.length / sentQ.length * 100) : 0, avgDeal: accQ.length ? Math.round(accQ.reduce((a, q) => a + num_(q.Total), 0) / accQ.length) : 0 };
    out.charts.requests = months.map(m => reqs.filter(r => period_(r.Created) === m).length);
    out.charts.accepted = months.map(m => quotes.filter(q => q.Status === 'Accepted' && period_(q.AcceptedAt || q.Updated) === m).length);
    const pk = {}; reqs.filter(r => day_(r.Created) >= since).forEach(r => { const k = String(r.Package || 'Other').replace('M-Tech ', ''); pk[k] = (pk[k] || 0) + 1; });
    out.charts.packages = Object.keys(pk).sort((a, b) => pk[b] - pk[a]).map(k => [k, pk[k]]);
    reqs.filter(r => REQ_OPEN.indexOf(r.Status) !== -1 && r.NextDate && day_(r.NextDate) < today + 86400000).slice(0, 4).forEach(r => out.attention.push({ kind: 'request', id: r.RequestID, text: 'Follow up request from ' + r.Name + (r.NextAction ? ': ' + r.NextAction : ''), when: ymd_(r.NextDate) }));
  }
  if (C('projects.view')) {
    const projects = readTable_('Projects'), tasks = readTable_('Tasks');
    const active = projects.filter(p => PROJECT_OPEN.indexOf(p.Stage) !== -1);
    out.kpis.activeProjects = active.length;
    out.kpis.atRisk = active.filter(p => p.Health !== 'On track').length;
    out.kpis.overdueTasks = tasks.filter(t => t.Status !== 'Done' && t.Due && day_(t.Due) < today).length;
    out.kpis.myOpenTasks = tasks.filter(t => t.Status !== 'Done' && String(t.Owner).toLowerCase() === user.Email).length;
    out.charts.projects = PROJECT_STAGES.slice(0, 7).map(s => [s, projects.filter(p => p.Stage === s).length]);
    out.charts.projectsDone = months.map(m => projects.filter(p => p.Stage === 'Completed' && period_(p.Updated) === m).length);
    active.filter(p => p.Health !== 'On track').forEach(p => out.attention.push({ kind: 'project', id: p.ProjectID, text: p.Name + ' is ' + String(p.Health).toLowerCase(), when: ymd_(p.Due) }));
    tasks.filter(t => t.Status !== 'Done' && t.Due && day_(t.Due) < today).slice(0, 6).forEach(t => out.attention.push({ kind: 'task', id: t.TaskID, text: 'Overdue task: ' + t.Title, when: ymd_(t.Due) }));
    active.filter(p => p.Due && day_(p.Due) >= today && day_(p.Due) <= in14).forEach(p => out.deadlines.push({ kind: 'project', id: p.ProjectID, text: p.Name, sub: p.Stage, when: ymd_(p.Due) }));
    tasks.filter(t => t.Status !== 'Done' && t.Due && day_(t.Due) >= today && day_(t.Due) <= in14).forEach(t => out.deadlines.push({ kind: 'task', id: t.TaskID, text: t.Title, sub: (namesMap_()[t.ProjectID] || 'Task'), when: ymd_(t.Due) }));
    out.deadlines.sort((a, c) => a.when < c.when ? -1 : 1); out.deadlines = out.deadlines.slice(0, 8);
    out.colors = colorsMap_();
    out.progress = active.map(p => {
      const pt = tasks.filter(t => t.ProjectID === p.ProjectID), done = pt.filter(t => t.Status === 'Done').length;
      const pct = pt.length ? Math.round(done / pt.length * 100) : num_(p.Progress);
      return { id: p.ProjectID, name: p.Name, client: namesMap_()[p.ClientID] || '', pkg: p.Package || p.Model || '', stage: p.Stage, health: p.Health, pct, tasks: pt.length, done, due: ymd_(p.Due), late: p.Due && day_(p.Due) < today };
    }).sort((a, b) => (a.due || '9') < (b.due || '9') ? -1 : 1).slice(0, 8);
    out.myTasks = tasks.filter(t => t.Status !== 'Done' && String(t.Owner).toLowerCase() === user.Email).sort((a, c) => (day_(a.Due) || 9e15) - (day_(c.Due) || 9e15)).slice(0, 6).map(t => view_('tasks', t));
  }
  if (C('invoices.view')) {
    const invs = readTable_('Invoices').filter(i => i.Status !== 'Cancelled' && i.Status !== 'Draft');
    const money = invs.map(i => Object.assign({ i }, invoiceMoney_(i)));
    const pays = readTable_('Payments');
    out.kpis.invoicedThisMonth = invs.filter(i => day_(i.Issued) >= monthStart).reduce((s, i) => s + num_(i.Total), 0);
    out.kpis.collectedThisMonth = pays.filter(p => day_(p.Date) >= monthStart).reduce((s, p) => s + num_(p.Amount), 0);
    out.kpis.outstanding = money.reduce((s, m) => s + m.Balance, 0);
    out.kpis.overdueAmount = money.filter(m => m.Shown === 'Overdue').reduce((s, m) => s + m.Balance, 0);
    out.kpis.target = num_(setting_('monthly_target'));
    out.kpis.unverified = pays.filter(p => p.Status !== 'Verified').length;
    out.charts.invoiced = months.map(m => invs.filter(i => period_(i.Issued) === m).reduce((s, i) => s + num_(i.Total), 0));
    out.charts.collected = months.map(m => pays.filter(p => period_(p.Date) === m).reduce((s, p) => s + num_(p.Amount), 0));
    money.filter(m => m.Shown === 'Overdue').slice(0, 6).forEach(m => out.attention.push({ kind: 'invoice', id: m.i.InvoiceID, text: 'Overdue: ' + m.i.InvoiceID + ' ' + (namesMap_()[m.i.ClientID] || '') + ' R ' + zar_(m.Balance), when: ymd_(m.i.Due) }));
    if (out.kpis.unverified && C('pay.verify')) out.attention.push({ kind: 'payments', id: '', text: out.kpis.unverified + ' payment(s) waiting to be verified', when: '' });
  }
  if (C('subs.view')) {
    const subs = readTable_('Subscriptions').filter(s => s.Status === 'Active');
    out.kpis.mrr = subs.reduce((s, x) => s + num_(x.Monthly), 0);
    out.kpis.activeSubs = subs.length;
    const thisPeriod = period_(new Date());
    const unbilled = subs.filter(s => period_(s.Start) <= thisPeriod && !readTable_('Invoices').some(i => i.SubscriptionID === s.SubscriptionID && i.Period === thisPeriod && i.Status !== 'Cancelled'));
    if (unbilled.length && C('subs.edit')) out.attention.push({ kind: 'billing', id: '', text: unbilled.length + ' subscription(s) not billed for ' + thisPeriod, when: '' });
  }
  if (C('systems.view')) {
    const sys = readTable_('Systems').filter(s => s.Status !== 'Retired');
    out.systems = sys.map(s => view_('systems', s));
    out.kpis.systemsLive = sys.filter(s => s.Status === 'Live').length;
    out.kpis.systemsBuilding = sys.filter(s => s.Status === 'In progress').length;
    out.kpis.systemsDown = sys.filter(s => s.Health === 'Down').length;
    sys.filter(s => s.Health === 'Down').forEach(s => out.attention.push({ kind: 'system', id: s.SystemID, text: s.Name + ' did not respond at the last check', when: ymd_(s.LastChecked) }));
  }
  if (C('support.view')) {
    const t = readTable_('Tickets');
    out.kpis.openTickets = t.filter(x => x.Status !== 'Resolved').length;
    t.filter(x => x.Status !== 'Resolved' && x.Priority === 'Urgent').forEach(x => out.attention.push({ kind: 'ticket', id: x.TicketID, text: 'Urgent ticket: ' + x.Subject, when: ymd_(x.Created) }));
  }
  if (C('audit.view') || C('dashboard.view')) out.activity = readTail_('Activity', 300).filter(a => !/^(sign_in|mfa_|password_|sign_in_failed)/.test(a.Action)).slice(-10).reverse().map(a => ({ time: iso_(a.Time), actor: namesMap_()[a.Actor] || a.Actor, action: a.Action, target: a.Target, details: a.Details }));
  out.attention = out.attention.slice(0, 12);
  out.names = namesMap_();
  return out;
}

function report_(b) {
  const user = requirePerm_(b.token, 'reports.view');
  const C = p => can_(user, p);
  const from = String(b.from || ymd_(new Date(new Date().getFullYear(), new Date().getMonth() - 5, 1)));
  const to = String(b.to || ymd_(new Date()));
  const inRange = d => { const s = ymd_(d); return s && s >= from && s <= to; };
  const names = namesMap_();
  const out = { from, to, sections: [] };
  // months in range
  const months = []; { let d = new Date(from); d.setDate(1); const end = new Date(to); while (d <= end && months.length < 36) { months.push(period_(d)); d = new Date(d.getFullYear(), d.getMonth() + 1, 1); } }
  if (C('invoices.view')) {
    const invs = readTable_('Invoices').filter(i => i.Status !== 'Cancelled' && i.Status !== 'Draft');
    const pays = readTable_('Payments');
    const rangeInv = invs.filter(i => inRange(i.Issued)), rangePay = pays.filter(p => inRange(p.Date));
    out.sections.push({ id: 'revenue', title: 'Revenue by month', columns: ['Month', 'Invoiced', 'Collected'], money: [1, 2],
      rows: months.map(m => [monthLabel_(m) + ' ' + m.slice(0, 4), rangeInv.filter(i => period_(i.Issued) === m).reduce((s, i) => s + num_(i.Total), 0), rangePay.filter(p => period_(p.Date) === m).reduce((s, p) => s + num_(p.Amount), 0)]),
      totals: ['Total', rangeInv.reduce((s, i) => s + num_(i.Total), 0), rangePay.reduce((s, p) => s + num_(p.Amount), 0)] });
    const byClient = {};
    rangeInv.forEach(i => { const k = i.ClientID; byClient[k] = byClient[k] || [names[k] || k, 0, 0, 0]; byClient[k][1] += num_(i.Total); });
    invs.forEach(i => { const k = i.ClientID; const m = invoiceMoney_(i); if (!byClient[k] && m.Balance) byClient[k] = [names[k] || k, 0, 0, 0]; if (byClient[k]) byClient[k][3] += m.Balance; });
    rangePay.forEach(p => { const k = p.ClientID; byClient[k] = byClient[k] || [names[k] || k, 0, 0, 0]; byClient[k][2] += num_(p.Amount); });
    out.sections.push({ id: 'clients', title: 'By client', columns: ['Client', 'Invoiced', 'Collected', 'Outstanding now'], money: [1, 2, 3], rows: Object.values(byClient).sort((a, c) => c[1] - a[1]) });
    const age = [['Not yet due', 0, 0], ['1–30 days late', 0, 0], ['31–60 days late', 0, 0], ['61–90 days late', 0, 0], ['Over 90 days late', 0, 0]];
    invs.forEach(i => { const m = invoiceMoney_(i); if (!m.Balance) return; const late = Math.floor((startOfToday_() - day_(i.Due)) / 86400000); const k = late <= 0 ? 0 : late <= 30 ? 1 : late <= 60 ? 2 : late <= 90 ? 3 : 4; age[k][1]++; age[k][2] += m.Balance; });
    out.sections.push({ id: 'aging', title: 'Money owed (age of unpaid invoices)', columns: ['Age', 'Invoices', 'Amount'], money: [2], rows: age });
  }
  if (C('subs.view')) {
    const subs = readTable_('Subscriptions');
    const plans = {};
    subs.filter(s => s.Status === 'Active').forEach(s => { plans[s.Plan] = plans[s.Plan] || [s.Plan, 0, 0]; plans[s.Plan][1]++; plans[s.Plan][2] += num_(s.Monthly); });
    out.sections.push({ id: 'mrr', title: 'Monthly recurring revenue (active plans)', columns: ['Plan', 'Active', 'Per month'], money: [2], rows: Object.values(plans),
      totals: ['Total', Object.values(plans).reduce((s, p) => s + p[1], 0), Object.values(plans).reduce((s, p) => s + p[2], 0)] });
  }
  if (C('leads.view')) {
    const leads = readTable_('Leads').filter(l => inRange(l.Created));
    out.sections.push({ id: 'pipeline', title: 'Leads by stage (created in period)', columns: ['Stage', 'Leads', 'Value'], money: [2], rows: LEAD_STAGES.map(s => [s, leads.filter(l => l.Stage === s).length, leads.filter(l => l.Stage === s).reduce((a, l) => a + num_(l.Value), 0)]) });
    const won = leads.filter(l => l.Stage === 'Won').length, lost = leads.filter(l => l.Stage === 'Lost').length;
    out.winRate = won + lost ? Math.round(won / (won + lost) * 100) : null;
    out.sections.push({ id: 'sources', title: 'Where leads came from', columns: ['Source', 'Leads', 'Won'], rows: LEAD_SOURCES.map(s => [s, leads.filter(l => l.Source === s).length, leads.filter(l => l.Source === s && l.Stage === 'Won').length]).filter(r => r[1]) });
  }
  if (C('projects.view')) {
    const projects = readTable_('Projects'), tasks = readTable_('Tasks');
    out.sections.push({ id: 'projects', title: 'Projects by stage', columns: ['Stage', 'Projects', 'On track', 'At risk or blocked'], rows: PROJECT_STAGES.map(s => { const p = projects.filter(x => x.Stage === s); return [s, p.length, p.filter(x => x.Health === 'On track').length, p.filter(x => x.Health !== 'On track').length]; }).filter(r => r[1]) });
    const staff = {};
    tasks.forEach(t => { const k = String(t.Owner || 'unassigned').toLowerCase(); staff[k] = staff[k] || [names[k] || k, 0, 0, 0]; if (t.Status === 'Done') { if (inRange(t.Completed)) staff[k][3]++; } else { staff[k][1]++; if (t.Due && day_(t.Due) < startOfToday_()) staff[k][2]++; } });
    out.sections.push({ id: 'workload', title: 'Workload by person', columns: ['Person', 'Open tasks', 'Overdue', 'Done in period'], rows: Object.values(staff) });
  }
  if (C('support.view')) {
    const t = readTable_('Tickets').filter(x => inRange(x.Created));
    out.sections.push({ id: 'support', title: 'Support tickets (created in period)', columns: ['Status', 'Tickets', 'Minutes logged'], rows: TICKET_STATUSES.map(s => [s, t.filter(x => x.Status === s).length, t.filter(x => x.Status === s).reduce((a, x) => a + num_(x.Minutes), 0)]) });
  }
  return out;
}

function search_(b) {
  const user = requireUser_(b.token);
  const q = String(b.q || '').trim().toLowerCase();
  if (q.length < 2) return { results: [] };
  const out = [];
  Object.keys(ENTITIES).forEach(name => {
    const e = ENTITIES[name];
    if (!can_(user, e.view) || name === 'payments') return;
    readTable_(e.tab).forEach(r => {
      const hay = TABS[e.tab].filter(h => ['Lines', 'PasswordHash'].indexOf(h) === -1).map(h => String(r[h] || '')).join(' ').toLowerCase();
      if (hay.indexOf(q) !== -1) out.push({ entity: name, id: r[e.id], title: e.title(r), sub: r.Stage || r.Status || '' });
    });
  });
  return { results: out.slice(0, 30) };
}

/* =====================================================================
 * Register the actions
 * ===================================================================== */

Object.assign(ACTIONS, {
  list: listRecords_,
  get: getRecord_,
  save: saveRecord_,
  remove: deleteRecord_,
  convertLead: convertLead_,
  quoteStatus: setQuoteStatus_,
  quoteToInvoice: quoteToInvoice_,
  verifyPayment: verifyPayment_,
  billSubscriptions: billSubscriptions_,
  onboardingInvoice: onboardingInvoice_,
  checkSystems: checkSystems_,
  dashboard: dashboard_,
  report: report_,
  search: search_,
  settings: getSettings_,
  saveSettings: saveSettings_,
});

/** Creates tabs and default settings (called from setup()). */
function opsSetup_() {
  ['Clients', 'Leads', 'Projects', 'Tasks', 'Systems', 'Tickets', 'Quotes', 'Invoices', 'Payments', 'Subscriptions', 'Settings', 'Counters'].forEach(t => sheet_(t));
}

/* ======================= Seed.gs ======================= */
/**
 * Setup, the Sheet menu, M-Tech's current real work, and demo records.
 *
 * loadCurrentWork_(): the real clients, projects, open tasks and systems as at December 2026
 *   (KCM Travel & Tours, WIMVA Projects, The Blood of Jesus Family Church, M-Tech's own website and Operations Centre). Real records, not demo.
 * loadDemo_(): sample leads, quotes, invoices, payments and subscriptions, every one marked "(demo)"
 *   and Demo = yes, so removeDemo_() can delete them all. Never present demo records as real.
 */

function setup() {
  Object.keys(TABS).forEach(name => {
    const sh = sheet_(name);
    sh.getRange(1, 1, 1, TABS[name].length).setValues([TABS[name]]).setFontWeight('bold').setBackground('#0f172a').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  });
  const props = PropertiesService.getScriptProperties();
  const me = String(Session.getEffectiveUser().getEmail() || '').toLowerCase();
  if (!props.getProperty('OWNER_EMAIL') && me) props.setProperty('OWNER_EMAIL', me);
  if (!props.getProperty('SITE_URL')) props.setProperty('SITE_URL', 'https://mathonsimm.github.io/M-Tech-Business-Solutions');
  pepper_();
  dataKey_();
  opsSetup_();
  const owner = props.getProperty('OWNER_EMAIL');
  if (owner) upsertUser_(owner, { provider: 'owner', name: 'Owner' });
  ['Sessions', 'Codes', 'Counters'].forEach(n => { try { sheet_(n).hideSheet(); } catch (e) { /* mock */ } });
  log_(me || 'setup', 'setup', 'Operations Centre', 'v' + APP.version);
  try { MailApp.getRemainingDailyQuota(); } catch (e) { /* asks for the email permission during setup */ }
  return 'Setup complete. Owner (super admin): ' + owner + '. Next: open the Operations Centre sign-in page and use "Forgot or set password" with this email.';
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('M-Tech Admin')
    .addItem('Run setup', 'menuSetup_')
    .addItem('Load our current projects and systems', 'menuLoadCurrent_')
    .addItem('Set website address', 'menuSiteUrl_')
    .addItem('Turn on daily system check', 'menuDailyCheck_')
    .addSeparator()
    .addItem('Rotate data-encryption key', 'menuRotateKey_')
    .addSeparator()
    .addItem('Load demo data (testing only)', 'menuLoadDemo_')
    .addItem('Remove demo data', 'menuRemoveDemo_')
    .addToUi();
}
function menuSetup_() { SpreadsheetApp.getUi().alert(setup()); }
function menuLoadCurrent_() { SpreadsheetApp.getUi().alert(loadCurrentWork_()); }
function menuLoadDemo_() { SpreadsheetApp.getUi().alert(loadDemo_()); }
function menuRemoveDemo_() { SpreadsheetApp.getUi().alert(removeDemo_()); }
function menuRotateKey_() {
  const ui = SpreadsheetApp.getUi();
  if (ui.alert('Rotate the data-encryption key?', 'Stored secrets are re-encrypted with a new key.', ui.ButtonSet.OK_CANCEL) !== ui.Button.OK) return;
  ui.alert('Done. Now using key version ' + rotateDataKey_() + '.');
}
function menuSiteUrl_() {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt('Website address', 'Used for links in emails, e.g. https://mathonsimm.github.io/M-Tech-Business-Solutions', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() === ui.Button.OK && r.getResponseText().trim()) { PropertiesService.getScriptProperties().setProperty('SITE_URL', r.getResponseText().trim()); ui.alert('Saved.'); }
}
function menuDailyCheck_() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'dailySystemCheck').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('dailySystemCheck').timeBased().everyDays(1).atHour(7).create();
  SpreadsheetApp.getUi().alert('Daily system check is on (around 07:00). You get an email if a live system does not respond.');
}

/* ---------- helpers that write rows directly (no session needed) ---------- */

function seedRow_(entity, data) {
  const e = entity_(entity);
  const id = nextId_(e.prefix);
  const now = new Date();
  const row = TABS[e.tab].map(h => (h === e.id ? id : h === 'Created' ? (data.Created || now) : h === 'Updated' ? now : data[h] !== undefined ? data[h] : ''));
  withLock_(() => sheet_(e.tab).appendRow(row));
  return id;
}
function findByName_(tab, col, value) { return readTable_(tab).find(r => String(r[col]).replace(/^'/, '') === value) || null; }
function ensure_(entity, keyCol, data) {
  const e = entity_(entity);
  const have = findByName_(e.tab, keyCol, data[keyCol]);
  return have ? have[e.id] : seedRow_(entity, data);
}

/** Follow-ups for the church project (also used to fill the live Sheet). */
/** Life Ledger: what was built (done) and what is still open. */
const LEDGER_TASKS = [
  ['Plan the app from the Excel budget reconciler, name it Life Ledger, set up the repo and GitHub Pages', 'High', 'Done'],
  ['Backend on Google Apps Script and a private Google Sheet: accounts, transactions, categories, rules, budgets', 'High', 'Done'],
  ['Statement import (CSV and OFX) with duplicate checks, and a Drive folder per account', 'High', 'Done'],
  ['Map transactions screen with remembered payee rules', 'High', 'Done'],
  ['Starting data from the Excel workbook (accounts, categories, rules, earlier statements)', 'Normal', 'Done'],
  ['Goals as small projects, tasks, year plan and reviews', 'Normal', 'Done'],
  ['Voice: speak goals and tasks; filler words removed, short title plus details', 'Normal', 'Done'],
  ['Dashboard redesign with tabs, red flags and Google Calendar', 'High', 'Done'],
  ['Connect to Google Drive and deploy the live backend', 'High', 'Done'],
  ['Monthly expenses with pay dates, mark as paid, regular payments found from statements', 'High', 'Done'],
  ['Money date routine, pay month from payday (20th), savings calculator', 'High', 'Done'],
  ['Graphite dark theme, phone layout, tables that scroll in their own box', 'Normal', 'Done'],
  ['Demo mode with sample data, to show the app without real balances', 'High', 'Done'],
  ['Paste backend 1.4.0 into Apps Script and deploy a new version', 'High', 'To do'],
  ['Set up the monthly routine on the Money date page (payday 20)', 'High', 'To do'],
  ['Map transactions from the first real statements', 'Normal', 'To do'],
  ['Test the microphone and phone notifications on a real phone', 'Normal', 'To do'],
];
const CHURCH_TASKS = [
  ['Get the church\'s official documentation (constitution, structure, policies)', 'High'],
  ['Get the list of ministries and sub-structures, their chairpersons and treasurers, and which have their own money', 'High'],
  ['Confirm access per ministry: what the chairperson and ministry treasurer may see and record', 'High'],
  ['Confirm the offering workflow: who counts, who deposits, how slips reach the treasurer, rejected notes (petty cash)', 'High'],
  ['Get the church bank account(s) and the references used on slips (offering, tithes, ministry fundraising)', 'Normal'],
  ['Set up the church Google account: paste Church-Backend.gs, run setup, deploy, set Site:ApiUrl', 'High'],
  ['Remove the sample data and create the leaders\' accounts before go-live', 'High'],
  ['Get the original crest file (the one supplied has a WPS watermark)', 'Normal'],
  ['Church to name its Information Officer and approve the privacy notice', 'Normal'],
  ['Pastor to provide content for the public website (stage 2)', 'Normal'],
];

/** M-Tech's real current work. Safe to run more than once: existing records (same name) are kept, not duplicated. */
function loadCurrentWork_() {
  const owner = String(prop_('OWNER_EMAIL') || '').toLowerCase();
  const ownerOk = owner && findUser_(owner) ? owner : '';
  const D = 'Dec 2026';

  const mtech = ensure_('clients', 'Name', { Name: 'M-Tech Business Solutions (internal)', Industry: 'Technology and business solutions', Status: 'Active', Owner: ownerOk,
    Website: 'https://mathonsimm.github.io/M-Tech-Business-Solutions/', Notes: 'Our own website and Operations Centre.' });
  const kcm = ensure_('clients', 'Name', { Name: 'KCM Travel & Tours', Industry: 'Travel and tourism', Address: 'Mbombela, Mpumalanga', Status: 'Active', Owner: ownerOk,
    Website: 'https://mathonsimm.github.io/KCMTravel-Tours/', Notes: 'Website, bookings and Operations Centre built by M-Tech.' });
  const wimva = ensure_('clients', 'Name', { Name: 'WIMVA Projects (Pty) Ltd', Industry: 'Construction and metalwork', ContactPerson: 'Wilfred', Email: 'enquiries@wimvaprojects.co.za',
    Phone: "'065 649 9256", Status: 'Active', Owner: ownerOk, Website: 'https://mathonsimm.github.io/WIMVA-PROJECTS-PTY-LTD/',
    Notes: 'Aluminium windows and doors, glass balustrades, furniture and cabinetry, welding, building and renovations, patio rooms.' });
  const church = ensure_('clients', 'Name', { Name: 'The Blood of Jesus Family Church', Industry: 'Church and non-profit', Status: 'Active', Owner: ownerOk,
    Website: 'https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church/', Notes: 'Church Operations Centre built by M-Tech as a tithe project (our 10%). Contact details to be confirmed with the church.' });

  const pKcm = ensure_('projects', 'Name', { Name: 'KCM Travel & Tours website and Operations Centre', ClientID: kcm, Service: 'Software & Business Systems', Model: 'Once-off',
    Stage: 'Launch', Health: 'On track', Progress: 90, Owner: ownerOk,
    Summary: 'Public website with tours, booking requests and partner registration; staff Operations Centre with tickets, quotations (PDF and email), payments, partners and payouts. Backend v1.7.0 on Google Apps Script is built and tested; it needs to be pasted into Apps Script and deployed.' });
  const pWimva = ensure_('projects', 'Name', { Name: 'WIMVA Projects website and shop', ClientID: wimva, Service: 'Website Development', Model: 'Once-off', Stage: 'Testing',
    Health: 'On track', Progress: 75, Owner: ownerOk,
    Summary: 'Static website on GitHub Pages: services, projects gallery, patio rooms, shop with cart, sort and filters, customer sign-in page, floating WhatsApp button, dark mode, installable app. Wilfred is reviewing on the Pages link.' });
  const pSite = ensure_('projects', 'Name', { Name: 'M-Tech website', ClientID: mtech, Service: 'Website Development', Model: 'Internal', Stage: 'Launch', Health: 'On track',
    Progress: 90, Owner: ownerOk, Summary: 'Public website: services and solutions inside pages, mega menus, portfolio, pricing (once-off, 24-month subscriptions, care plans), terms and policies, brochure PDF, installable app.' });
  const pOps = ensure_('projects', 'Name', { Name: 'M-Tech Operations Centre', ClientID: mtech, Service: 'Software & Business Systems', Model: 'Internal', Stage: 'Build', Health: 'On track',
    Progress: 40, Owner: ownerOk, Summary: 'Back office on Google Apps Script and Google Sheets: leads, clients, projects and tasks, systems, support, quotations, invoices, payments, subscriptions, reports, team and access.' });
  const pChurch = ensure_('projects', 'Name', { Name: 'The Blood of Jesus Family Church', ClientID: church, Service: 'Software & Business Systems', Model: 'Once-off',
    Stage: 'Testing', Health: 'On track', Progress: 60, Owner: ownerOk,
    Summary: 'Stage 1 built and live as a demo: online membership registration and review, central member records, ministry dashboards, events, documents, reports, users and roles; finance with bank slips (photo proof, amount typed twice, rejected notes to petty cash) and a balance per ministry. Waiting on church documentation, ministries and finance workflow details; then connect the church Google account. Stage 2: public website.' });

  const pLedger = ensure_('projects', 'Name', { Name: 'Life Ledger', ClientID: mtech, Service: 'Software & Business Systems', Model: 'Internal', Stage: 'Launch', Health: 'On track',
    Progress: 85, Owner: ownerOk, Summary: 'Our own personal finance and life-planning app, built from an Excel budget reconciler: statements imported from CSV into a private Google Sheet, payees mapped once, monthly expenses as the budget, red flags, a monthly money date, savings calculator, and goals with tasks by voice. Live with real data; shown to clients through its demo mode with sample data.' });
  const sKcm = ensure_('systems', 'Name', { Name: 'KCM Travel & Tours', ClientID: kcm, ProjectID: pKcm, Type: 'Website + business system', Status: 'Live', Version: '1.7.0',
    LiveUrl: 'https://mathonsimm.github.io/KCMTravel-Tours/', AdminUrl: 'https://mathonsimm.github.io/KCMTravel-Tours/admin/', RepoUrl: 'https://github.com/MATHONSIMM/KCMTravel-Tours',
    Backend: 'Google Apps Script + Google Sheet (v1.7.0)', Hosting: 'GitHub Pages (free)', Notes: 'Website is live. Backend 1.7.0 to be pasted and deployed in Apps Script; then set "Signed by" and remove demo data and the test admin.' });
  const sWimva = ensure_('systems', 'Name', { Name: 'WIMVA Projects website', ClientID: wimva, ProjectID: pWimva, Type: 'Website', Status: 'In progress',
    LiveUrl: 'https://mathonsimm.github.io/WIMVA-PROJECTS-PTY-LTD/', RepoUrl: 'https://github.com/MATHONSIMM/WIMVA-PROJECTS-PTY-LTD', Backend: 'Static site; contact form via Formspree (to set up)',
    Hosting: 'GitHub Pages (free)', Notes: 'Client review link. Shop prices are display prices until Wilfred confirms.' });
  const sSite = ensure_('systems', 'Name', { Name: 'M-Tech website', ClientID: mtech, ProjectID: pSite, Type: 'Website', Status: 'Live',
    LiveUrl: 'https://mathonsimm.github.io/M-Tech-Business-Solutions/', RepoUrl: 'https://github.com/MATHONSIMM/M-Tech-Business-Solutions', Backend: 'ASP.NET Core 8 MVC exported to static pages',
    Hosting: 'GitHub Pages (free)', LastDeploy: ymd_(new Date()) });
  const sOps = ensure_('systems', 'Name', { Name: 'M-Tech Operations Centre', ClientID: mtech, ProjectID: pOps, Type: 'Business system', Status: 'In progress', Version: APP.version,
    LiveUrl: 'https://mathonsimm.github.io/M-Tech-Business-Solutions/portal/', AdminUrl: 'https://mathonsimm.github.io/M-Tech-Business-Solutions/portal/',
    RepoUrl: 'https://github.com/MATHONSIMM/M-Tech-Business-Solutions', Backend: 'Google Apps Script + Google Sheet', Hosting: 'GitHub Pages (free)' });
  const sChurch = ensure_('systems', 'Name', { Name: 'Church Operations Centre', ClientID: church, ProjectID: pChurch, Type: 'Website + business system', Status: 'In progress', Version: '1.0.0',
    LiveUrl: 'https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church/', AdminUrl: 'https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church/portal/login/',
    RepoUrl: 'https://github.com/MATHONSIMM/The-Blood-of-Jesus-Family-Church', Backend: 'Google Apps Script + Google Sheet (to connect to the church Google account)', Hosting: 'GitHub Pages (free)',
    Notes: 'Runs as a demo with sample data until the church backend is deployed.' });

  const sLedger = ensure_('systems', 'Name', { Name: 'Life Ledger', ClientID: mtech, ProjectID: pLedger, Type: 'Web app', Status: 'Live', Version: '1.4.0',
    LiveUrl: 'https://mathonsimm.github.io/Life-Ledger/portal/login/?demo=1&go=1', AdminUrl: 'https://mathonsimm.github.io/Life-Ledger/portal/login/',
    RepoUrl: 'https://github.com/MATHONSIMM/Life-Ledger', Backend: 'Google Apps Script + private Google Sheet and Drive', Hosting: 'GitHub Pages (free)',
    Notes: 'Real data stays private. For showing clients use the demo link (sample data in the browser only).' });
  const task = (project, title, priority, status) => { if (!readTable_('Tasks').some(t => t.ProjectID === project && String(t.Title) === title)) seedRow_('tasks', { ProjectID: project, Title: title, Owner: ownerOk, Priority: priority || 'Normal', Status: status || 'To do', CreatedBy: 'setup' }); };
  task(pKcm, 'Paste backend v1.7.0 into Apps Script and deploy a new version', 'High');
  task(pKcm, 'Set "Signed by" on quotations', 'Normal');
  task(pKcm, 'Remove demo data and the test admin before go-live', 'High');
  task(pWimva, 'Confirm real prices with Wilfred', 'High');
  task(pWimva, 'Confirm the smoker contact number (067 003 0225 or 065 649 9256)', 'Normal');
  task(pWimva, 'Confirm the contact name Wilfred (taken from the company profile)', 'Normal');
  task(pWimva, 'Add the held-back photos', 'Low');
  task(pWimva, 'Set up Firebase for customer sign-in', 'Normal');
  task(pWimva, 'Set up the Formspree form ID for the contact form', 'Normal');
  task(pWimva, 'Build the WIMVA backend (orders and enquiries)', 'Normal');
  CHURCH_TASKS.forEach(t => task(pChurch, t[0], t[1]));
  LEDGER_TASKS.forEach(t => task(pLedger, t[0], t[1], t[2]));
  task(pSite, 'Replace the placeholder phone and WhatsApp numbers', 'High');
  task(pSite, 'Get higher-resolution photos', 'Normal');
  task(pSite, 'Confirm company registration name and number for the terms', 'Normal');
  task(pSite, 'Attorney review of the terms and conditions', 'Normal');
  task(pOps, 'Paste the backend into Apps Script, deploy, and set Site:ApiUrl', 'High');
  task(pOps, 'Create staff accounts and access profiles', 'Normal');
  task(pOps, 'Phase 2: quotation and invoice PDF and email', 'Normal');
  task(pOps, 'Phase 2: client portal (quotes, invoices, project progress)', 'Normal');
  void sChurch; void sLedger;
  loadSystemDocs_();
  log_(owner || 'setup', 'current_work_loaded', 'Seed', '4 clients, 6 projects, 6 systems, system documentation');
  return 'Loaded: 4 clients, 6 projects, 6 systems with their documentation and their open tasks (' + D + '). Records that already existed were kept.';
}

/** Sample records for trying things out. Everything is marked "(demo)" and Demo = yes. */
function loadDemo_() {
  if (readTable_('Clients').some(c => c.Demo === 'yes')) return 'Demo data is already loaded.';
  const owner = String(prop_('OWNER_EMAIL') || '').toLowerCase();
  const ownerOk = owner && findUser_(owner) ? owner : '';
  const d = n => ymd_(new Date(Date.now() + n * 86400000));
  const Y = 'yes';
  const c1 = seedRow_('clients', { Name: 'Sizwe Plumbing (demo)', Industry: 'Trades', ContactPerson: 'Sizwe M. (demo)', Email: 'sizwe@example.com', Status: 'Active', Owner: ownerOk, Demo: Y });
  const c2 = seedRow_('clients', { Name: 'Bloom Dental Studio (demo)', Industry: 'Healthcare', ContactPerson: 'Dr N. Khumalo (demo)', Email: 'reception@example.com', Status: 'Active', Owner: ownerOk, Demo: Y });
  const c3 = seedRow_('clients', { Name: 'Ubuntu Guesthouse (demo)', Industry: 'Hospitality', ContactPerson: 'Lerato (demo)', Email: 'stay@example.com', Status: 'Prospect', Owner: ownerOk, Demo: Y });
  seedRow_('leads', { Name: 'Thabo Nkosi (demo)', Company: 'Nkosi Logistics (demo)', Email: 'thabo@example.com', Service: 'Software & Business Systems', Source: 'Website', Stage: 'New', Value: 25000, Message: 'Need a system to track deliveries and drivers.', Demo: Y });
  seedRow_('leads', { Name: 'Ayesha Patel (demo)', Company: 'Patel Accounting (demo)', Email: 'ayesha@example.com', Service: 'Automation & AI', Source: 'Referral', Stage: 'Discovery call', Owner: ownerOk, Value: 8000, NextAction: 'Send discovery notes', NextDate: d(1), Demo: Y });
  seedRow_('leads', { Name: 'Lerato (demo)', Company: 'Ubuntu Guesthouse (demo)', Email: 'stay@example.com', Service: 'Website Development', Source: 'WhatsApp', Stage: 'Proposal sent', Owner: ownerOk, Value: 11500, ClientID: c3, NextAction: 'Follow up on proposal', NextDate: d(-1), Demo: Y });
  seedRow_('leads', { Name: 'Kabelo (demo)', Company: 'Kabelo Fitness (demo)', Email: 'kabelo@example.com', Service: 'Website Development', Source: 'Social media', Stage: 'Lost', Value: 6500, LostReason: 'Chose a cheaper option', Demo: Y });
  const p1 = seedRow_('projects', { Color: '#0891b2', Name: 'Sizwe Plumbing website (demo)', ClientID: c1, Service: 'Website Development', Model: 'Once-off', Package: 'M-Tech Professional', Stage: 'Build', Health: 'On track', Progress: 55, Owner: ownerOk, Start: d(-20), Due: d(10), Value: 11500, Demo: Y });
  const p2 = seedRow_('projects', { Color: '#db2777', Name: 'Bloom Dental booking system (demo)', ClientID: c2, Service: 'Software & Business Systems', Model: '24-month subscription', Package: 'M-Tech Growth', Stage: 'Design', Health: 'At risk', Progress: 25, Owner: ownerOk, Start: d(-10), Due: d(30), Demo: Y });
  seedRow_('tasks', { ProjectID: p1, Title: 'Gallery page with job photos (demo)', Owner: ownerOk, Due: d(3), Priority: 'Normal', Status: 'In progress', CreatedBy: 'setup', Demo: Y });
  seedRow_('tasks', { ProjectID: p1, Title: 'Client to send logo and service list (demo)', Owner: ownerOk, Due: d(-2), Priority: 'High', Status: 'Waiting', CreatedBy: 'setup', Demo: Y });
  seedRow_('tasks', { ProjectID: p2, Title: 'Booking flow wireframes (demo)', Owner: ownerOk, Due: d(5), Priority: 'High', Status: 'To do', CreatedBy: 'setup', Demo: Y });
  const lines1 = [{ d: 'M-Tech Professional website (demo)', q: 1, p: 11500 }];
  const q1 = seedRow_('quotes', { ClientID: c1, ProjectID: p1, Title: 'Professional website (demo)', Lines: JSON.stringify(lines1), Subtotal: 11500, VatRate: 0, Vat: 0, Total: 11500, Status: 'Accepted', ValidUntil: d(10), CreatedBy: 'setup', Demo: Y });
  seedRow_('quotes', { ClientID: c3, Title: 'Guesthouse website (demo)', Lines: JSON.stringify([{ d: 'M-Tech Professional website (demo)', q: 1, p: 11500 }, { d: 'Online booking integration (demo)', q: 1, p: 3500 }]), Subtotal: 15000, VatRate: 0, Vat: 0, Total: 15000, Status: 'Sent', ValidUntil: d(20), CreatedBy: 'setup', Demo: Y });
  const i1 = seedRow_('invoices', { ClientID: c1, ProjectID: p1, QuoteID: q1, Kind: 'Deposit', Lines: JSON.stringify([{ d: 'Deposit (50%) for ' + q1 + ' (demo)', q: 1, p: 5750 }]), Subtotal: 5750, VatRate: 0, Vat: 0, Total: 5750, Status: 'Sent', Issued: d(-18), Due: d(-11), CreatedBy: 'setup', Demo: Y });
  seedRow_('payments', { InvoiceID: i1, ClientID: c1, Amount: 5750, Date: d(-12), Method: 'EFT', Reference: 'SIZWE-DEP (demo)', Status: 'Verified', RecordedBy: 'setup', VerifiedBy: 'setup', Demo: Y });
  const s1 = seedRow_('subscriptions', { ClientID: c2, ProjectID: p2, Plan: 'M-Tech Growth', Kind: 'Lease-to-own (24 months)', Monthly: 2299, Onboarding: 4500, Start: ymd_(new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1)), TermMonths: 24, BillingDay: 1, Status: 'Active', Demo: Y });
  seedRow_('invoices', { ClientID: c2, ProjectID: p2, SubscriptionID: s1, Kind: 'Onboarding', Lines: JSON.stringify([{ d: 'Onboarding fee: M-Tech Growth (demo)', q: 1, p: 4500 }]), Subtotal: 4500, VatRate: 0, Vat: 0, Total: 4500, Status: 'Sent', Issued: d(-35), Due: d(-28), CreatedBy: 'setup', Demo: Y });
  seedRow_('subscriptions', { ClientID: c1, ProjectID: p1, Plan: 'Basic Care', Kind: 'Care plan', Monthly: 349, Start: d(15), TermMonths: 0, BillingDay: 1, Status: 'Pending', Demo: Y });
  seedRow_('tickets', { ClientID: c1, Subject: 'Update phone number on contact page (demo)', Detail: 'New office number.', Priority: 'Normal', Status: 'Open', Owner: ownerOk, Demo: Y });
  log_(owner || 'setup', 'demo_loaded', 'Demo', 'sample records marked (demo)');
  return 'Demo data loaded. Every record is marked "(demo)". Remove it with M-Tech Admin → Remove demo data.';
}

function removeDemo_() {
  let n = 0;
  ['Payments', 'Invoices', 'Quotes', 'Subscriptions', 'Tickets', 'Tasks', 'Systems', 'Projects', 'Leads', 'Clients'].forEach(tab => {
    const col = TABS[tab].indexOf('Demo');
    withLock_(() => { const sh = sheet_(tab); const rows = sh.getDataRange().getValues(); for (let i = rows.length - 1; i >= 1; i--) if (rows[i][col] === 'yes') { sh.deleteRow(i + 1); n++; } });
  });
  log_(String(prop_('OWNER_EMAIL') || 'setup'), 'demo_removed', 'Demo', n + ' rows');
  return 'Removed ' + n + ' demo records.';
}

/* ======================= Knowledge.gs ======================= */
/* Knowledge base: documentation of every system M-Tech has built (loaded by loadCurrentWork_; safe to run again). */
const SYSTEM_DOCS = [
 {
  "Title": "Church Operations Centre (The Blood of Jesus Family Church)",
  "System": "Church Operations Centre",
  "Industry": "Church and non-profit",
  "Version": "1.0.0 (December 2026)",
  "Summary": "A complete church management system: online membership registration, one central member record shared by every ministry, ministry workspaces and dashboards, events and tasks, documents, finances with bank slips (photo proof) and a balance per ministry, reports as charts, an alerts bell and a guided tour per role.\n\nBuilt by M-Tech as a tithe project (our 10%) for The Blood of Jesus Family Church. Stage 1 (the Operations Centre) is live as a demo with invented sample data; stage 2 is the public website once the pastor supplies content.\n\n- Live: https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church/\n- Sign in: https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church/portal/login/ (demo role buttons)\n- Code: https://github.com/MATHONSIMM/The-Blood-of-Jesus-Family-Church\n- PC folder: C:\\M-Tech Business Solutions Projects\\The Blood of Jesus Family Church",
  "Modules": "## Membership\n- Public registration form (/register): 5 steps, children added with the parent, ministries and support interests, POPIA consent, honeypot and rate limit.\n- Review queue: duplicate check (name, date of birth, phone, email), then approve (creates the member, child records and family links, adds to ministries), link to an existing member, or decline with a reason.\n- One member record per person; family links; age and age group worked out from date of birth (age groups configurable in Settings, never stored).\n\n## Ministries\n- Workspace per ministry with dashboard: active members, gender, age groups, employment, education, support needed, joining and leaving, leaders, upcoming events.\n- Tap any bar to drill down to exactly those members.\n- Ministry money: balance, money in/out and recent slips (for the chairperson and ministry treasurer).\n\n## Events and tasks\n- Services, conferences and programmes with budgets, tasks, calendar and board views. No attendance (by request).\n\n## Finance\n- Bank slips & funds: every deposit and payment recorded by the person who made it, with the slip photo (mandatory), amount typed twice, full name of who deposited, fund (general church or a ministry), type, reference; notes rejected by the machine go to petty cash. Treasurer verifies against the bank statement, asks a question, or reverses. Duplicate slips are caught.\n- Balance per fund (church and each ministry) from the slips.\n- Expenses and claims: Draft, Submitted, Under review, Approved/Rejected, Paid; nobody approves their own request; optional second approval above a set amount.\n- Collections register, deposit batches with reconciliation, double-entry journal (never edited, only reversed), adjustments, budgets, chart of accounts, trial balance.\n\n## Records, reports and administration\n- Documents in private Google Drive folders, with versions and confidential documents.\n- Reports under Overview, each shown as a chart by default (columns, stacked, line, bars, pie) with a table view and CSV: membership, growth, demographics, ministries, events, money per fund, slips by month, income by category and month, income vs expenses, expenses by category, budget vs actual, trial balance.\n- Users and access, settings, activity log.\n- Bell (bottom left): rings and counts new items per role, each linking to the record.\n- Guided tour per role on first sign-in.",
  "Roles": "- System Administrator (owner): users, settings, membership, ministries, documents. Does NOT see finances; may hand out finance roles (logged and emailed to the finance team).\n- Senior Pastor: everything church-wide including finance overview and approvals.\n- Church Leadership: members, ministries, events, reports; approves expenses; finance read-only.\n- Treasurer: all finance, verifies slips, approves and pays expenses, reconciles, adjustments.\n- Finance Officer: captures income, deposits and slips; pays; cannot approve.\n- Ministry Leader / Chairperson: their own ministries only (members, events, money); requests expenses.\n- Ministry Treasurer: records slips and sees the money of their own ministries.\n- Offering Counter / Deposit Recorder: records the slips they deposit; sees only their own slips.\n- Ministry Assistant, Registration Administrator, Read-only.\n\nRules: everything is enforced on the server. Out-of-scope records answer \"That record no longer exists\" (no IDOR). Finance, sensitive member details and administration require an authenticator app. Children's contact details and pastoral notes are restricted.",
  "Workflows": "## Offering to bank\n1. Offering counted after the service.\n2. Someone deposits it and gets the slip.\n3. They open Bank slips, Record a deposit: date, whose money (church or ministry), type, full name, reference, amount twice, rejected notes if any, photo of the slip.\n4. The slip is saved in Drive under Finance / Bank slips / Money in / yyyy-mm, named date, type, fund, amount, TX number; the books get a balanced entry (rejected notes to petty cash).\n5. The treasurer's bell rings; they check it against the bank statement (Verified) or ask a question (the recorder is emailed and answers, with a new photo if needed).\n\n## Ministry money\nMinistry fundraising is recorded with the ministry as the fund; the chairperson and ministry treasurer see the balance and slips; claims go through Expenses with the ministry selected.\n\n## Membership\nRegistration, review (duplicates), approve/link/decline; the ministry leaders see the new members in their ministries.",
  "DataModel": "Google Sheet, one tab per table:\nUsers, AccessProfiles, Applications, Members, FamilyLinks, Ministries, MinistryMembers, Income, Deposits, BankTransactions, Expenses, Journal, Accounts, Budgets, Events, Tasks, Documents, Settings, Counters, Activity, Sessions, Codes.\n\nIDs: REG-, M-, MIN-, TX-, DEP-, INC-, EXP-, JE-, EV-, T-, DOC-. Sample rows carry Demo = yes and can be removed from the Church Admin menu.",
  "TechStack": "- Front end: ASP.NET Core 8 MVC (ChurchOps/), exported to static pages for GitHub Pages; Operations Centre is one JavaScript app (frontend/ops-app.src.js built to wwwroot/js/ops-app.js).\n- Backend: Google Apps Script web app + Google Sheet + private Google Drive folders. Files: Vendor, Security, Core, Church, Banking, Alerts, Seed, Files (.gs), built into one paste file dist/Church-Backend.gs.\n- Demo mode: with no ApiUrl the same backend runs in the browser (demo-backend.js, localStorage).\n- Design: red #b91c1c / #7f1d1d and gold #d4a017 / #f4be46 from the crest; light and dark mode; installable app; charts are hand-drawn SVG with a colour-blind-checked palette.",
  "Security": "- Passwords hashed with Argon2id + pepper; sessions stored hashed; throttling; authenticator app (TOTP) with recovery codes for privileged roles.\n- Server-side permission matrix and per-record scope; no mass assignment; finance records never deleted (reversals only); approver must differ from requester; slip checker must differ from recorder.\n- Uploads: type allow-list, magic-byte check, 10 MB limit, private Drive folders, views logged.\n- POPIA: consent on registration, privacy notice (draft for the church to approve), sensitive fields restricted, activity log.\n- No secrets in code; Script Properties only.",
  "Deployment": "1. Church Google account: create the Sheet, Extensions > Apps Script, paste dist/Church-Backend.gs, Save.\n2. Run setup, then setupFolders; reload the Sheet for the Church Admin menu.\n3. Deploy > New deployment > Web app, execute as Me, access Anyone; copy the /exec URL.\n4. Put it in appsettings.json Site:ApiUrl; push to main; GitHub Pages workflow publishes.\n5. Later updates: paste, Save, Deploy > Manage deployments > pencil > New version (never a new deployment).\nFull steps: backend/SETUP.md.",
  "Testing": "- API suite (backend/dev/test-api.js against the mock server that runs the real .gs files): 130 checks, 0 failed (12 Dec 2026): roles and scope, registration, duplicates, finance rules, bank slips, funds, reversals, alerts per role, documents, reports.\n- Browser (Playwright): role walk-through 77, workflow click-through 15, bell and tour 8, all passed.\n- Not tested: the real Google runtime (quotas, real Drive and Gmail).",
  "Handover": "Waiting on the church: official documentation; list of ministries and sub-structures with chairpersons and treasurers and which have their own money; access per ministry; the offering workflow (who counts, deposits, how slips reach the treasurer); bank accounts and slip references; original crest file (supplied one has a WPS watermark); Information Officer; content for the public website.\nBefore go-live: connect the Google account, remove sample data, create leaders' accounts.",
  "Reuse": "Good starting point for any church, mosque, NGO, school society or club with members, sub-groups and shared money:\n- Rename ministries to departments, branches, chapters or societies; keep the member record, scope rules and dashboards.\n- Bank slips & funds suits any organisation that collects cash and needs proof per deposit and a balance per sub-group.\n- Effort to adapt: about 2 to 4 weeks (branding, lists, roles, reports), mostly configuration.\n- Repo to copy from: MATHONSIMM/The-Blood-of-Jesus-Family-Church (itself copied from the M-Tech Operations Centre engine).",
  "Effort": "Built over 10 to 12 December 2026 on top of the M-Tech Operations Centre engine. Comparable commercial value: once-off business system (see the pricing catalogue); delivered as a tithe project.",
  "Lessons": "- Ask early how money physically moves (counting, depositing, slips, rejected notes): it shaped the whole finance module.\n- Keep the System Administrator out of the money; it builds trust with finance teams.\n- A demo with clearly marked sample data and role buttons sells the system to a committee better than slides."
 },
 {
  "Title": "KCM Travel & Tours: website, bookings and Operations Centre",
  "System": "KCM Travel & Tours",
  "Industry": "Travel and tourism",
  "Version": "1.7.0",
  "Summary": "Travel website for KCM Travel Tours (Pty) Ltd, Mbombela: tours and destinations, a 5-step booking form with live price in rand, the Kaycee chat assistant, a partner programme (vehicle owners, accommodation, guides, operators) and the KCM Operations Centre for staff.\n\n- Live: https://mathonsimm.github.io/KCMTravel-Tours/\n- Admin: https://mathonsimm.github.io/KCMTravel-Tours/admin/\n- Code: https://github.com/MATHONSIMM/KCMTravel-Tours",
  "Modules": "- Public site: home slideshow, tours with filters, tour detail, destinations, about, contact, privacy (POPIA), booking terms, sitemap.\n- Booking: 5 steps, live price, server recalculates the price, reference number (KCM-2026-000001).\n- Kaycee chat assistant: guided questions, suggests 3 trips with a price estimate, hands over to booking or WhatsApp.\n- Partner programme: registration with photos and ownership documents, review (approve, needs info, reject), partner account page.\n- Operations Centre: workspace, incoming enquiries, tickets with a full lifecycle, tasks and follow-ups, quotations with versions and approval (PDF and email), bookings, payments verified by Finance, completed orders, payouts, ratings, website requests, messages, users and access, activity log.",
  "Roles": "Seven roles enforced on the server: Super Admin, Admin, Management, Finance, Operations, Partner, Customer. Super Admin, Admin, Management and Finance use an authenticator app. Payments are recorded unverified and verified by a different finance person; refunds need a second approver.",
  "Workflows": "Enquiry or booking becomes a ticket; operational, payment and customer-response statuses are separate; assignment and handover notes; quotation versions approved and sent; payment verified; booking confirmed; payout to partner.",
  "DataModel": "Google Sheet \"KCM Travel & Tours – Pilot Database\" with tabs for users, partners, applications, tickets, tasks, quotations, payments, bookings, payouts, ratings, messages, activity.",
  "TechStack": "ASP.NET Core 8 MVC exported to static pages on GitHub Pages; Google Apps Script + Google Sheet + Drive backend (v1.7.0); Pricing.gs generated from the site catalogue; one paste file built by scripts/build_backend.py.",
  "Security": "Argon2id + pepper, hashed sessions, throttling, TOTP for privileged roles, permission matrix, no IDOR, optimistic Version column, formula-injection guard, upload magic-byte checks, audit log. Details in docs/SECURITY-AUDIT.md.",
  "Deployment": "Website live on GitHub Pages. Backend 1.7.0 to be pasted and deployed in Apps Script; then set \"Signed by\" on quotations and remove demo data and the test admin.",
  "Testing": "API and Playwright suites in the repo; user guide PDF with screenshots in docs/KCM-User-Guide.pdf.",
  "Handover": "Open: deploy backend 1.7.0, set \"Signed by\", remove demo data and test admin, rebrand the Operations Centre.",
  "Reuse": "The reference build for any booking or service business (tour operators, transport, events, salons): booking form with server pricing, chat assistant, partner portal and ticket-based back office. This is the base the M-Tech business-system-builder method comes from.",
  "Effort": "Several weeks across November and December 2026.",
  "Lessons": "Keep three separate statuses on a ticket (operations, payment, customer); recalculate prices on the server; Apps Script deployments must be updated with New version, never a new deployment."
 },
 {
  "Title": "WIMVA Projects: website and online shop",
  "System": "WIMVA Projects website",
  "Industry": "Construction and metalwork",
  "Version": "Client review",
  "Summary": "Company website and made-to-order shop for WIMVA Projects (Pty) Ltd, Gauteng: aluminium windows and doors, glass balustrades, furniture and cabinetry, welding, building and renovations, patio rooms.\n\n- Live (client review): https://mathonsimm.github.io/WIMVA-PROJECTS-PTY-LTD/\n- Code: https://github.com/MATHONSIMM/WIMVA-PROJECTS-PTY-LTD",
  "Modules": "- Services menu with service pages, project gallery with filters, patio rooms, about, contact.\n- Shop: search, filters and sorting, cart with running total, \"from\" prices for sized products, checkout to WhatsApp with order numbers, customer sign-in page.\n- Floating WhatsApp button, dark mode, installable app.",
  "Roles": "Public visitors and customers (sign-in page prepared; Firebase to be set up). No staff back office yet.",
  "Workflows": "Customer browses, adds to cart, sends the order request to WhatsApp with an order number; WIMVA confirms price and measurements.",
  "DataModel": "Static site; products and prices in the site data. Orders go to WhatsApp until a backend is built.",
  "TechStack": "ASP.NET Core 8 (WimvaWeb) / static HTML on GitHub Pages; contact form via Formspree (to set up); Firebase for customer sign-in (to set up).",
  "Security": "Static hosting; no personal data stored on the site yet.",
  "Deployment": "GitHub Pages from the repo; client reviews on the Pages link.",
  "Testing": "Visual review on desktop and mobile; client review in progress.",
  "Handover": "Open: confirm real prices with Wilfred, confirm contact numbers and name, add held-back photos, set up Firebase and Formspree, build the backend for orders and enquiries.",
  "Reuse": "Template for trade and manufacturing businesses that sell made-to-measure products: gallery plus quote-style shop with WhatsApp checkout.",
  "Effort": "About two weeks (November to December 2026).",
  "Lessons": "Display \"from\" prices until the client confirms; WhatsApp checkout gets a small business selling before payments are integrated."
 },
 {
  "Title": "M-Tech Business Solutions website",
  "System": "M-Tech website",
  "Industry": "Technology and business solutions",
  "Version": "Live",
  "Summary": "Our own public website: services and solutions with inside pages and mega menus, portfolio, pricing (once-off, 24-month subscriptions, care plans), insights, terms and policies, brochure PDF, M-Tech Assist website request flow, \"Proudly trusted by\" client logos, installable app.\n\n- Live: https://mathonsimm.github.io/M-Tech-Business-Solutions/\n- Code: https://github.com/MATHONSIMM/M-Tech-Business-Solutions",
  "Modules": "Home, services, industries, solutions, portfolio (KCM, WIMVA, church, M-Tech Operations Centre), pricing engine, insights articles, contact with POPIA consent, careers, online quotation acceptance page, client portal link.",
  "Roles": "Public visitors; staff go to the Operations Centre.",
  "Workflows": "Visitor requests a website or quote (M-Tech Assist), the request lands in the Operations Centre, becomes a lead, quotation, accepted online, project and invoice.",
  "DataModel": "Content in MTechBS/Data/Content.cs (services, industries, portfolio, pricing, articles); image sizes in Data/PhotoInfo.cs.",
  "TechStack": "ASP.NET Core 8 MVC exported to static pages (scripts/export_static.py), GitHub Pages workflow, CSP headers, self-hosted fonts, WebP images.",
  "Security": "No secrets in code, CSP, anti-forgery, honeypot, rate limits, POPIA consent.",
  "Deployment": "Push to main; the Pages workflow builds, exports and deploys in about a minute.",
  "Testing": "Playwright screen checks; site audit (SEO, performance, accessibility).",
  "Handover": "Open: real phone and WhatsApp numbers, higher-resolution photos, registration name and number in the terms, attorney review of the terms.",
  "Reuse": "The structure (services, industries, portfolio, pricing engine, request flow) suits any agency or consultancy site.",
  "Effort": "Ongoing since November 2026.",
  "Lessons": "Show real work in the portfolio as soon as it exists; client logos and live links build trust faster than copy."
 },
 {
  "Title": "M-Tech Operations Centre",
  "System": "M-Tech Operations Centre",
  "Industry": "Technology and business solutions",
  "Version": "2.1.0",
  "Summary": "The back office we run M-Tech on: website requests, leads, clients, projects and tasks, systems with live status checks, support tickets, quotations accepted online, invoices, payments, 24-month subscriptions and care plans, reports, team and access, client portal, project files in Google Drive, and this knowledge base of system documentation.\n\n- Live: https://mathonsimm.github.io/M-Tech-Business-Solutions/portal/",
  "Modules": "Dashboard; requests (M-Tech Assist); leads with funnel; clients with colours; projects with stages, timeline and calendar; tasks with board; systems with status checks and deployments; System docs (knowledge base); support; quotations with builder and online acceptance; invoices and payments; subscriptions; client portal (projects, files, quotes, invoices, support) shared by link; project files and image previews in Drive; reports; team and access profiles; activity log; settings.",
  "Roles": "Access profiles (roles) with a server-side permission catalogue; a person can hold several; MFA for privileged access.",
  "Workflows": "Request, lead, quotation, online acceptance, project set up automatically (Drive folder, tasks), invoice, payment, system recorded and monitored, support; every finished system is documented in System docs for reuse.",
  "DataModel": "Google Sheet 16jvNrt0y9DktxTyltYN8sIH_VsEwqnyk3j2mNteJHcU: Requests, Leads, Clients, Projects, Tasks, Systems, SystemDocs, Tickets, Quotes, Invoices, Payments, Subscriptions, Files, Users, AccessProfiles, Settings, Counters, Activity, Sessions, Codes.",
  "TechStack": "Google Apps Script + Sheet + Drive; front end in the M-Tech site (frontend/ops-app.src.js); one paste file dist/MTech-Backend.gs; browser demo backend.",
  "Security": "Argon2id, hashed sessions, TOTP, permission catalogue, scoped records, encrypted secrets, client portal links that expire and can be switched off.",
  "Deployment": "Paste MTech-Backend.gs, Save, run setup (adds new tabs such as SystemDocs), Deploy > Manage deployments > pencil > New version. Live exec URL ends in sjn_r.",
  "Testing": "API suite 158 checks plus screen tests (files, calendar, portal, colours, boards, requests, acceptance, profiles).",
  "Handover": "Internal system. Open: Monday summary email (waiting on hosting and own email address), staff accounts.",
  "Reuse": "The engine behind the church system and future client back offices: entities, permissions, boards, calendar, files, portal and demo mode are generic.",
  "Effort": "Ongoing since December 2026.",
  "Lessons": "Build each client system from this engine; document every system here when it ships so the next quote and build start from what we already have."
 }
];

function loadSystemDocs_() {
  const owner = String(prop_('OWNER_EMAIL') || '').toLowerCase();
  let n = 0;
  SYSTEM_DOCS.forEach(d => {
    if (findByName_('SystemDocs', 'Title', d.Title)) return;
    const sys = findByName_('Systems', 'Name', d.System);
    const data = Object.assign({}, d, { SystemID: sys ? sys.SystemID : '', UpdatedBy: owner || 'setup' }); delete data.System;
    seedRow_('systemDocs', data); n++;
  });
  return n;
}

/* ======================= Pricing.gs ======================= */
/**
 * M-Tech pricing engine: client specifications → recommended package, once-off price and monthly option.
 * Pure JavaScript with no Google services, so the same file runs in Apps Script (authoritative, used for
 * every quotation that is saved or emailed) and in the browser (instant answers in the website assistant
 * and the staff quote builder). scripts/build_backend.py copies it to wwwroot/js/pricing-engine.js.
 *
 * Prices come from "M-Tech Business Solutions Pricing & Packages" (Dec 2026); add-on ranges from the
 * Commercial & Pricing Framework. Estimates exclude VAT. The final price is always confirmed in a
 * written proposal. Change prices here, in PRICE_BOOK, and nowhere else.
 */

var PRICE_BOOK = {
  version: '2026-12',
  order: ['starter', 'professional', 'premium', 'custom'],
  tiers: {
    starter: { name: 'M-Tech Starter', price: 6500, from: false, pages: 5, plan: 'M-Tech Launch', monthly: 699, onboarding: 1500, care: 'Basic Care', careMonthly: 349,
      blurb: 'A professional website for a credible online presence: up to 5 pages, WhatsApp and contact form, basic SEO.' },
    professional: { name: 'M-Tech Professional', price: 11500, from: false, pages: 10, plan: 'M-Tech Business', monthly: 1299, onboarding: 2500, care: 'Professional Care', careMonthly: 699,
      blurb: 'A stronger website that brings in enquiries: up to 10 pages, custom design, quote-request forms, portfolio and analytics.' },
    premium: { name: 'M-Tech Premium', price: 18500, from: false, pages: 15, plan: 'M-Tech Growth', monthly: 2299, onboarding: 4500, care: 'Business Care', careMonthly: 1199,
      blurb: 'A distinctive, polished site: up to 15 pages, premium design, interactive sections and a booking or quotation request interface.' },
    custom: { name: 'M-Tech Custom Solutions', price: 25000, from: true, pages: 99, plan: 'M-Tech Enterprise', monthly: 3999, onboarding: null, care: 'Advanced Systems Care', careMonthly: 1999,
      blurb: 'A tailored website or business system with specialised features and integrations, scoped after a discovery call.' },
  },
  /** Once-off add-ons: [low, high] from the framework; estimates use the middle, rounded to R500. */
  addons: {
    booking: { name: 'Online booking integration', range: [2500, 6000] },
    payments: { name: 'Payment gateway integration (online payments)', range: [2500, 5000] },
    portal: { name: 'Customer portal (client sign-in)', range: [5000, 12000] },
    admin: { name: 'Admin portal with lead tracking and dashboard', range: [6000, 15000] },
    reporting: { name: 'Advanced reporting dashboard', range: [6000, 15000] },
    chatbot: { name: 'AI chatbot integration', range: [5000, 12000] },
    waAuto: { name: 'WhatsApp automation', range: [4000, 10000] },
    quoteSystem: { name: 'Advanced quotation system', range: [4000, 8000] },
    email: { name: 'Business email set-up', range: [500, 1000] },
  },
  /** Features a monthly plan already includes (no extra once-off charge on a subscription). */
  planIncludes: {
    'M-Tech Launch': [],
    'M-Tech Business': ['quoteForm'],
    'M-Tech Growth': ['quoteForm', 'admin', 'reporting', 'booking'],
    'M-Tech Enterprise': ['quoteForm', 'admin', 'reporting', 'booking', 'portal', 'integrations', 'payments', 'quoteSystem'],
  },
  termMonths: 24,
  schedule: [['Deposit to book and start', 50], ['At the agreed development milestone', 30], ['Before final handover', 20]],
};

/** What the questions and the free-text reader understand. Labels are shown to clients and staff. */
var SPEC_OPTIONS = {
  need: [['new', 'A new website'], ['redesign', 'Redo my current website'], ['web+system', 'Website and a business system'], ['system', 'A business system only'], ['unsure', 'Not sure yet']],
  pages: [[5, 'Up to 5 pages'], [10, '6 to 10 pages'], [15, '11 to 15 pages'], [20, 'More than 15 pages']],
  design: [['simple', 'Simple and clean'], ['custom', 'Custom, matched to my brand'], ['premium', 'Premium, stand-out design']],
  features: [['quoteForm', 'Quote or enquiry forms'], ['gallery', 'Gallery or portfolio'], ['booking', 'Online bookings'], ['shop', 'Sell online (shop and payments)'],
    ['portal', 'Customer sign-in area'], ['admin', 'Staff admin, lead tracking and dashboard'], ['reporting', 'Reports and dashboards'], ['chatbot', 'AI chatbot'],
    ['waAuto', 'WhatsApp automation'], ['quoteSystem', 'Quotation system for my staff'], ['integrations', 'Connect to other software'], ['email', 'Business email addresses'], ['blog', 'News or blog']],
  timeline: [['asap', 'As soon as possible'], ['1-2m', 'In the next 1 to 2 months'], ['flexible', 'Flexible']],
};

function round500_(n) { return Math.round(n / 500) * 500; }
function tierIndex_(t) { return PRICE_BOOK.order.indexOf(t); }
function maxTier_(a, b) { return tierIndex_(b) > tierIndex_(a) ? b : a; }
function pagesLabel_(n) { return labelOf_(SPEC_OPTIONS.pages, n) === String(n) ? n + (n === 1 ? ' page' : ' pages') : labelOf_(SPEC_OPTIONS.pages, n); }
function labelOf_(list, v) { for (var i = 0; i < list.length; i++) if (String(list[i][0]) === String(v)) return list[i][1]; return String(v || ''); }

/** Cleans a spec from any source (form, chat, AI) so only known values are used. */
function normaliseSpec_(s) {
  s = s || {};
  var pick = function (list, v, def) { for (var i = 0; i < list.length; i++) if (String(list[i][0]) === String(v)) return list[i][0]; return def; };
  var feats = (Array.isArray(s.features) ? s.features : String(s.features || '').split(',')).map(function (f) { return String(f).trim(); });
  var known = SPEC_OPTIONS.features.map(function (f) { return f[0]; });
  return {
    need: pick(SPEC_OPTIONS.need, s.need, 'new'),
    industry: String(s.industry || '').replace(/[<>=+@]/g, '').slice(0, 60),
    pages: Number(s.pages) > 0 ? Math.min(200, Math.round(Number(s.pages))) : 5,
    design: pick(SPEC_OPTIONS.design, s.design, 'custom'),
    features: known.filter(function (k) { return feats.indexOf(k) !== -1; }),
    timeline: pick(SPEC_OPTIONS.timeline, s.timeline, 'flexible'),
    notes: String(s.notes || '').replace(/[<>]/g, '').slice(0, 1500),
  };
}

/**
 * The quote. Returns the recommended package with the reasons, the once-off option (lines, total, payment
 * schedule, suggested care plan) and the 24-month subscription option (plan, monthly fee, upfront amount).
 */
function estimateQuote_(input) {
  var s = normaliseSpec_(input), P = PRICE_BOOK, has = function (f) { return s.features.indexOf(f) !== -1; };
  var tier = 'starter', why = [];
  var bump = function (t, reason) { if (tierIndex_(t) > tierIndex_(tier)) { tier = t; } why.push(reason); };
  if (s.pages > 15) bump('custom', 'more than 15 pages'); else if (s.pages > 10) bump('premium', 'up to 15 pages'); else if (s.pages > 5) bump('professional', 'up to 10 pages');
  if (s.design === 'premium') bump('premium', 'a premium, stand-out design'); else if (s.design === 'custom') bump('professional', 'a custom design matched to your brand');
  if (has('quoteForm') || has('gallery') || has('blog')) bump('professional', 'enquiry forms, portfolio or news sections');
  if (has('shop')) bump('premium', 'selling online');
  if (has('admin')) bump('premium', 'a staff admin area');
  if (s.need === 'web+system' || s.need === 'system' || has('integrations')) bump('custom', s.need === 'system' ? 'a business system' : has('integrations') ? 'connections to other software' : 'a website plus a business system');
  if (!why.length) why.push('a simple, professional presence');
  var T = P.tiers[tier];

  var addonLine = function (id) { var a = P.addons[id]; return { id: id, name: a.name, low: a.range[0], high: a.range[1], price: round500_((a.range[0] + a.range[1]) / 2) }; };
  var custom = tier === 'custom';
  var once = [];
  if (has('booking') && tierIndex_(tier) < tierIndex_('premium')) once.push(addonLine('booking'));
  if (has('shop')) once.push(addonLine('payments'));
  if (has('portal') && !custom) once.push(addonLine('portal'));
  if (has('admin') && !custom) once.push(addonLine('admin'));
  if (has('reporting') && !has('admin') && !custom) once.push(addonLine('reporting'));
  if (has('quoteSystem') && !custom) once.push(addonLine('quoteSystem'));
  if (has('chatbot')) once.push(addonLine('chatbot'));
  if (has('waAuto')) once.push(addonLine('waAuto'));
  if (has('email')) once.push(addonLine('email'));
  var addSum = once.reduce(function (t, a) { return t + a.price; }, 0);
  var total = T.price + addSum;

  // monthly plan: same level, but a staff admin area needs at least Growth; systems need Enterprise
  var planTier = tier;
  if (has('admin') && tierIndex_(planTier) < tierIndex_('premium')) planTier = 'premium';
  var PT = P.tiers[planTier];
  var incl = P.planIncludes[PT.plan] || [];
  var subAdd = [];
  ['booking', 'payments', 'portal', 'admin', 'reporting', 'quoteSystem', 'chatbot', 'waAuto', 'email'].forEach(function (id) {
    var feature = id === 'payments' ? 'shop' : id;
    if (!has(feature)) return;
    if (id === 'reporting' && has('admin')) return;
    if (incl.indexOf(id) !== -1 || (id === 'payments' && incl.indexOf('payments') !== -1)) return;
    if (id === 'booking' && tierIndex_(planTier) >= tierIndex_('premium')) return;
    subAdd.push(addonLine(id));
  });
  var subAddSum = subAdd.reduce(function (t, a) { return t + a.price; }, 0);

  var linesOnce = [{ d: T.name + (T.from ? ' (from)' : '') + ': ' + T.blurb, q: 1, p: T.price }].concat(once.map(function (a) { return { d: a.name, q: 1, p: a.price }; }));
  var linesSub = (PT.onboarding ? [{ d: 'Onboarding fee: ' + PT.plan + ' (once-off)', q: 1, p: PT.onboarding }] : []).concat(subAdd.map(function (a) { return { d: a.name + ' (once-off)', q: 1, p: a.price }; }));
  var careTier = P.tiers[tier];
  return {
    spec: s, priceBook: P.version, tier: tier, packageName: T.name, from: !!T.from, reasons: why, blurb: T.blurb,
    onceOff: { base: T.price, addons: once, total: total, from: !!T.from || custom, lines: linesOnce,
      schedule: P.schedule.map(function (x) { return { label: x[0] + ' (' + x[1] + '%)', pct: x[1], amount: Math.round(total * x[1]) / 100 }; }),
      care: { name: careTier.care, monthly: careTier.careMonthly, from: tier === 'custom' } },
    subscription: { plan: PT.plan, monthly: PT.monthly, monthlyFrom: planTier === 'custom', onboarding: PT.onboarding, addons: subAdd,
      upfront: PT.onboarding === null ? null : PT.onboarding + subAddSum, upfrontFrom: planTier === 'custom', termMonths: P.termMonths, lines: linesSub,
      includes: incl.map(function (f) { return labelOf_(SPEC_OPTIONS.features, f); }) },
    needsDiscovery: custom || s.need === 'unsure',
  };
}

/** Reads a typed description ("a 12 page site with bookings and a shop") into spec fields. Free, no AI needed. */
function parseSpecText_(text) {
  var t = ' ' + String(text || '').toLowerCase() + ' ', out = { features: [] };
  var f = function (id) { if (out.features.indexOf(id) === -1) out.features.push(id); };
  var m = /(\d{1,3})\s*(?:-|to)?\s*(?:\d{1,3}\s*)?(?:pages?|page site|page website)/.exec(t);
  if (m) out.pages = Number(m[1]);
  if (/redesign|revamp|redo|update my (current |existing )?(web)?site|existing (web)?site|new look/.test(t)) out.need = 'redesign';
  if (/(system|software|app\b|application|operations|crm|erp|back ?office|manage (my|our) (staff|jobs|clients|stock))/.test(t)) out.need = /(web)?site/.test(t) ? 'web+system' : 'system';
  if (/premium|luxury|high[- ]end|stand ?out|award|wow/.test(t)) out.design = 'premium'; else if (/simple|basic|clean|cheap|one page|landing page/.test(t)) out.design = 'simple'; else if (/brand|custom design|unique/.test(t)) out.design = 'custom';
  if (/quot(e|ation) (request|form)|enquir|inquir|contact form|request a quote/.test(t)) f('quoteForm');
  if (/gallery|portfolio|photos of (my|our) work|projects page/.test(t)) f('gallery');
  if (/book(ing)?s?\b|appointment|reservation|schedul/.test(t)) f('booking');
  if (/shop|e-?commerce|sell (online|products)|online store|cart|checkout|payments? online|accept payments/.test(t)) f('shop');
  if (/portal|log ?in|sign ?in|client area|customer account|members/.test(t)) f('portal');
  if (/admin|dashboard|lead tracking|track (leads|jobs|orders)|staff area|manage leads/.test(t)) f('admin');
  if (/report/.test(t)) f('reporting');
  if (/chat ?bot|\bai\b|artificial intelligence|virtual assistant/.test(t)) f('chatbot');
  if (/whatsapp (automation|bot|auto)|auto(matic)? (whatsapp|replies)/.test(t)) f('waAuto');
  if (/quotation system|generate quotes|quote builder/.test(t)) f('quoteSystem');
  if (/integrat|connect (to|with)|sync|api\b|xero|sage|quickbooks|pastel/.test(t)) f('integrations');
  if (/business email|email address|@ ?my domain|company email/.test(t)) f('email');
  if (/blog|news|articles/.test(t)) f('blog');
  var inds = [['construction', /construct|build(er|ing)|renovat|plumb|electric|roof|aluminium|weld/], ['travel', /travel|tour|safari|lodge|guest ?house|b&b|accommodation/],
    ['retail', /retail|shop|store|boutique|clothing/], ['hospitality', /restaurant|cafe|catering|hotel|events?\b/], ['professional services', /account|law|legal|consult|agency|insurance|finance/],
    ['healthcare', /clinic|doctor|dental|dentist|medical|health|pharmacy|physio/], ['beauty', /salon|beauty|spa|barber|nails/], ['education', /school|tutor|academy|training|college/]];
  for (var i = 0; i < inds.length; i++) if (inds[i][1].test(t)) { out.industry = inds[i][0]; break; }
  if (/asap|urgent|this week|next week|as soon as/.test(t)) out.timeline = 'asap';
  return out;
}

/** Plain-text summary used in WhatsApp messages and emails. */
function quoteSummaryText_(q, choice) {
  var R = function (n) { return 'R ' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  var o = q.onceOff, s = q.subscription, lines = [];
  lines.push('Recommended: ' + q.packageName);
  lines.push('Once-off: ' + (o.from ? 'from ' : '') + R(o.total) + ' (50% deposit ' + R(o.schedule[0].amount) + ')');
  lines.push('Monthly: ' + (s.monthlyFrom ? 'from ' : '') + R(s.monthly) + '/month for ' + s.termMonths + ' months' + (s.upfront !== null ? ' + ' + R(s.upfront) + ' once-off onboarding' : ' + onboarding confirmed after discovery'));
  if (choice) lines.push('Preferred option: ' + (choice === 'subscription' ? 'Monthly subscription' : 'Once-off'));
  return lines.join('\n');
}

if (typeof module !== 'undefined') module.exports = { PRICE_BOOK: PRICE_BOOK, SPEC_OPTIONS: SPEC_OPTIONS, estimateQuote_: estimateQuote_, parseSpecText_: parseSpecText_, normaliseSpec_: normaliseSpec_, quoteSummaryText_: quoteSummaryText_ };

/* ======================= Advisor.gs ======================= */
/**
 * M-Tech Assist (website) and the staff quote builder.
 *
 *  advisorParse  (public)  typed description → specification fields. Free keyword reader by default; if the Script
 *                          Property ANTHROPIC_API_KEY is set, Claude reads the text instead (it only fills in fields;
 *                          it never sets prices).
 *  advisorQuote  (public)  specification + contact details → prospect client, lead and quotation (prices from the
 *                          pricing engine in Pricing.gs), the quotation emailed to the client with its reference
 *                          number, and a notification emailed to M-Tech.
 *  estimate      (staff)   specification → both options, for the quote builder screen.
 *  quoteFromSpec (staff)   specification → draft quotation(s) for a client.
 *  sendQuote     (staff)   emails a quotation (with PDF) to the client and marks it sent.
 */

/* ---------- quotation email ---------- */

function R_(n) { return 'R ' + Number(n || 0).toFixed(2).replace(/\.00$/, '').replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
function waNumber_() { return String(setting_('whatsapp_number') || '').replace(/\D/g, ''); }

/** HTML quotation used for the email body and the PDF. q = quote row (view), client = client row (view), est = engine result or null. */
function quoteHtml_(q, client, est, link) {
  const v = k => esc_(setting_(k));
  const lines = (q.Lines || []).map(l => `<tr><td style="padding:8px 10px;border-bottom:1px solid #e2e8f0">${esc_(l.d)}</td><td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:right">${esc_(l.q)}</td><td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:right">${R_(l.p)}</td><td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:right">${R_(l.q * l.p)}</td></tr>`).join('');
  const sub = String(q.Option) === 'Subscription';
  const vatRow = Number(q.VatRate) ? `<tr><td colspan="3" style="padding:6px 10px;text-align:right">VAT ${q.VatRate}%</td><td style="padding:6px 10px;text-align:right">${R_(q.Vat)}</td></tr>` : '';
  let terms = '';
  if (sub) {
    terms = `<p style="margin:14px 0 0"><b>Monthly subscription:</b> ${R_(q.Monthly)} per month for 24 months after go-live, billed monthly in advance (debit order preferred). The amount above is payable once-off before work starts. When all 24 months are paid, the website deliverables made for you become yours.</p>`;
  } else {
    const t = Number(q.Total) || 0;
    terms = `<p style="margin:14px 0 0"><b>Payment schedule:</b> 50% deposit ${R_(t * .5)} to book and start · 30% ${R_(t * .3)} at the agreed development milestone · 20% ${R_(t * .2)} before final handover.</p>`;
  }
  let alt = '';
  if (est) {
    const o = est.onceOff, s = est.subscription;
    alt = `<div style="margin-top:18px;padding:14px 16px;border-radius:10px;background:#f1f5fb"><b style="display:block;margin-bottom:6px">Your options for ${esc_(est.packageName)}</b>` +
      `Once-off: ${o.from ? 'from ' : ''}<b>${R_(o.total)}</b> excl. VAT, paid 50% / 30% / 20%.${o.care ? ' Optional ' + esc_(o.care.name) + ' ' + (o.care.from ? 'from ' : '') + R_(o.care.monthly) + '/month.' : ''}<br>` +
      `Monthly: ${s.monthlyFrom ? 'from ' : ''}<b>${R_(s.monthly)} per month</b> for 24 months${s.upfront !== null ? ' + ' + R_(s.upfront) + ' once-off onboarding' : ' + onboarding confirmed after a discovery call'} (${esc_(s.plan)}).</div>`;
  }
  const wa = waNumber_();
  const contact = [setting_('company_email') ? v('company_email') : '', setting_('company_phone') ? v('company_phone') : '', wa ? 'WhatsApp +' + esc_(wa) : ''].filter(Boolean).join(' · ');
  return `<div style="font-family:Arial,sans-serif;color:#0f172a;font-size:14px;line-height:1.55;max-width:680px">
    <table style="width:100%;border-collapse:collapse;border-bottom:3px solid #1d4ed8;margin-bottom:16px"><tr>
      <td style="padding-bottom:12px"><b style="font-size:18px">${v('company_name')}</b><br><span style="color:#64748b;font-size:12px">${esc_([setting_('company_reg') ? 'Reg ' + setting_('company_reg') : '', setting_('company_vat_no') ? 'VAT ' + setting_('company_vat_no') : '', setting_('company_address')].filter(Boolean).join(' · '))}</span></td>
      <td style="padding-bottom:12px;text-align:right"><b style="font-size:22px;color:#1d4ed8">Quotation</b><br>No. <b>${esc_(q.QuoteID)}</b><br><span style="font-size:12px">Date ${esc_(ymd_(q.Created) || ymd_(new Date()))} · valid until ${esc_(q.ValidUntil)}</span></td></tr></table>
    <p style="margin:0 0 12px">Prepared for <b>${esc_(client ? client.Name : '')}</b>${client && client.ContactPerson && client.ContactPerson !== client.Name ? ' (' + esc_(client.ContactPerson) + ')' : ''}<br>${esc_(String(q.Title || ''))}</p>
    <table style="width:100%;border-collapse:collapse"><thead><tr style="background:#0f172a;color:#fff"><th style="text-align:left;padding:8px 10px">Description</th><th style="padding:8px 10px;text-align:right">Qty</th><th style="padding:8px 10px;text-align:right">Unit price</th><th style="padding:8px 10px;text-align:right">Amount</th></tr></thead>
      <tbody>${lines}</tbody>
      <tfoot><tr><td colspan="3" style="padding:6px 10px;text-align:right">Subtotal</td><td style="padding:6px 10px;text-align:right">${R_(q.Subtotal)}</td></tr>${vatRow}
      <tr><td colspan="3" style="padding:8px 10px;text-align:right;font-weight:bold;border-top:2px solid #0f172a">${sub ? 'Once-off amount' : 'Total'}${Number(q.VatRate) ? '' : ' (no VAT charged)'}</td><td style="padding:8px 10px;text-align:right;font-weight:bold;border-top:2px solid #0f172a">${R_(q.Total)}</td></tr></tfoot></table>
    ${terms}${alt}
    ${q.Notes ? '<p style="margin:14px 0 0;white-space:pre-wrap">' + esc_(String(q.Notes)) + '</p>' : ''}
    ${link ? `<p style="margin:20px 0 6px"><a href="${esc_(link)}" style="display:inline-block;background:#1d4ed8;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:8px">View and accept this quotation online</a></p><p style="margin:0;font-size:12px;color:#64748b">Or open: ${esc_(link)}</p>` : ''}
    <p style="margin:18px 0 0">${link ? 'You can also accept by replying to this email' : 'To accept, reply to this email'}${wa ? ' or WhatsApp us on +' + esc_(wa) : ''} with your quotation number <b>${esc_(q.QuoteID)}</b>. Prices are estimates from our current price list; your final scope and price are confirmed in a written proposal before work starts.</p>
    <p style="margin:14px 0 0;font-size:12px;color:#64748b">${esc_(setting_('document_footer'))} Terms and conditions: ${esc_(setting_('terms_url'))}<br>${contact}</p></div>`;
}

function mailQuote_(q, client, est, to) {
  if (!to) return false;
  let link = ''; try { link = acceptLink_(q.QuoteID); } catch (e) { link = ''; }
  const html = quoteHtml_(q, client, est, link);
  const pdfHtml = quoteHtml_(q, client, est, '');
  let attachments;
  try { if (typeof BROWSER_DEMO_ === 'undefined' || !BROWSER_DEMO_) attachments = [Utilities.newBlob('<html><body>' + pdfHtml + '</body></html>', 'text/html', q.QuoteID + '.html').getAs('application/pdf').setName('M-Tech quotation ' + q.QuoteID + '.pdf')]; } catch (e) { attachments = undefined; }
  return sendMail_(to, 'Your M-Tech quotation ' + q.QuoteID, `<p>Hello ${esc_(String((client && client.ContactPerson) || (client && client.Name) || '').split(' ')[0])},</p><p>Thank you for your interest in ${esc_(setting_('company_name'))}. Your quotation is below${attachments ? ' and attached as a PDF' : ''}. Your reference number is <b>${esc_(q.QuoteID)}</b>.</p>` + html,
    { attachments, raw: true, replyTo: setting_('company_email') || undefined });
}

/** People who are told about new assistant quotes: the notify_email setting (default: the owner) plus staff who handle leads. */
function notifyList_() {
  const list = String(setting_('notify_email') || prop_('OWNER_EMAIL') || '').split(/[,;\s]+/).map(e => e.trim().toLowerCase()).filter(e => /@/.test(e));
  readTable_('Users').forEach(u => { if (u.Status !== 'disabled' && isStaff_(u) && can_(u, 'leads.view') && !/\.test$/.test(u.Email) && list.indexOf(u.Email) === -1) list.push(u.Email); });
  return list;
}

/* ---------- writing records without a session (website) ---------- */

function writeRow_(entity, data) {
  const e = entity_(entity);
  const now = new Date();
  return withLock_(() => {
    const id = nextId_(e.prefix);
    sheet_(e.tab).appendRow(TABS[e.tab].map(h => (h === e.id ? id : h === 'Created' || h === 'Updated' ? now : data[h] !== undefined ? data[h] : '')));
    return id;
  });
}
function quoteTotals_(lines) {
  const rate = vatRate_(), sub = linesTotal_(lines), vat = Math.round(sub * rate) / 100;
  return { Subtotal: sub, VatRate: rate, Vat: vat, Total: Math.round((sub + vat) * 100) / 100 };
}
const NEED_SERVICE = { new: 'Website Development', redesign: 'Website Development', 'web+system': 'Software & Business Systems', system: 'Software & Business Systems', unsure: 'Other' };

function specText_(s) {
  return ['Need: ' + labelOf_(SPEC_OPTIONS.need, s.need), s.industry ? 'Industry: ' + s.industry : '', 'Pages: ' + pagesLabel_(s.pages), 'Design: ' + labelOf_(SPEC_OPTIONS.design, s.design),
    'Features: ' + (s.features.length ? s.features.map(f => labelOf_(SPEC_OPTIONS.features, f)).join(', ') : 'none extra'), 'Timeline: ' + labelOf_(SPEC_OPTIONS.timeline, s.timeline), s.notes ? 'Notes: ' + s.notes : ''].filter(Boolean).join('\n');
}

/* ---------- public: website assistant ---------- */

function advisorParse_(b) {
  publicRateLimit_();
  const text = String(b.text || '').trim().slice(0, 1200);
  if (!text) return { mode: 'local', spec: {} };
  const key = prop_('ANTHROPIC_API_KEY');
  if (!key || (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_)) return { mode: 'local', spec: parseSpecText_(text) };
  try {
    const system = 'You turn a South African small-business owner\'s description of the website or system they want into JSON. Reply with ONLY a JSON object with these optional keys: ' +
      'need (one of: ' + SPEC_OPTIONS.need.map(x => x[0]).join(', ') + '), industry (short text), pages (number), design (one of: ' + SPEC_OPTIONS.design.map(x => x[0]).join(', ') + '), ' +
      'features (array, from: ' + SPEC_OPTIONS.features.map(x => x[0]).join(', ') + '), timeline (one of: ' + SPEC_OPTIONS.timeline.map(x => x[0]).join(', ') + '), notes (one short sentence of anything else). ' +
      'Only include what the text says or clearly implies. Never include prices.';
    const res = UrlFetchApp.fetch('https://api.anthropic.com/v1/messages', { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      payload: JSON.stringify({ model: prop_('ASSISTANT_MODEL') || 'claude-haiku-5-5', max_tokens: 400, temperature: 0, system, messages: [{ role: 'user', content: text }] }) });
    if (res.getResponseCode() !== 200) throw new Error('ai ' + res.getResponseCode());
    const out = JSON.parse(res.getContentText());
    const raw = (out.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
    const json = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
    const local = parseSpecText_(text);
    const merged = Object.assign({}, local, json, { features: Array.from(new Set([].concat(local.features || [], json.features || []))) });
    return { mode: 'ai', spec: merged };
  } catch (e) {
    console.error('advisorParse AI', e);
    return { mode: 'local', spec: parseSpecText_(text) };
  }
}

/**
 * Every request from the assistant lands in the system first (Requests inbox + lead + quotation), whichever way the
 * client wants it: by email, on WhatsApp, or both. Only then is the email sent / the WhatsApp link handed back.
 */
function advisorQuote_(b) {
  if (b.website || b.company_site) return { quoteId: 'Q-0000', requestId: 'REQ-0000', summary: '' }; // honeypot
  publicRateLimit_();
  const channel = b.channel === 'whatsapp' ? 'WhatsApp' : b.channel === 'both' ? 'Email and WhatsApp' : 'Email';
  const name = safe_(b.name, 80), email = String(b.email || '').trim() ? cleanEmail_(b.email) : '';
  const phoneRaw = String(b.phone || '').replace(/[^\d+ ()-]/g, '').slice(0, 25);
  if (name.replace(/^'/, '').length < 2) throw userError_('Please enter your name.');
  if (channel !== 'WhatsApp' && !email) throw userError_('Please enter your email address so we can send your quotation.');
  if (channel === 'WhatsApp' && phoneRaw.replace(/\D/g, '').length < 9) throw userError_('Please enter your WhatsApp number so we can reply to you.');
  if (!b.consent) throw userError_('Please agree to the terms and to us contacting you about this quotation.');
  const phone = phoneRaw ? "'" + phoneRaw : '';
  const company = safe_(b.company, 120);
  const choice = b.choice === 'subscription' ? 'subscription' : 'onceoff';
  const est = estimateQuote_(b.spec || {});
  const spec = est.spec;
  const sub = choice === 'subscription';
  const plainName = name.replace(/^'/, ''), plainCompany = company.replace(/^'/, '');
  // client: reuse by email (or phone when there is no email), otherwise a new prospect
  const digits = phoneRaw.replace(/\D/g, '').slice(-9);
  let client = readTable_('Clients').find(c => (email && String(c.Email).toLowerCase() === email) || (!email && digits && String(c.Phone).replace(/\D/g, '').slice(-9) === digits));
  const clientId = client ? client.ClientID : writeRow_('clients', { Name: plainCompany ? company : name, ContactPerson: name, Email: email, Phone: phone, Industry: safe_(spec.industry, 80), Status: 'Prospect', Notes: 'Created by M-Tech Assist on the website.' });
  client = readTable_('Clients').find(c => c.ClientID === clientId);
  const lines = sub ? est.subscription.lines : est.onceOff.lines;
  const summary = quoteSummaryText_(est, choice);
  const leadId = writeRow_('leads', { Name: name, Company: company, Email: email, Phone: phone, Service: NEED_SERVICE[spec.need] || 'Other', Source: 'Website', Stage: 'Proposal sent',
    Value: est.onceOff.total, Message: 'From M-Tech Assist (website), wants it by ' + channel + '.\n' + summary + '\n\n' + specText_(spec), ClientID: clientId, NextAction: 'Confirm the assistant quotation with the client', NextDate: ymd_(new Date(Date.now() + 86400000)) });
  const totals = quoteTotals_(lines);
  const validDays = Number(setting_('quote_valid_days')) || 30;
  const quoteId = writeRow_('quotes', Object.assign({ ClientID: clientId, LeadID: leadId, Title: est.packageName + (sub ? ': monthly subscription (' + est.subscription.plan + ')' : ': once-off'), Lines: JSON.stringify(lines),
    Status: email ? 'Sent' : 'Draft', ValidUntil: ymd_(new Date(Date.now() + validDays * 86400000)), CreatedBy: 'M-Tech Assist', Option: sub ? 'Subscription' : 'Once-off', Monthly: sub ? est.subscription.monthly : '',
    Spec: JSON.stringify(spec), Notes: est.needsDiscovery ? 'This is a starting estimate. We will confirm the full scope and price after a short discovery call.' : '' }, totals));
  const requestId = writeRow_('requests', { Channel: channel, Name: name, Company: company, Email: email, Phone: phone, Industry: safe_(spec.industry, 80), Package: est.packageName,
    Option: sub ? 'Subscription' : 'Once-off', OnceOff: est.onceOff.total, Monthly: est.subscription.monthly, Upfront: est.subscription.upfront === null ? '' : est.subscription.upfront,
    Spec: JSON.stringify(spec), Message: spec.notes ? safe_(spec.notes, 1500) : '', QuoteID: quoteId, LeadID: leadId, ClientID: clientId, Status: 'New',
    NextAction: 'Confirm the quotation with the client', NextDate: ymd_(new Date(Date.now() + 86400000)) });
  log_('website', 'request_received', requestId, plainName + ': ' + est.packageName + ', ' + (sub ? 'monthly' : 'once-off') + ', by ' + channel + ' (quote ' + quoteId + ')');
  const q = view_('quotes', findRow_(entity_('quotes'), quoteId));
  const sent = email ? mailQuote_(q, view_('clients', client), est, email) : false;
  if (sent) log_('website', 'quote_emailed', quoteId, 'to ' + email);
  const notify = notifyList_();
  if (notify.length) sendMail_(notify.join(','), 'New website request ' + requestId + ': ' + plainName + (plainCompany ? ' (' + plainCompany + ')' : '') + ' via ' + channel,
    `<p><b>${esc_(name)}</b> built a quotation with M-Tech Assist and wants it by <b>${esc_(channel)}</b>.</p><p>${email ? 'Email: ' + esc_(email) + '<br>' : ''}${phoneRaw ? 'Phone / WhatsApp: ' + esc_(phoneRaw) : ''}</p>` +
    `<p style="white-space:pre-wrap">${esc_(summary)}\n\n${esc_(specText_(spec))}</p>${siteLink_('/portal/#/requests/' + requestId, 'Open the request')}`, email ? { replyTo: email } : {});
  const wa = waNumber_();
  const waText = 'Hi M-Tech, I built a quotation with M-Tech Assist.\nRequest: ' + requestId + ' (quote ' + quoteId + ')\nName: ' + plainName + (plainCompany ? '\nCompany: ' + plainCompany : '') + '\n' + summary;
  return { requestId, quoteId, leadId, emailed: !!sent, channel, summary, whatsapp: wa ? 'https://wa.me/' + wa + '?text=' + encodeURIComponent(waText) : '', phone: setting_('company_phone') };
}

/* ---------- staff: website requests inbox ---------- */

function patchRow_(e, id, data) {
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === id);
    if (idx < 1) throw userError_('That record no longer exists.', 'notfound');
    const h = TABS[e.tab];
    Object.keys(data).forEach(k => { const c = h.indexOf(k); if (c !== -1) sh.getRange(idx + 1, c + 1).setValue(data[k]); });
    const u = h.indexOf('Updated'); if (u !== -1) sh.getRange(idx + 1, u + 1).setValue(new Date());
  });
}

/** A note on the request's timeline (a call with the client, what was agreed, ...). */
function requestNote_(b) {
  const user = requirePerm_(b.token, 'leads.edit');
  const e = entity_('requests'), r = mustFind_(e, b.id);
  const note = String(b.note || '').trim().slice(0, 2000);
  if (note.length < 2) throw userError_('Type a note first.');
  const patch = {};
  if (b.status && REQ_STATUSES.indexOf(b.status) !== -1 && b.status !== r.Status) patch.Status = b.status;
  if (r.Status === 'New' && !patch.Status) patch.Status = 'In discussion';
  if (!r.Owner) patch.Owner = user.Email;
  patchRow_(e, r.RequestID, patch);
  log_(user.Email, 'note', r.RequestID, note.replace(/^[=+\-@]/, "'$&"));
  if (patch.Status) log_(user.Email, 'request_status', r.RequestID, r.Status + ' → ' + patch.Status);
  return { ok: true, status: patch.Status || r.Status };
}

/** Staff checked the request: mark it confirmed, take ownership, optionally email the client the (latest) quotation. */
function requestConfirm_(b) {
  const user = requirePerm_(b.token, 'leads.edit');
  const e = entity_('requests'), r = mustFind_(e, b.id);
  patchRow_(e, r.RequestID, { Status: 'Confirmed', Owner: r.Owner || user.Email, NextAction: 'Agree the scope and send the agreement', NextDate: ymd_(new Date(Date.now() + 2 * 86400000)) });
  log_(user.Email, 'request_confirmed', r.RequestID, b.note ? String(b.note).slice(0, 500) : 'Quotation checked and confirmed');
  let emailed = '';
  if (b.email) {
    if (!can_(user, 'quotes.approve')) throw userError_('Confirmed. You need approval rights to email the quotation.');
    if (!r.QuoteID) throw userError_('Confirmed, but there is no quotation linked to email.');
    emailed = sendQuote_({ token: b.token, id: r.QuoteID, to: r.Email || undefined }).to;
  }
  if (r.LeadID) { try { const l = findRow_(entity_('leads'), r.LeadID); if (l && ['New', 'Contacted', 'Discovery call'].indexOf(l.Stage) !== -1) writeCell_(entity_('leads'), r.LeadID, 'Stage', 'Proposal sent'); } catch (x) { /* lead removed */ } }
  return { ok: true, emailed };
}

/** Request outcome: accepted (lead won) or declined (lead lost). */
function requestClose_(b) {
  const user = requirePerm_(b.token, 'leads.edit');
  const e = entity_('requests'), r = mustFind_(e, b.id);
  const won = b.outcome === 'accepted';
  patchRow_(e, r.RequestID, { Status: won ? 'Accepted' : 'Declined', NextAction: '', NextDate: '' });
  log_(user.Email, won ? 'request_accepted' : 'request_declined', r.RequestID, String(b.note || '').slice(0, 500));
  if (r.QuoteID) { try { const q = findRow_(entity_('quotes'), r.QuoteID); if (q && q.Status !== (won ? 'Accepted' : 'Declined')) setQuoteStatus_({ token: b.token, id: r.QuoteID, status: won ? 'Accepted' : 'Declined' }); } catch (x) { /* no permission or quote gone: request still closed */ } }
  if (r.LeadID && !won) { try { writeCell_(entity_('leads'), r.LeadID, 'Stage', 'Lost'); } catch (x) { /* lead removed */ } }
  return { ok: true };
}

/* ---------- staff: quote builder ---------- */

function estimateAction_(b) {
  requirePerm_(b.token, 'quotes.view');
  return estimateQuote_(b.spec || {});
}

function quoteFromSpec_(b) {
  const user = requirePerm_(b.token, 'quotes.edit');
  if (b.requestId) { const rq = mustFind_(entity_('requests'), b.requestId); b.clientId = b.clientId || rq.ClientID; b.leadId = b.leadId || rq.LeadID; }
  const est = estimateQuote_(b.spec || {});
  const opts = b.option === 'both' ? ['onceoff', 'subscription'] : [b.option === 'subscription' ? 'subscription' : 'onceoff'];
  const ids = opts.map(o => {
    const sub = o === 'subscription';
    const r = saveRecord_({ token: b.token, entity: 'quotes', data: { ClientID: b.clientId, LeadID: b.leadId || '', ProjectID: b.projectId || '',
      Title: safe_(b.title || '', 120).replace(/^'/, '') || (est.packageName + (sub ? ': monthly subscription (' + est.subscription.plan + ')' : ': once-off')),
      Lines: sub ? est.subscription.lines : est.onceOff.lines, Option: sub ? 'Subscription' : 'Once-off', Monthly: sub ? est.subscription.monthly : '', Spec: JSON.stringify(est.spec),
      Notes: est.needsDiscovery ? 'This is a starting estimate. We will confirm the full scope and price after a short discovery call.' : '' } });
    return r.id;
  });
  log_(user.Email, 'quote_builder', ids.join(', '), est.packageName);
  if (b.requestId) {
    const re = entity_('requests'), rq = mustFind_(re, b.requestId);
    const subFirst = opts[0] === 'subscription';
    patchRow_(re, rq.RequestID, { QuoteID: ids[0], Package: est.packageName, Option: subFirst ? 'Subscription' : 'Once-off', OnceOff: est.onceOff.total, Monthly: est.subscription.monthly,
      Upfront: est.subscription.upfront === null ? '' : est.subscription.upfront, Spec: JSON.stringify(est.spec), Status: ['Accepted', 'Declined'].indexOf(rq.Status) === -1 ? 'Revised' : rq.Status, Owner: rq.Owner || user.Email });
    log_(user.Email, 'request_revised', rq.RequestID, 'New quotation ' + ids.join(' and ') + ': ' + est.packageName + ', once-off ' + est.onceOff.total + ', monthly ' + est.subscription.monthly);
  }
  return { ids, estimate: est };
}

function sendQuote_(b) {
  const user = requirePerm_(b.token, 'quotes.approve');
  const e = entity_('quotes');
  const row = mustFind_(e, b.id);
  if (!parseLines_(row.Lines).length) throw userError_('Add at least one line before sending.');
  const client = findRow_(entity_('clients'), row.ClientID);
  const to = b.to ? cleanEmail_(b.to) : String(client && client.Email || '');
  if (!to) throw userError_('This client has no email address. Add one to the client, or type an address.');
  let est = null;
  try { if (row.Spec) est = estimateQuote_(JSON.parse(row.Spec)); } catch (x) { est = null; }
  const ok = mailQuote_(view_('quotes', row), client ? view_('clients', client) : null, est, to);
  if (!ok) throw userError_('The email could not be sent. Please try again.');
  if (row.Status === 'Draft') setQuoteStatus_({ token: b.token, id: row.QuoteID, status: 'Sent' });
  log_(user.Email, 'quote_emailed', row.QuoteID, 'to ' + to);
  return { sent: true, to };
}

Object.assign(ACTIONS, {
  advisorParse: advisorParse_,
  advisorQuote: advisorQuote_,
  estimate: estimateAction_,
  quoteFromSpec: quoteFromSpec_,
  sendQuote: sendQuote_,
  requestNote: requestNote_,
  requestConfirm: requestConfirm_,
  requestClose: requestClose_,
});

/* ======================= Accept.gs ======================= */
/**
 * Online quotation acceptance.
 *
 * Every emailed quotation carries a private link (/accept/?q=Q-1001&t=<token>). The client opens it, reads the quotation
 * and either accepts it (typing their name and agreeing to the terms) or asks for changes. Accepting, with nobody at M-Tech
 * needing to do anything:
 *   quotation → Accepted · website request → Accepted · lead → Won · client → Active
 *   project created (package, value, due date) with the package's standard task list
 *   once-off: 50% deposit invoice  ·  monthly: pending 24-month subscription + once-off onboarding invoice
 *   client emailed the invoice with banking details · M-Tech notified
 */

/** Standard task list per package: [task, days after acceptance]. Edit freely. */
const PROJECT_TEMPLATES = {
  starter: [['Discovery call and content checklist', 1], ['Collect logo, photos and page wording', 4], ['Sitemap and homepage design', 7], ['Build the pages', 12],
    ['Contact form, WhatsApp button and Google Maps', 13], ['Basic SEO, speed and mobile checks', 15], ['Client review and changes', 18], ['Go live, handover and training', 21]],
  professional: [['Discovery call and content checklist', 1], ['Collect logo, photos and page wording', 5], ['Sitemap and wireframes', 8], ['Custom design: homepage and key pages', 12],
    ['Build the pages', 20], ['Quote and enquiry forms, portfolio, analytics', 22], ['SEO set-up and Google Business Profile', 24], ['Testing on phones and browsers', 26],
    ['Client review and changes', 28], ['Go live, handover and training', 30]],
  premium: [['Discovery workshop', 2], ['Content plan and collect material', 6], ['Sitemap, wireframes and user journeys', 10], ['Premium design: all key pages', 16],
    ['Build the pages and interactive sections', 26], ['Booking or quotation interface', 30], ['Integrations (payments, email, analytics)', 33], ['SEO, speed and accessibility checks', 36],
    ['Testing on phones and browsers', 39], ['Client review and changes', 42], ['Go live, handover and training', 45]],
  custom: [['Discovery workshop and requirements', 3], ['Written scope and final proposal', 7], ['Data model and system design', 12], ['Designs for the main screens', 18],
    ['Build phase 1', 32], ['Build phase 2', 44], ['Integrations', 50], ['Testing and fixes', 55], ['Client acceptance testing', 58], ['Go live, training and handover', 60]],
};

function tierOfQuote_(q) {
  try { if (q.Spec) return estimateQuote_(JSON.parse(String(q.Spec).replace(/^'/, ''))).tier; } catch (e) { /* fall through */ }
  const t = String(q.Title || '').toLowerCase();
  return /custom|enterprise/.test(t) ? 'custom' : /premium|growth/.test(t) ? 'premium' : /professional|business/.test(t) ? 'professional' : 'starter';
}

/** The private acceptance link for a quotation (creates its token the first time). */
function acceptLink_(quoteId) {
  const e = entity_('quotes'), r = mustFind_(e, quoteId);
  let t = String(r.AcceptToken || '');
  if (!/^[a-f0-9]{40,}$/.test(t)) { t = randomToken_(); writeCell_(e, quoteId, 'AcceptToken', t); }
  return siteUrl_('/accept/?q=' + encodeURIComponent(quoteId) + '&t=' + t);
}

function sameToken_(a, b) {
  a = String(a || ''); b = String(b || '');
  if (!a || a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
function quoteByLink_(b) {
  const id = String(b.q || '').trim().toUpperCase().slice(0, 20);
  const r = /^Q-\d+$/.test(id) ? findRow_(entity_('quotes'), id) : null;
  if (!r || !sameToken_(b.t, r.AcceptToken)) throw userError_('This link is not valid any more. Please contact us for a new quotation.', 'notfound');
  return r;
}
function isExpired_(r) { return r.ValidUntil && day_(r.ValidUntil) < startOfToday_(); }

/** Public: what the acceptance page shows. */
function quotePublic_(b) {
  publicRateLimit_();
  const r = quoteByLink_(b), q = view_('quotes', r);
  const client = q.ClientID ? findRow_(entity_('clients'), q.ClientID) : null;
  let est = null; try { if (q.Spec) est = estimateQuote_(JSON.parse(q.Spec)); } catch (e) { est = null; }
  const status = q.Status === 'Sent' && isExpired_(r) ? 'Expired' : q.Status;
  return { id: q.QuoteID, title: q.Title, client: client ? String(client.Name).replace(/^'/, '') : '', created: ymd_(r.Created), validUntil: q.ValidUntil, status,
    lines: q.Lines, subtotal: num_(q.Subtotal), vatRate: num_(q.VatRate), vat: num_(q.Vat), total: num_(q.Total), option: q.Option || 'Once-off', monthly: num_(q.Monthly),
    plan: est ? est.subscription.plan : '', care: est ? est.onceOff.care : null, notes: q.Notes || '', acceptedBy: q.AcceptedBy || '', acceptedAt: q.AcceptedAt ? ymd_(r.AcceptedAt) : '',
    company: setting_('company_name'), termsUrl: setting_('terms_url'), whatsapp: waNumber_(), phone: setting_('company_phone') };
}

/** Public: the client asks for changes instead of accepting. */
function quoteChanges_(b) {
  publicRateLimit_();
  const r = quoteByLink_(b);
  const msg = String(b.message || '').replace(/[<>]/g, '').trim().slice(0, 1500);
  if (msg.length < 3) throw userError_('Please tell us what you would like to change.');
  log_('client', 'quote_change_request', r.QuoteID, msg.replace(/^[=+\-@]/, "'$&"));
  const rq = requestForQuote_(r);
  if (rq) { patchRow_(entity_('requests'), rq.RequestID, { Status: 'In discussion', NextAction: 'Client asked for changes', NextDate: ymd_(new Date()) }); log_('client', 'note', rq.RequestID, 'Asked for changes to ' + r.QuoteID + ': ' + msg); }
  const notify = notifyList_();
  if (notify.length) sendMail_(notify.join(','), 'Changes requested on ' + r.QuoteID, `<p>The client asked for changes to quotation <b>${esc_(r.QuoteID)}</b> (${esc_(String(r.Title).replace(/^'/, ''))}):</p><p style="white-space:pre-wrap">${esc_(msg)}</p>` +
    siteLink_(rq ? '/portal/#/requests/' + rq.RequestID : '/portal/#/quotes/' + r.QuoteID, 'Open it'));
  return { ok: true };
}

function requestForQuote_(r) {
  const reqs = readTable_('Requests');
  return reqs.find(x => x.QuoteID === r.QuoteID) || (r.LeadID ? reqs.slice().reverse().find(x => x.LeadID === r.LeadID) : null) || null;
}

/** Public: the client accepts. Everything that follows happens automatically. */
function quoteAccept_(b) {
  publicRateLimit_();
  const r = quoteByLink_(b);
  const name = String(b.name || '').replace(/[<>=+@]/g, '').trim().slice(0, 80);
  if (r.Status === 'Accepted') return { already: true, quoteId: r.QuoteID };
  if (r.Status !== 'Sent') throw userError_(r.Status === 'Declined' ? 'This quotation was declined. Please contact us for a new one.' : 'This quotation is not open for acceptance yet. Please contact us.');
  if (isExpired_(r)) throw userError_('This quotation has expired. Please contact us and we will send you an updated one.');
  if (name.length < 2) throw userError_('Please type your full name to accept.');
  if (!b.agree) throw userError_('Please tick the box to agree to the terms and conditions.');
  const Q = entity_('quotes'), now = new Date();
  patchRow_(Q, r.QuoteID, { Status: 'Accepted', AcceptedBy: name, AcceptedAt: now });
  log_('client', 'quote_accepted_online', r.QuoteID, 'Accepted online by ' + name);
  const q = view_('quotes', findRow_(Q, r.QuoteID));
  const sub = q.Option === 'Subscription';
  const tier = tierOfQuote_(r);
  let est = null; try { if (q.Spec) est = estimateQuote_(JSON.parse(q.Spec)); } catch (e) { est = null; }
  const T = PRICE_BOOK.tiers[tier];
  const lead = q.LeadID ? findRow_(entity_('leads'), q.LeadID) : null;
  const client = findRow_(entity_('clients'), q.ClientID);
  if (client && client.Status === 'Prospect') patchRow_(entity_('clients'), client.ClientID, { Status: 'Active' });
  const clientName = client ? String(client.Name).replace(/^'/, '') : name;

  // project with the package's task list (reuse one the lead already has)
  let projectId = q.ProjectID || (lead && lead.ProjectID) || '';
  const tpl = PROJECT_TEMPLATES[tier] || PROJECT_TEMPLATES.starter;
  const day = n => ymd_(new Date(startOfToday_() + n * 86400000));
  if (!projectId) {
    projectId = writeRow_('projects', { Name: T.name.replace('M-Tech ', '') + ' ' + (sub ? 'subscription' : 'website') + ' for ' + clientName, ClientID: q.ClientID,
      Service: lead && lead.Service ? lead.Service : (tier === 'custom' ? 'Software & Business Systems' : 'Website Development'), Model: sub ? '24-month subscription' : 'Once-off',
      Package: sub && est ? est.subscription.plan : T.name, Stage: 'Discovery', Health: 'On track', Progress: 0, Owner: (lead && lead.Owner) || '', Start: day(0), Due: day(tpl[tpl.length - 1][1]),
      Value: sub && est ? num_(q.Total) + est.subscription.monthly * PRICE_BOOK.termMonths : num_(q.Total), Summary: 'Accepted online from quotation ' + q.QuoteID + ' by ' + name + '.' + (est ? '\n' + specText_(est.spec) : '') });
    ensureProjectFolder_(projectId);
    tpl.forEach(t => writeRow_('tasks', { ProjectID: projectId, Title: t[0], Due: day(t[1]), Priority: 'Normal', Status: 'To do', CreatedBy: 'Online acceptance' }));
    patchRow_(Q, q.QuoteID, { ProjectID: projectId });
  }
  if (lead) patchRow_(entity_('leads'), lead.LeadID, { Stage: 'Won', ProjectID: lead.ProjectID || projectId, ClientID: lead.ClientID || q.ClientID, NextAction: 'Kick-off call', NextDate: day(1) });

  // money: deposit invoice (once-off) or subscription + onboarding invoice (monthly)
  const terms = Number(setting_('invoice_terms_days')) || 7;
  let invoiceId = '', invoiceTotal = 0, subId = '';
  if (sub) {
    const start = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1);
    subId = writeRow_('subscriptions', { ClientID: q.ClientID, ProjectID: projectId, Plan: est ? est.subscription.plan : (SUB_PLANS[T.plan] ? T.plan : 'M-Tech Launch'), Kind: 'Lease-to-own (24 months)',
      Monthly: num_(q.Monthly) || (est ? est.subscription.monthly : T.monthly), Onboarding: num_(q.Total), Start: ymd_(start), TermMonths: PRICE_BOOK.termMonths, BillingDay: 1, Status: 'Pending',
      Notes: 'From quotation ' + q.QuoteID + ', accepted online by ' + name + '. Starts billing after go-live.' });
    if (num_(q.Total) > 0) {
      const lines = parseLines_(r.Lines);
      invoiceId = writeRow_('invoices', Object.assign({ ClientID: q.ClientID, ProjectID: projectId, QuoteID: q.QuoteID, SubscriptionID: subId, Kind: 'Onboarding', Lines: JSON.stringify(lines),
        Status: 'Sent', Issued: day(0), Due: day(terms), CreatedBy: 'Online acceptance' }, quoteTotals_(lines)));
    }
  } else {
    const lines = [{ d: 'Deposit (50%) for ' + q.QuoteID + ': ' + q.Title, q: 1, p: Math.round(num_(q.Subtotal) * 50) / 100 }];
    invoiceId = writeRow_('invoices', Object.assign({ ClientID: q.ClientID, ProjectID: projectId, QuoteID: q.QuoteID, Kind: 'Deposit', Lines: JSON.stringify(lines),
      Status: 'Sent', Issued: day(0), Due: day(terms), CreatedBy: 'Online acceptance' }, quoteTotals_(lines)));
  }
  if (invoiceId) invoiceTotal = num_(findRow_(entity_('invoices'), invoiceId).Total);

  const rq = requestForQuote_(r);
  if (rq) { patchRow_(entity_('requests'), rq.RequestID, { Status: 'Accepted', NextAction: 'Kick-off call', NextDate: day(1) }); log_('client', 'request_accepted', rq.RequestID, 'Quotation ' + q.QuoteID + ' accepted online by ' + name); }
  log_('client', 'auto_setup', q.QuoteID, ['project ' + projectId, subId ? 'subscription ' + subId : '', invoiceId ? 'invoice ' + invoiceId : ''].filter(Boolean).join(', '));

  // emails
  const to = client && client.Email ? String(client.Email) : (lead && lead.Email ? String(lead.Email) : '');
  const bank = setting_('bank_account_no') ? `<table style="border-collapse:collapse;margin:8px 0">${[['Bank', setting_('bank_name')], ['Account name', setting_('bank_account_name')], ['Account number', setting_('bank_account_no')], ['Branch code', setting_('bank_branch')], ['Reference', invoiceId]].map(x => `<tr><td style="padding:3px 14px 3px 0;color:#64748b">${x[0]}</td><td style="padding:3px 0"><b>${esc_(x[1])}</b></td></tr>`).join('')}</table>` : '<p>We will send you our banking details separately.</p>';
  if (to) sendMail_(to, 'Welcome to M-Tech: quotation ' + q.QuoteID + ' accepted', `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.55;color:#0f172a;max-width:640px">
    <p>Hello ${esc_(name.split(' ')[0])},</p><p>Thank you for accepting quotation <b>${esc_(q.QuoteID)}</b>. Your project is set up and our team will contact you within one working day for the kick-off call.</p>` +
    (invoiceId ? `<p><b>Next step:</b> ${sub ? 'the once-off onboarding amount' : 'the 50% deposit'} of <b>${R_(invoiceTotal)}</b> (invoice ${esc_(invoiceId)}), due by ${esc_(day(terms))}. Work starts once it is received.</p>${bank}` : '') +
    (sub ? `<p>Your monthly subscription of <b>${R_(num_(q.Monthly))}</b> per month starts after your website goes live.</p>` : `<p>The remaining 30% is due at the agreed development milestone and 20% before handover.</p>`) +
    `<p>Terms and conditions: ${esc_(setting_('terms_url'))}</p><p>Kind regards,<br>${esc_(setting_('company_name'))}${waNumber_() ? '<br>WhatsApp +' + esc_(waNumber_()) : ''}</p></div>`, { replyTo: setting_('company_email') || undefined });
  const notify = notifyList_();
  if (notify.length) sendMail_(notify.join(','), 'Accepted online: ' + q.QuoteID + ' by ' + name + ' (' + clientName + ')',
    `<p><b>${esc_(name)}</b> accepted quotation <b>${esc_(q.QuoteID)}</b> online (${esc_(q.Title)}).</p><p>Set up automatically: project ${esc_(projectId)} with ${tpl.length} tasks${subId ? ', subscription ' + esc_(subId) + ' (pending)' : ''}${invoiceId ? ', invoice ' + esc_(invoiceId) + ' for ' + R_(invoiceTotal) + ' sent to the client' : ''}.</p>` +
    siteLink_('/portal/#/projects/' + projectId, 'Open the project'));
  return { accepted: true, quoteId: q.QuoteID, projectId, invoiceId, invoiceTotal, subscriptionId: subId, emailed: !!to };
}

/** Staff: the client's acceptance link, to share on WhatsApp. */
function acceptLinkAction_(b) {
  requirePerm_(b.token, 'quotes.view');
  const r = mustFind_(entity_('quotes'), b.id);
  if (['Draft', 'Sent'].indexOf(r.Status) === -1) throw userError_('Only open quotations can be accepted online.');
  return { link: acceptLink_(r.QuoteID) };
}

Object.assign(ACTIONS, { quotePublic: quotePublic_, quoteAccept: quoteAccept_, quoteChanges: quoteChanges_, acceptLink: acceptLinkAction_ });

/* ======================= Files.gs ======================= */
/**
 * Project files in Google Drive.
 * Next to the M-Tech Sheet: "M-Tech Project Files" / "<ProjectID> <name>" / Images and Documents.
 * Files stay private in the owner's Drive; the app only lists, uploads and trashes inside a project's own folders.
 */
const FILES_ROOT_NAME = 'M-Tech Project Files';
const FILE_SUBFOLDERS = ['Images', 'Documents'];
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const UPLOAD_EXT = /\.(png|jpe?g|gif|webp|svg|heic|bmp|tiff?|ico|pdf|docx?|xlsx?|pptx?|csv|txt|rtf|odt|ods|odp|md|zip|ai|psd|eps|indd|mp4|mov|mp3|wav)$/i;
const IMAGE_EXT = /\.(png|jpe?g|gif|webp|svg|heic|bmp|tiff?|ico)$/i;
/** What a file is. Its Drive name comes from this plus the note: "Logo.png", "Website design 2 - Homepage.png". */
const FILE_CATEGORIES = [
  { k: 'Logo', g: 'Brand' }, { k: 'Brand guide', g: 'Brand' }, { k: 'Brand colours and fonts', g: 'Brand' },
  { k: 'Website design', g: 'Design' }, { k: 'Mock-up', g: 'Design' }, { k: 'Reference website', g: 'Design' }, { k: 'Screenshot', g: 'Design' },
  { k: 'Product', g: 'Photos' }, { k: 'Photo', g: 'Photos' }, { k: 'Team photo', g: 'Photos' }, { k: 'Premises', g: 'Photos' },
  { k: 'Company profile', g: 'Company' }, { k: 'Portfolio', g: 'Company' }, { k: 'Registration and certificates', g: 'Company' }, { k: 'Price list', g: 'Company' },
  { k: 'Website content', g: 'Content' }, { k: 'Brief and requirements', g: 'Content' },
  { k: 'Agreement', g: 'Contracts' }, { k: 'Quotation', g: 'Contracts' }, { k: 'Invoice', g: 'Contracts' }, { k: 'Proof of payment', g: 'Contracts' },
  { k: 'Policy', g: 'Policies' }, { k: 'Privacy policy', g: 'Policies' }, { k: 'Terms and conditions', g: 'Policies' },
  { k: 'Other', g: 'Other' }];
/** The files every project should have; the project page ticks them off. */
const REQUIRED_FILES = ['Logo', 'Brand colours and fonts', 'Company profile', 'Website content', 'Website design', 'Agreement'];

Object.assign(ACTIONS, {
  projectFiles: b => projectFiles_(b),
  projectUpload: b => projectUpload_(b),
  projectFileDelete: b => projectFileDelete_(b),
  projectFileUpdate: b => projectFileUpdate_(b),
  projectThumbs: b => projectThumbs_(b),
  projectFileData: b => projectFileData_(b),
  projectSetPreview: b => projectSetPreview_(b),
});

/** Run once in the Apps Script editor after pasting: grants Drive access and creates folders for every project. */
function setupProjectFolders() {
  const made = readTable_('Projects').map(p => projectFolder_(p).getName());
  Logger.log('Project folders ready (' + made.length + '): ' + made.join(', '));
}

/** Best effort: a new or renamed project gets its folder straight away; a Drive hiccup never blocks the save. */
function ensureProjectFolder_(projectId) {
  try { const p = findRow_(entity_('projects'), projectId); if (p) projectFolder_(p); } catch (x) { console.warn('Project folder: ' + (x && x.message)); }
}

function filesRoot_() {
  const props = PropertiesService.getScriptProperties();
  const known = props.getProperty('FILES_ROOT_ID');
  if (known) { try { const f = DriveApp.getFolderById(known); if (!f.isTrashed()) return f; } catch (e) { /* recreate below */ } }
  const ssFile = DriveApp.getFileById(SpreadsheetApp.getActiveSpreadsheet().getId());
  const parents = ssFile.getParents();
  const parent = parents.hasNext() ? parents.next() : DriveApp.getRootFolder();
  const it = parent.getFoldersByName(FILES_ROOT_NAME);
  const root = it.hasNext() ? it.next() : parent.createFolder(FILES_ROOT_NAME);
  props.setProperty('FILES_ROOT_ID', root.getId());
  return root;
}

function projectFolderName_(p) {
  return (String(p.ProjectID) + ' ' + String(p.Name || '').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, 120);
}

function subfolder_(folder, name) {
  const it = folder.getFoldersByName(name);
  return it.hasNext() ? it.next() : folder.createFolder(name);
}

/** The project's folder, made (with Images and Documents) if missing; kept named after the project. */
function projectFolder_(p) {
  let folder = null;
  if (p.FolderID) { try { folder = DriveApp.getFolderById(String(p.FolderID)); if (folder.isTrashed()) folder = null; } catch (e) { folder = null; } }
  const want = projectFolderName_(p);
  if (!folder) {
    const root = filesRoot_();
    const it = root.getFoldersByName(want);
    folder = it.hasNext() ? it.next() : root.createFolder(want);
    patchRow_(entity_('projects'), p.ProjectID, { FolderID: folder.getId() });
  } else if (folder.getName() !== want) {
    folder.setName(want);
  }
  FILE_SUBFOLDERS.forEach(n => subfolder_(folder, n));
  return folder;
}

/** The Drive description keeps what a file is: "Category: Logo\nNote: ...\nUploaded by x via M-Tech Operations Centre". */
function fileMeta_(desc) {
  const d = String(desc || ''), m = k => { const r = new RegExp('^' + k + ': (.*)$', 'm').exec(d); return r ? r[1].trim() : ''; };
  return { category: m('Category'), note: m('Note'), by: (/Uploaded by (\S+)/.exec(d) || [])[1] || '' };
}
function fileDesc_(category, note, by) {
  return 'Category: ' + category + (note ? '\nNote: ' + note : '') + '\nUploaded by ' + by + ' via M-Tech Operations Centre';
}
function cleanCategory_(c) { const f = FILE_CATEGORIES.filter(x => x.k === String(c || '')); return f.length ? f[0].k : 'Other'; }
function cleanNote_(n) { return String(n || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80); }
function extOf_(name) { return (/\.[a-z0-9]+$/i.exec(String(name || '')) || [''])[0].toLowerCase(); }
/** "Logo.png", then "Logo 2.png"; with a note "Product - Leather couch.jpg". "Other" keeps the note, or else the file's own name.
 *  Never clashes with another file in the folder. */
function fileNameFor_(folder, category, note, ext, skipId, original) {
  const own = String(original || '').replace(/\.[a-z0-9]+$/i, '').trim() || 'File';
  const base = category === 'Other' ? (note || own) : category + (note ? ' - ' + note : ''), taken = {};
  const it = folder.getFiles();
  while (it.hasNext()) { const f = it.next(); if (!f.isTrashed() && f.getId() !== skipId) taken[f.getName().toLowerCase()] = 1; }
  let name = base + ext, n = 2;
  while (taken[name.toLowerCase()]) name = base + ' ' + (n++) + ext;
  return name;
}

function fileOut_(f, kind) {
  const id = f.getId(), mime = f.getMimeType(), meta = fileMeta_(f.getDescription());
  return { id, name: f.getName(), kind, mime, size: f.getSize(), updated: f.getLastUpdated(), url: f.getUrl(),
    category: meta.category, note: meta.note, by: meta.by,
    thumb: kind === 'Images' ? 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(id) + '&sz=w400' : '' };
}

function projectFiles_(b) {
  const e = entity_('projects'), user = requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id), folder = projectFolder_(p), files = [];
  FILE_SUBFOLDERS.forEach(kind => {
    const it = subfolder_(folder, kind).getFiles();
    while (it.hasNext()) { const f = it.next(); if (!f.isTrashed()) files.push(fileOut_(f, kind)); }
  });
  files.sort((a, c) => new Date(c.updated) - new Date(a.updated));
  const have = {}; files.forEach(f => { if (f.category) have[f.category] = (have[f.category] || 0) + 1; });
  return { folderUrl: folder.getUrl(), files, canEdit: canEditRecord_(user, 'projects', p),
    categories: FILE_CATEGORIES, required: REQUIRED_FILES.map(k => ({ k, n: have[k] || 0 })) };
}

function projectUpload_(b) {
  const e = entity_('projects'), user = requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id);
  if (!canEditRecord_(user, 'projects', p)) throw userError_('You do not have permission to add files to this project.', 'forbidden');
  return storeUpload_(p, b, user.Email);
}

/** Save one uploaded file into a project's folder (staff or the client portal). */
function storeUpload_(p, b, by) {
  const name = String(b.name || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').trim().slice(0, 150);
  if (!name || !UPLOAD_EXT.test(name)) throw userError_('That file type is not allowed. Use images, PDF, Office documents, text, zip or media files.');
  const data = String(b.data || '');
  if (!data || !/^[A-Za-z0-9+/=\s]+$/.test(data)) throw userError_('The file could not be read. Please try again.');
  if (Math.floor(data.replace(/\s/g, '').length * 3 / 4) > MAX_UPLOAD_BYTES) throw userError_('Files can be up to 10 MB each.');
  const bytes = Utilities.base64Decode(data.replace(/\s/g, ''));
  if (bytes.length > MAX_UPLOAD_BYTES) throw userError_('Files can be up to 10 MB each.');
  const kind = IMAGE_EXT.test(name) ? 'Images' : 'Documents';
  const mime = /^[\w.+-]+\/[\w.+-]+$/.test(String(b.mime || '')) ? String(b.mime) : 'application/octet-stream';
  const category = cleanCategory_(b.category), note = cleanNote_(b.note);
  const target = subfolder_(projectFolder_(p), kind), saveAs = fileNameFor_(target, category, note, extOf_(name), '', name);
  const f = target.createFile(Utilities.newBlob(bytes, mime, saveAs));
  f.setDescription(fileDesc_(category, note, by));
  if (kind === 'Images' && b.preview) { try { savePreview_(f.getId(), b.preview); } catch (x) { /* preview is optional */ } }
  log_(by === 'Client' ? 'client' : by, 'file_uploaded', p.ProjectID, saveAs + ' (from ' + name + ')');
  return { file: fileOut_(f, kind) };
}

/** Change what a file is (category and note); it is renamed to match. */
function projectFileUpdate_(b) {
  const e = entity_('projects'), user = requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id);
  if (!canEditRecord_(user, 'projects', p)) throw userError_('You do not have permission to change files in this project.', 'forbidden');
  const found = projectFileInside_(p, b.fileId), f = found.file;
  const category = cleanCategory_(b.category), note = cleanNote_(b.note), meta = fileMeta_(f.getDescription());
  const old = f.getName(), name = fileNameFor_(found.folder, category, note, extOf_(old), f.getId(), old.replace(/ \d+(\.[a-z0-9]+)$/i, '$1'));
  f.setName(name); f.setDescription(fileDesc_(category, note, meta.by || user.Email));
  log_(user.Email, 'file_renamed', p.ProjectID, old + ' → ' + name);
  return { file: fileOut_(f, found.kind) };
}

/** The file, only if it sits in this project's Images or Documents folder (never any other Drive file). */
function projectFileInside_(p, fileId) {
  const folder = projectFolder_(p), subs = {};
  FILE_SUBFOLDERS.forEach(n => { subs[subfolder_(folder, n).getId()] = n; });
  let f;
  try { f = DriveApp.getFileById(String(fileId || '')); } catch (x) { throw userError_('That file no longer exists.', 'notfound'); }
  const it = f.getParents();
  while (it.hasNext()) { const par = it.next(), kind = subs[par.getId()]; if (kind && !f.isTrashed()) return { file: f, folder: par, kind }; }
  throw userError_('That file is not in this project’s folder.', 'forbidden');
}

function projectFileDelete_(b) {
  const e = entity_('projects'), user = requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id);
  if (!canEditRecord_(user, 'projects', p)) throw userError_('You do not have permission to remove files from this project.', 'forbidden');
  const f = projectFileInside_(p, b.fileId).file;
  const name = f.getName();
  f.setTrashed(true);
  try { const pit = previewsFolder_().getFilesByName(f.getId() + '.jpg'); while (pit.hasNext()) pit.next().setTrashed(true); } catch (x) { /* no preview */ }
  log_(user.Email, 'file_removed', p.ProjectID, name + ' (moved to Drive trash)');
  return { removed: true };
}

/** Small previews of a project's images, shown without the browser signing in to Google.
 *  The browser makes a small JPEG when it uploads (or later, once, for older images); it is kept in
 *  "M-Tech Project Files/_previews" as "<fileId>.jpg". Drive's own thumbnail is the fallback. */
const PREVIEW_MAX_BYTES = 150 * 1024;
const PREVIEW_SOURCE_MAX = 8 * 1024 * 1024;
function previewsFolder_() { return subfolder_(filesRoot_(), '_previews'); }
function previewMap_() {
  const m = {}, it = previewsFolder_().getFiles();
  while (it.hasNext()) { const f = it.next(); if (!f.isTrashed()) m[f.getName()] = f; }
  return m;
}
function savePreview_(fileId, b64) {
  const data = String(b64 || '').replace(/^data:image\/jpeg;base64,/, '').replace(/\s/g, '');
  if (!data || !/^[A-Za-z0-9+/=]+$/.test(data) || data.length * 3 / 4 > PREVIEW_MAX_BYTES) return false;
  const bytes = Utilities.base64Decode(data);
  if (bytes.length < 4 || (bytes[0] & 255) !== 0xFF || (bytes[1] & 255) !== 0xD8) return false; // must be a JPEG
  const folder = previewsFolder_(), it = folder.getFilesByName(fileId + '.jpg');
  while (it.hasNext()) it.next().setTrashed(true);
  folder.createFile(Utilities.newBlob(bytes, 'image/jpeg', fileId + '.jpg'));
  return true;
}
function projectThumbs_(b) {
  const e = entity_('projects'); requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id), images = subfolder_(projectFolder_(p), 'Images'), out = {}, missing = [], prev = previewMap_();
  const it = images.getFiles(); let n = 0;
  while (it.hasNext() && n < 80) {
    const f = it.next(); if (f.isTrashed()) continue; n++;
    const id = f.getId(), pf = prev[id + '.jpg'];
    if (pf) { out[id] = 'data:image/jpeg;base64,' + Utilities.base64Encode(pf.getBlob().getBytes()); continue; }
    let blob = null;
    try { blob = f.getThumbnail(); } catch (x) { blob = null; }
    if (blob && blob.getBytes().length <= PREVIEW_MAX_BYTES) out[id] = 'data:' + (blob.getContentType() || 'image/png') + ';base64,' + Utilities.base64Encode(blob.getBytes());
    else if (f.getSize() <= PREVIEW_SOURCE_MAX && /^image\/(png|jpe?g|gif|webp|bmp)$/.test(f.getMimeType())) missing.push(id);
  }
  return { thumbs: out, missing };
}
/** The image itself, so the browser can make a preview for an older upload (project images only, up to 8 MB). */
function projectFileData_(b) {
  const e = entity_('projects'), user = requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id), found = projectFileInside_(p, b.fileId);
  if (found.kind !== 'Images' || found.file.getSize() > PREVIEW_SOURCE_MAX) throw userError_('No preview for that file.');
  return { mime: found.file.getMimeType(), data: Utilities.base64Encode(found.file.getBlob().getBytes()) };
}
function projectSetPreview_(b) {
  const e = entity_('projects'), user = requirePerm_(b.token, e.view);
  const p = mustFind_(e, b.id), found = projectFileInside_(p, b.fileId);
  if (found.kind !== 'Images') throw userError_('Previews are for images only.');
  if (!savePreview_(found.file.getId(), b.preview)) throw userError_('That preview could not be saved.');
  return { saved: true };
}

/* ======================= Portal.gs ======================= */
/**
 * Client portal: one private link per client (/client/?c=C-1001&t=<token>), no password to remember.
 * The client sees their projects (stage, progress, next steps), sends the files each project needs
 * (straight into the project's Google Drive folder), reads and accepts quotations, sees invoices with
 * what is still owed and the banking details, and logs support requests.
 * Links last 90 days; staff can renew or switch a link off at any time. Every visit and action is in the activity log.
 */
const PORTAL_DAYS = 90;

Object.assign(ACTIONS, {
  portalLink: b => portalLink_(b),
  portalRevoke: b => portalRevoke_(b),
  portalView: b => portalView_(b),
  portalFiles: b => portalFiles_(b),
  portalUpload: b => portalUpload_(b),
  portalTicket: b => portalTicket_(b),
});

function portalUrl_(clientId, token, project) {
  return siteUrl_('/client/?c=' + encodeURIComponent(clientId) + '&t=' + token + (project ? '#files-' + encodeURIComponent(project) : ''));
}

/** Staff: the client's portal link (made the first time, or fresh with renew). */
function portalLink_(b) {
  const e = entity_('clients'), user = requirePerm_(b.token, e.view);
  const c = mustFind_(e, b.clientId);
  if (!canEditRecord_(user, 'clients', c)) throw userError_('You do not have permission to share this client’s portal.', 'forbidden');
  let t = String(c.PortalToken || ''), until = c.PortalUntil ? new Date(c.PortalUntil) : null;
  const fresh = b.renew || !/^[a-f0-9]{40,}$/.test(t) || !until || until < new Date();
  if (fresh) {
    if (b.renew || !/^[a-f0-9]{40,}$/.test(t)) t = randomToken_();
    until = new Date(Date.now() + PORTAL_DAYS * 864e5);
    patchRow_(e, c.ClientID, { PortalToken: t, PortalUntil: until });
    log_(user.Email, b.renew ? 'portal_renewed' : 'portal_link', c.ClientID, 'Portal link valid until ' + ymd_(until));
  }
  return { url: portalUrl_(c.ClientID, t, b.projectId && /^P-\d+$/.test(String(b.projectId)) ? b.projectId : ''), until: ymd_(until) };
}

function portalRevoke_(b) {
  const e = entity_('clients'), user = requirePerm_(b.token, e.view);
  const c = mustFind_(e, b.clientId);
  if (!canEditRecord_(user, 'clients', c)) throw userError_('You do not have permission to change this client’s portal.', 'forbidden');
  patchRow_(e, c.ClientID, { PortalToken: '', PortalUntil: '' });
  log_(user.Email, 'portal_off', c.ClientID, 'Portal link switched off');
  return { off: true };
}

/** The client behind a portal link, or a friendly refusal. */
function portalClient_(b) {
  publicRateLimit_();
  const id = String(b.c || '').trim().toUpperCase().slice(0, 20);
  const c = /^C-\d+$/.test(id) ? findRow_(entity_('clients'), id) : null;
  if (!c || !c.PortalToken || !sameToken_(b.t, c.PortalToken)) throw userError_('This portal link is not valid any more. Please ask us for a new one.', 'notfound');
  if (!c.PortalUntil || new Date(c.PortalUntil) < new Date()) throw userError_('This portal link has expired. Please ask us for a new one; it only takes a minute.', 'notfound');
  return c;
}
function portalProject_(c, projectId) {
  const p = findRow_(entity_('projects'), String(projectId || ''));
  if (!p || p.ClientID !== c.ClientID) throw userError_('That project is not on your account.', 'forbidden');
  return p;
}
function clean_(v) { return String(v == null ? '' : v).replace(/^'/, ''); }

/** Public: everything the client portal shows. */
function portalView_(b) {
  const c = portalClient_(b), cid = c.ClientID, colors = colorsMap_();
  const seen = CacheService.getScriptCache(), sk = 'portal-seen:' + cid;
  if (!seen.get(sk)) { log_('client', 'portal_opened', cid, 'Client opened their portal'); seen.put(sk, '1', 3600); }
  const tasks = readTable_('Tasks');
  const projects = readTable_('Projects').filter(p => p.ClientID === cid && p.Stage !== 'Cancelled').map(p => {
    const mine = tasks.filter(t => t.ProjectID === p.ProjectID), open = mine.filter(t => t.Status !== 'Done');
    open.sort((x, y) => (x.Due ? new Date(x.Due) : 9e15) - (y.Due ? new Date(y.Due) : 9e15));
    return { id: p.ProjectID, name: clean_(p.Name), stage: p.Stage, progress: num_(p.Progress), health: p.Health, start: ymd_(p.Start), due: ymd_(p.Due), color: colors[p.ProjectID] || '',
      tasksDone: mine.length - open.length, tasksTotal: mine.length, next: open.slice(0, 3).map(t => ({ title: clean_(t.Title), due: ymd_(t.Due) })) };
  }).sort((x, y) => (x.stage === 'Completed') - (y.stage === 'Completed'));
  const quotes = readTable_('Quotes').filter(q => q.ClientID === cid && ['Sent', 'Accepted', 'Declined'].indexOf(q.Status) !== -1).map(q => {
    const status = q.Status === 'Sent' && isExpired_(q) ? 'Expired' : q.Status;
    return { id: q.QuoteID, title: clean_(q.Title), total: num_(q.Total), monthly: num_(q.Monthly), option: q.Option || 'Once-off', status, validUntil: ymd_(q.ValidUntil),
      link: status === 'Sent' || status === 'Accepted' ? acceptLink_(q.QuoteID) : '' };
  }).reverse();
  let owed = 0;
  const invoices = readTable_('Invoices').filter(i => i.ClientID === cid && i.Status !== 'Draft' && i.Status !== 'Cancelled').map(i => {
    const m = invoiceMoney_(i); owed += m.Balance;
    return { id: i.InvoiceID, kind: i.Kind, period: clean_(i.Period), issued: ymd_(i.Issued), due: ymd_(i.Due), total: num_(i.Total), paid: m.Paid, balance: m.Balance, status: m.Shown };
  }).reverse();
  const tickets = readTable_('Tickets').filter(t => t.ClientID === cid).map(t => ({ id: t.TicketID, subject: clean_(t.Subject), status: t.Status, created: ymd_(t.Created), resolved: ymd_(t.Resolved) })).reverse();
  const systems = readTable_('Systems').filter(s => s.ClientID === cid && s.Status !== 'Retired').map(s => ({ id: s.SystemID, name: clean_(s.Name), url: /^https?:\/\//.test(String(s.LiveUrl)) ? String(s.LiveUrl) : '', status: s.Status, health: s.Health }));
  owed = Math.round(owed * 100) / 100;
  return {
    client: { id: cid, name: clean_(c.Name), contact: clean_(c.ContactPerson) }, until: ymd_(c.PortalUntil),
    company: { name: setting_('company_name') || APP.name, whatsapp: waNumber_(), phone: setting_('company_phone'), email: setting_('company_email') },
    projects, quotes, invoices, tickets, systems, owed, stages: PROJECT_STAGES.filter(s => ['On hold', 'Cancelled'].indexOf(s) === -1),
    bank: owed > 0 ? { bank: setting_('bank_name'), name: setting_('bank_account_name'), number: setting_('bank_account_no'), branch: setting_('bank_branch') } : null,
  };
}

/** Public: what a project still needs from the client and what they have sent (names only; Drive stays private). */
function portalFiles_(b) {
  const c = portalClient_(b), p = portalProject_(c, b.projectId), folder = projectFolder_(p), files = [];
  FILE_SUBFOLDERS.forEach(kind => {
    const it = subfolder_(folder, kind).getFiles();
    while (it.hasNext()) { const f = it.next(); if (!f.isTrashed()) { const m = fileMeta_(f.getDescription()); files.push({ name: f.getName(), kind, category: m.category, note: m.note, size: f.getSize(), updated: f.getLastUpdated(), mine: m.by === 'Client' }); } }
  });
  files.sort((a, x) => new Date(x.updated) - new Date(a.updated));
  const have = {}; files.forEach(f => { if (f.category) have[f.category] = (have[f.category] || 0) + 1; });
  return { project: { id: p.ProjectID, name: clean_(p.Name) }, files, categories: FILE_CATEGORIES.filter(x => ['Invoice', 'Quotation'].indexOf(x.k) === -1),
    required: REQUIRED_FILES.map(k => ({ k, n: have[k] || 0 })) };
}

/** Public: the client sends a file for one of their projects. */
function portalUpload_(b) {
  const c = portalClient_(b), p = portalProject_(c, b.projectId);
  const cache = CacheService.getScriptCache(), key = 'portal-up:' + c.ClientID + ':' + Math.floor(Date.now() / 3600000), n = Number(cache.get(key) || 0);
  if (n >= 60) throw userError_('That is a lot of files for one hour. Please send the rest a little later, or WhatsApp us.');
  cache.put(key, String(n + 1), 7200);
  if (cleanCategory_(b.category) === 'Invoice' || cleanCategory_(b.category) === 'Quotation') b.category = 'Other';
  const out = storeUpload_(p, b, 'Client');
  return { file: { name: out.file.name, kind: out.file.kind, category: out.file.category, note: out.file.note, size: out.file.size, updated: out.file.updated, mine: true } };
}

/** Public: the client logs a support request; the team is emailed. */
function portalTicket_(b) {
  const c = portalClient_(b);
  const subject = String(b.subject || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120);
  const detail = String(b.detail || '').replace(/[<>]/g, '').trim().slice(0, 3000);
  if (subject.length < 3) throw userError_('Please give your request a short title.');
  if (detail.length < 5) throw userError_('Please tell us a little more so we can help.');
  let systemId = '';
  if (b.systemId) { const s = findRow_(entity_('systems'), String(b.systemId)); if (s && s.ClientID === c.ClientID) systemId = s.SystemID; }
  const cache = CacheService.getScriptCache(), key = 'portal-tk:' + c.ClientID + ':' + Math.floor(Date.now() / 3600000), n = Number(cache.get(key) || 0);
  if (n >= 10) throw userError_('You have sent several requests this hour. We will get back to you soon, or WhatsApp us if it is urgent.');
  cache.put(key, String(n + 1), 7200);
  const safe = v => v.replace(/^[=+\-@]/, "'$&");
  const id = writeRow_('tickets', { ClientID: c.ClientID, SystemID: systemId, Subject: safe(subject), Detail: safe(detail) + '\n\n(Sent from the client portal)', Priority: b.urgent ? 'High' : 'Normal', Status: 'Open' });
  log_('client', 'ticket_from_portal', id, clean_(c.Name) + ': ' + subject);
  try {
    const to = notifyList_();
    if (to.length) sendMail_(to.join(','), 'Support request ' + id + ' from ' + clean_(c.Name), '<p><b>' + esc_(clean_(c.Name)) + '</b> logged a support request in their portal' + (b.urgent ? ' and marked it <b>urgent</b>' : '') + '.</p><p><b>' + esc_(subject) + '</b><br>' + esc_(detail).replace(/\n/g, '<br>') + '</p><p><a href="' + siteUrl_('/portal/#/tickets/' + id) + '">Open ' + id + ' in the Operations Centre</a></p>');
  } catch (x) { /* the ticket is saved either way */ }
  return { id };
}

/* ======================= Passkeys.gs ======================= */
/* =====================================================================
 * Passkeys (Face ID, Touch ID, fingerprint, Windows Hello).
 *
 * After a normal sign-in (password + authenticator) a person can add a passkey on that device.
 * Next time they sign in with one tap: the device checks their face or fingerprint and signs a
 * one-time challenge with a private key that never leaves the device. We keep only the public key.
 * A passkey with user verification counts as two factors (the device + the face), so no
 * authenticator code is asked. Other devices still use password + authenticator.
 *
 * Checks: challenge (one use, 5 minutes), origin (allowed list), RP ID hash, user present AND
 * verified flags, ES256 signature (P-256), signature counter (clone detection), account status.
 * ===================================================================== */

/** Web addresses allowed to use passkeys. More can be added in Script Properties as PASSKEY_ORIGINS (comma separated). */
const PASSKEY_ORIGINS_ = ['https://mathonsimm.github.io', 'http://localhost:5217', 'http://localhost:5300'];
function passkeyOrigins_() {
  let extra = '';
  try { extra = PropertiesService.getScriptProperties().getProperty('PASSKEY_ORIGINS') || ''; } catch (e) { extra = ''; }
  const list = PASSKEY_ORIGINS_.concat(extra.split(',').map(x => x.trim()).filter(Boolean));
  if (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_ && typeof location !== 'undefined') list.push(location.origin);
  return list;
}
function originOk_(origin) { return passkeyOrigins_().indexOf(String(origin || '')) !== -1; }
function rpIdOf_(origin) { return String(origin).replace(/^https?:\/\//, '').replace(/:\d+$/, ''); }

function b64u_(bytes) { return b64_(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function unb64u_(s) { s = String(s || '').replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return unb64_(s); }
function sha256b_(bytes) { return KCMCrypto.sha256(bytes); }
function bytesEq_(a, b) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i]; return d === 0; }

/** Small CBOR reader: enough for WebAuthn attestation objects and COSE keys. Returns [value, nextOffset]. */
function cbor_(buf, pos) {
  pos = pos || 0;
  const ib = buf[pos++], major = ib >> 5, info = ib & 31;
  const len = () => {
    if (info < 24) return info;
    if (info === 24) return buf[pos++];
    if (info === 25) { const v = buf[pos] << 8 | buf[pos + 1]; pos += 2; return v; }
    if (info === 26) { const v = ((buf[pos] << 24) >>> 0) + (buf[pos + 1] << 16) + (buf[pos + 2] << 8) + buf[pos + 3]; pos += 4; return v; }
    throw new Error('cbor: length too long');
  };
  if (major === 0) return [len(), pos];
  if (major === 1) return [-1 - len(), pos];
  if (major === 2) { const n = len(); return [buf.slice(pos, pos + n), pos + n]; }
  if (major === 3) { const n = len(); return [utf8Decode_(buf.slice(pos, pos + n)), pos + n]; }
  if (major === 4) { const n = len(), out = []; for (let i = 0; i < n; i++) { const r = cbor_(buf, pos); out.push(r[0]); pos = r[1]; } return [out, pos]; }
  if (major === 5) { const n = len(), out = {}; for (let i = 0; i < n; i++) { const k = cbor_(buf, pos); const v = cbor_(buf, k[1]); out[k[0]] = v[0]; pos = v[1]; } return [out, pos]; }
  if (major === 7) { if (info === 20) return [false, pos]; if (info === 21) return [true, pos]; if (info === 22) return [null, pos]; }
  throw new Error('cbor: unsupported item');
}

/** Reads authenticator data: RP ID hash, flags, counter and (on registration) the credential and its key. */
function authData_(ad) {
  if (ad.length < 37) throw userError_('The passkey reply is incomplete.');
  const out = { rpIdHash: ad.slice(0, 32), flags: ad[32], up: !!(ad[32] & 1), uv: !!(ad[32] & 4), at: !!(ad[32] & 64), count: ((ad[33] << 24) >>> 0) + (ad[34] << 16) + (ad[35] << 8) + ad[36] };
  if (out.at) {
    const n = ad[53] << 8 | ad[54];
    out.credId = ad.slice(55, 55 + n);
    const key = cbor_(ad, 55 + n)[0];
    if (key[1] !== 2 || key[3] !== -7 || key[-1] !== 1) throw userError_('This device offered a key type we do not accept. Try Face ID, Touch ID or Windows Hello.');
    const pub = new Uint8Array(65); pub[0] = 4; pub.set(key[-2], 1); pub.set(key[-3], 33);
    out.publicKey = pub;
  }
  return out;
}
function clientData_(b64, type, challengeKey) {
  const cd = JSON.parse(utf8Decode_(unb64u_(b64)));
  if (cd.type !== type) throw userError_('The passkey reply was for something else. Please try again.');
  if (!originOk_(cd.origin)) throw userError_('Passkeys are not allowed from this web address.');
  const raw = CacheService.getScriptCache().get(challengeKey + hash_(String(cd.challenge || '')));
  if (!raw) throw userError_('This passkey request has expired. Please try again.', 'auth');
  CacheService.getScriptCache().remove(challengeKey + hash_(String(cd.challenge)));
  return { cd, state: JSON.parse(raw) };
}
function deviceName_(ua) {
  ua = String(ua || '');
  if (/iPhone/.test(ua)) return 'iPhone'; if (/iPad/.test(ua)) return 'iPad'; if (/Android/.test(ua)) return 'Android phone';
  if (/Macintosh|Mac OS X/.test(ua)) return 'Mac'; if (/Windows/.test(ua)) return 'Windows PC'; return 'This device';
}

/** Signed in: options for adding a passkey on this device. */
function passkeyRegisterStart_(b) {
  const user = requireUser_(b.token);
  if (!originOk_(b.origin)) throw userError_('Passkeys are not allowed from this web address.');
  const challenge = b64u_(randomBytes_(32));
  CacheService.getScriptCache().put('pkreg:' + hash_(challenge), JSON.stringify({ email: user.Email, origin: b.origin }), 300);
  const mine = readTable_('Passkeys').filter(p => p.Email === user.Email);
  return {
    challenge, rp: { id: rpIdOf_(b.origin), name: APP.name },
    user: { id: b64u_(sha256b_(utf8_('user:' + user.Email)).slice(0, 16)), name: user.Email, displayName: user.Name || user.Email },
    pubKeyCredParams: [{ type: 'public-key', alg: -7 }], timeout: 120000, attestation: 'none',
    authenticatorSelection: { residentKey: 'required', requireResidentKey: true, userVerification: 'required' },
    excludeCredentials: mine.map(p => ({ type: 'public-key', id: p.CredID })),
  };
}
/** Signed in: store the new passkey after checking the device's reply. */
function passkeyRegisterFinish_(b) {
  const user = requireUser_(b.token);
  const { cd, state } = clientData_(b.clientDataJSON, 'webauthn.create', 'pkreg:');
  if (state.email !== user.Email || state.origin !== cd.origin) throw userError_('Please sign in again.', 'auth');
  const att = cbor_(unb64u_(b.attestationObject))[0];
  const ad = authData_(att.authData);
  if (!bytesEq_(ad.rpIdHash, sha256b_(utf8_(rpIdOf_(cd.origin))))) throw userError_('This passkey belongs to another site.');
  if (!ad.up || !ad.uv) throw userError_('Face ID, Touch ID or the device PIN must be used to add a passkey.');
  if (!ad.at || !ad.publicKey) throw userError_('The device did not send a key. Please try again.');
  const id = b64u_(ad.credId);
  if (id !== String(b.id || '')) throw userError_('The passkey reply does not match. Please try again.');
  if (readTable_('Passkeys').some(p => p.CredID === id)) throw userError_('This passkey is already added.');
  const name = String(b.name || deviceName_(b.ua)).replace(/[<>]/g, '').slice(0, 40) || 'This device';
  withLock_(() => sheet_('Passkeys').appendRow([id, user.Email, b64u_(ad.publicKey), ad.count, safe_(name), new Date(), '']));
  log_(user.Email, 'passkey_added', user.Email, name);
  return { added: true, name };
}
/** Public: a fresh challenge for signing in with a passkey. */
function passkeyLoginStart_(b) {
  if (!originOk_(b.origin)) throw userError_('Passkeys are not allowed from this web address.');
  const c = CacheService.getScriptCache(), n = Number(c.get('pk-rate') || 0);
  if (n > 60) throw userError_('Too many attempts. Please wait a minute.');
  c.put('pk-rate', String(n + 1), 60);
  const challenge = b64u_(randomBytes_(32));
  c.put('pklog:' + hash_(challenge), JSON.stringify({ origin: b.origin }), 300);
  return { challenge, rpId: rpIdOf_(b.origin), timeout: 120000, userVerification: 'required' };
}
/** Public: sign in with a passkey. Counts as both factors; opens a session like password + authenticator does. */
function passkeyLogin_(b) {
  const { cd, state } = clientData_(b.clientDataJSON, 'webauthn.get', 'pklog:');
  if (state.origin !== cd.origin) throw userError_('Please try again.');
  const id = String(b.id || ''), cred = readTable_('Passkeys').find(p => p.CredID === id);
  const fail = userError_('This passkey is not known here any more. Sign in with your password, then add it again.');
  if (!cred) throw fail;
  const user = findUser_(cred.Email); if (!user) throw fail;
  accessGate_(user);
  if (user.MustChangePassword) throw userError_('Please sign in with your password first.');
  const adBytes = unb64u_(b.authenticatorData), ad = authData_(adBytes);
  if (!bytesEq_(ad.rpIdHash, sha256b_(utf8_(rpIdOf_(cd.origin))))) throw fail;
  if (!ad.up || !ad.uv) throw userError_('Face ID, Touch ID or the device PIN must be used.');
  const signed = new Uint8Array(adBytes.length + 32); signed.set(adBytes, 0); signed.set(sha256b_(unb64u_(b.clientDataJSON)), adBytes.length);
  let ok = false;
  try { ok = KCMEC.p256.verify(unb64u_(b.signature), sha256b_(signed), unb64u_(cred.PublicKey), { lowS: false }); } catch (e) { ok = false; }
  if (!ok) { log_(cred.Email, 'passkey_failed', cred.Email, 'bad signature'); throw userError_('The passkey could not be checked. Please try again or use your password.'); }
  const stored = Number(cred.SignCount) || 0;
  if (stored > 0 && ad.count > 0 && ad.count <= stored) { log_(cred.Email, 'passkey_failed', cred.Email, 'counter went back'); throw userError_('This passkey looks copied, so it was refused. Sign in with your password.'); }
  withLock_(() => {
    const sh = sheet_('Passkeys'), rows = sh.getDataRange().getValues(), i = rows.findIndex((r, n) => n > 0 && r[0] === id);
    if (i > 0) sh.getRange(i + 1, 4, 1, 4).setValues([[ad.count, rows[i][4], rows[i][5], new Date()]]);
  });
  log_(cred.Email, 'passkey_sign_in', cred.Email, String(cred.Name || ''));
  return startSession_(cred.Email, { provider: 'passkey', mfa: true });
}
/** Signed in: my passkeys. */
function myPasskeys_(b) {
  const user = requireUser_(b.token);
  return { passkeys: readTable_('Passkeys').filter(p => p.Email === user.Email).map(p => ({ id: p.CredID, name: String(p.Name || '').replace(/^'/, ''), created: p.Created ? ymd_(p.Created) : '', lastUsed: p.LastUsed ? ymd_(p.LastUsed) : '' })) };
}
/** Signed in: remove one of my passkeys. */
function removePasskey_(b) {
  const user = requireUser_(b.token);
  let gone = false;
  withLock_(() => {
    const sh = sheet_('Passkeys'), rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) if (rows[i][0] === b.id && rows[i][1] === user.Email) { sh.deleteRow(i + 1); gone = true; }
  });
  if (!gone) throw userError_('Passkey not found.');
  log_(user.Email, 'passkey_removed', user.Email, '');
  return { removed: true };
}
/** Removes every passkey of a person (used when an admin resets their authenticator). */
function dropPasskeys_(email) {
  withLock_(() => { const sh = sheet_('Passkeys'), rows = sh.getDataRange().getValues(); for (let i = rows.length - 1; i >= 1; i--) if (rows[i][1] === email) sh.deleteRow(i + 1); });
}
Object.assign(ACTIONS, { passkeyRegisterStart: passkeyRegisterStart_, passkeyRegisterFinish: passkeyRegisterFinish_, passkeyLoginStart: passkeyLoginStart_, passkeyLogin: passkeyLogin_, myPasskeys: myPasskeys_, removePasskey: removePasskey_ });
