var Xy=(async function(s={}){var e,t=s,n=typeof window=="object",i=typeof WorkerGlobalScope<"u",r=typeof process=="object"&&process.versions?.node&&process.type!="renderer",a=!n&&!r&&!i;if(r){let{createRequire:o}=await import("module");var l=o(import.meta.url)}var c=[],u="./this.program",d=(o,h)=>{throw h},f=import.meta.url,m="";function g(o){return t.locateFile?t.locateFile(o,m):m+o}var _,w;if(r){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var v=process.versions.node,y=v.split(".").slice(0,3);if(y=y[0]*1e4+y[1]*100+y[2].split("-")[0]*1,y<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+v+")");var E=l("fs");f.startsWith("file:")&&(m=l("path").dirname(l("url").fileURLToPath(f))+"/"),w=h=>{h=z(h)?new URL(h):h;var p=E.readFileSync(h);return T(Buffer.isBuffer(p)),p},_=async(h,p=!0)=>{h=z(h)?new URL(h):h;var b=E.readFileSync(h,p?void 0:"utf8");return T(p?Buffer.isBuffer(b):typeof b=="string"),b},process.argv.length>1&&(u=process.argv[1].replace(/\\/g,"/")),c=process.argv.slice(2),d=(h,p)=>{throw process.exitCode=h,p}}else if(a){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||i){try{m=new URL(".",f).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");i&&(w=o=>{var h=new XMLHttpRequest;return h.open("GET",o,!1),h.responseType="arraybuffer",h.send(null),new Uint8Array(h.response)}),_=async o=>{if(z(o))return new Promise((p,b)=>{var x=new XMLHttpRequest;x.open("GET",o,!0),x.responseType="arraybuffer",x.onload=()=>{if(x.status==200||x.status==0&&x.response){p(x.response);return}b(x.status)},x.onerror=b,x.send(null)});var h=await fetch(o,{credentials:"same-origin"});if(h.ok)return h.arrayBuffer();throw new Error(h.status+" : "+h.url)}}else throw new Error("environment detection error");var R=console.log.bind(console),M=console.error.bind(console);T(!a,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var I;typeof WebAssembly!="object"&&M("no native wasm support detected");var C=!1,S;function T(o,h){o||Se("Assertion failed"+(h?": "+h:""))}var z=o=>o.startsWith("file://");function k(){var o=nu();T((o&3)==0),o==0&&(o+=4),Pe[o>>2]=34821223,Pe[o+4>>2]=2310721022,Pe[0]=1668509029}function G(){if(!C){var o=nu();o==0&&(o+=4);var h=Pe[o>>2],p=Pe[o+4>>2];(h!=34821223||p!=2310721022)&&Se(`Stack overflow! Stack cookie has been overwritten at ${Me(o)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Me(p)} ${Me(h)}`),Pe[0]!=1668509029&&Se("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class O extends Error{}class W extends O{}class Q extends O{constructor(h){super(h),this.excPtr=h;let p=gp(h);this.name=p[0],this.message=p[1]}}var ie=!0;(()=>{var o=new Int16Array(1),h=new Int8Array(o.buffer);if(o[0]=25459,h[0]!==115||h[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function X(o){Object.getOwnPropertyDescriptor(t,o)||Object.defineProperty(t,o,{configurable:!0,set(){Se(`Attempt to set \`Module.${o}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function j(o){return()=>T(!1,`call to '${o}' via reference taken before Wasm module initialization`)}function ce(o){Object.getOwnPropertyDescriptor(t,o)&&Se(`\`Module.${o}\` was supplied but \`${o}\` not included in INCOMING_MODULE_JS_API`)}function ae(o){return o==="FS_createPath"||o==="FS_createDataFile"||o==="FS_createPreloadedFile"||o==="FS_unlink"||o==="addRunDependency"||o==="FS_createLazyFile"||o==="FS_createDevice"||o==="removeRunDependency"}function fe(o,h){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,o)&&Object.defineProperty(globalThis,o,{configurable:!0,get(){h()}})}function q(o,h){fe(o,()=>{Ge(`\`${o}\` is not longer defined by emscripten. ${h}`)})}q("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),q("asm","Please use wasmExports instead");function pe(o){fe(o,()=>{var h=`\`${o}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,p=o;p.startsWith("_")||(p="$"+o),h+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${p}')`,ae(o)&&(h+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Ge(h)}),Te(o)}function Te(o){Object.getOwnPropertyDescriptor(t,o)||Object.defineProperty(t,o,{configurable:!0,get(){var h=`'${o}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;ae(o)&&(h+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Se(h)}})}var te,xe,Re,We,Ie,Le,et,he,Pe,dt,de,ne,ge,Ae=!1;function Fe(){var o=Re.buffer;We=new Int8Array(o),Le=new Int16Array(o),Ie=new Uint8Array(o),et=new Uint16Array(o),he=new Int32Array(o),Pe=new Uint32Array(o),dt=new Float32Array(o),de=new Float64Array(o),ne=new BigInt64Array(o),ge=new BigUint64Array(o)}T(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function $e(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)H(t.preRun.shift());X("preRun"),_e(ze)}function Qe(){T(!Ae),Ae=!0,G(),!t.noFSInit&&!P.initialized&&P.init(),ue.init(),ur.__wasm_call_ctors(),P.ignorePermissions=!1}function yt(){if(G(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)He(t.postRun.shift());X("postRun"),_e(be)}var bt=0,Mt=null,K={},zt=null;function Ee(o){bt++,t.monitorRunDependencies?.(bt),o?(T(!K[o]),K[o]=1,zt===null&&typeof setInterval<"u"&&(zt=setInterval(()=>{if(C){clearInterval(zt),zt=null;return}var h=!1;for(var p in K)h||(h=!0,M("still waiting on run dependencies:")),M(`dependency: ${p}`);h&&M("(end of list)")},1e4))):M("warning: run dependency added without ID")}function Ke(o){if(bt--,t.monitorRunDependencies?.(bt),o?(T(K[o]),delete K[o]):M("warning: run dependency removed without ID"),bt==0&&(zt!==null&&(clearInterval(zt),zt=null),Mt)){var h=Mt;Mt=null,h()}}function Se(o){t.onAbort?.(o),o="Aborted("+o+")",M(o),C=!0;var h=new WebAssembly.RuntimeError(o);throw xe?.(h),h}function at(o,h){return(...p)=>{T(Ae,`native function \`${o}\` called before runtime initialization`);var b=ur[o];return T(b,`exported native function \`${o}\` not found`),T(p.length<=h,`native function \`${o}\` called with ${p.length} args but expects ${h}`),b(...p)}}var Ye;function tt(){return t.locateFile?g("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function U(o){if(o==Ye&&I)return new Uint8Array(I);if(w)return w(o);throw"both async and sync fetching of the wasm failed"}async function F(o){if(!I)try{var h=await _(o);return new Uint8Array(h)}catch{}return U(o)}async function oe(o,h){try{var p=await F(o),b=await WebAssembly.instantiate(p,h);return b}catch(x){M(`failed to asynchronously prepare wasm: ${x}`),z(Ye)&&M(`warning: Loading from a file URI (${Ye}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),Se(x)}}async function Ne(o,h,p){if(!o&&typeof WebAssembly.instantiateStreaming=="function"&&!z(h)&&!r)try{var b=fetch(h,{credentials:"same-origin"}),x=await WebAssembly.instantiateStreaming(b,p);return x}catch(A){M(`wasm streaming compile failed: ${A}`),M("falling back to ArrayBuffer instantiation")}return oe(h,p)}function we(){return{env:Rp,wasi_snapshot_preview1:Rp}}async function Ve(){function o(L,D){return ur=L.exports,Re=ur.memory,T(Re,"memory not found in wasm exports"),Fe(),rc=ur.__indirect_function_table,T(rc,"table not found in wasm exports"),Yb(ur),Ke("wasm-instantiate"),ur}Ee("wasm-instantiate");var h=t;function p(L){return T(t===h,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),h=null,o(L.instance)}var b=we();if(t.instantiateWasm)return new Promise((L,D)=>{try{t.instantiateWasm(b,(B,Z)=>{L(o(B,Z))})}catch(B){M(`Module.instantiateWasm callback failed with error: ${B}`),D(B)}});Ye??=tt();var x=await Ne(I,Ye,b),A=p(x);return A}class Be{name="ExitStatus";constructor(h){this.message=`Program terminated with exit(${h})`,this.status=h}}var _e=o=>{for(;o.length>0;)o.shift()(t)},be=[],He=o=>be.push(o),ze=[],H=o=>ze.push(o),se=!0,Me=o=>(T(typeof o=="number"),o>>>=0,"0x"+o.toString(16).padStart(8,"0")),$=o=>wp(o),ee=()=>Mp(),Ge=o=>{Ge.shown||={},Ge.shown[o]||(Ge.shown[o]=1,r&&(o="warning: "+o),M(o))},it=typeof TextDecoder<"u"?new TextDecoder:void 0,Ce=(o,h=0,p=NaN)=>{for(var b=h+p,x=h;o[x]&&!(x>=b);)++x;if(x-h>16&&o.buffer&&it)return it.decode(o.subarray(h,x));for(var A="";h<x;){var L=o[h++];if(!(L&128)){A+=String.fromCharCode(L);continue}var D=o[h++]&63;if((L&224)==192){A+=String.fromCharCode((L&31)<<6|D);continue}var B=o[h++]&63;if((L&240)==224?L=(L&15)<<12|D<<6|B:((L&248)!=240&&Ge("Invalid UTF-8 leading byte "+Me(L)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),L=(L&7)<<18|D<<12|B<<6|o[h++]&63),L<65536)A+=String.fromCharCode(L);else{var Z=L-65536;A+=String.fromCharCode(55296|Z>>10,56320|Z&1023)}}return A},ft=(o,h)=>(T(typeof o=="number",`UTF8ToString expects a number (got ${typeof o})`),o?Ce(Ie,o,h):""),ot=(o,h,p,b)=>Se(`Assertion failed: ${ft(o)}, at: `+[h?ft(h):"unknown filename",p,b?ft(b):"unknown function"]),qe=[],wt=0,cn=o=>{var h=new Qr(o);return h.get_caught()||(h.set_caught(!0),wt--),h.set_rethrown(!1),qe.push(h),uc(o),Ap(o)},Wn=()=>{if(!qe.length)return 0;var o=qe[qe.length-1];return uc(o.excPtr),o.excPtr},ti=0,lo=()=>{ke(0,0),T(qe.length>0);var o=qe.pop();iu(o.excPtr),ti=0};class Qr{constructor(h){this.excPtr=h,this.ptr=h-24}set_type(h){Pe[this.ptr+4>>2]=h}get_type(){return Pe[this.ptr+4>>2]}set_destructor(h){Pe[this.ptr+8>>2]=h}get_destructor(){return Pe[this.ptr+8>>2]}set_caught(h){h=h?1:0,We[this.ptr+12]=h}get_caught(){return We[this.ptr+12]!=0}set_rethrown(h){h=h?1:0,We[this.ptr+13]=h}get_rethrown(){return We[this.ptr+13]!=0}init(h,p){this.set_adjusted_ptr(0),this.set_type(h),this.set_destructor(p)}set_adjusted_ptr(h){Pe[this.ptr+16>>2]=h}get_adjusted_ptr(){return Pe[this.ptr+16>>2]}}var ar=o=>yp(o),ea=o=>{var h=ti?.excPtr;if(!h)return ar(0),0;var p=new Qr(h);p.set_adjusted_ptr(h);var b=p.get_type();if(!b)return ar(0),h;for(var x of o){if(x===0||x===b)break;var A=p.ptr+16;if(Tp(x,b,A))return ar(x),h}return ar(b),h},ss=()=>ea([]),co=o=>ea([o]),Xl=(o,h)=>ea([o,h]),ho=()=>{var o=qe.pop();o||Se("no exception to throw");var h=o.excPtr;throw o.get_rethrown()||(qe.push(o),o.set_rethrown(!0),o.set_caught(!1),wt++),ti=new Q(h),ti},ta=o=>{if(o){var h=new Qr(o);qe.push(h),h.set_rethrown(!0),ho()}},Kl=(o,h,p)=>{var b=new Qr(o);throw b.init(h,p),ti=new Q(o),wt++,ti},$l=()=>wt,or=o=>{throw ti||(ti=new Q(o)),ti},Vt={isAbs:o=>o.charAt(0)==="/",splitPath:o=>{var h=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return h.exec(o).slice(1)},normalizeArray:(o,h)=>{for(var p=0,b=o.length-1;b>=0;b--){var x=o[b];x==="."?o.splice(b,1):x===".."?(o.splice(b,1),p++):p&&(o.splice(b,1),p--)}if(h)for(;p;p--)o.unshift("..");return o},normalize:o=>{var h=Vt.isAbs(o),p=o.slice(-1)==="/";return o=Vt.normalizeArray(o.split("/").filter(b=>!!b),!h).join("/"),!o&&!h&&(o="."),o&&p&&(o+="/"),(h?"/":"")+o},dirname:o=>{var h=Vt.splitPath(o),p=h[0],b=h[1];return!p&&!b?".":(b&&(b=b.slice(0,-1)),p+b)},basename:o=>o&&o.match(/([^\/]+|\/)\/*$/)[1],join:(...o)=>Vt.normalize(o.join("/")),join2:(o,h)=>Vt.normalize(o+"/"+h)},Yl=()=>{if(r){var o=l("crypto");return h=>o.randomFillSync(h)}return h=>crypto.getRandomValues(h)},uo=o=>{(uo=Yl())(o)},Ds={resolve:(...o)=>{for(var h="",p=!1,b=o.length-1;b>=-1&&!p;b--){var x=b>=0?o[b]:P.cwd();if(typeof x!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!x)return"";h=x+"/"+h,p=Vt.isAbs(x)}return h=Vt.normalizeArray(h.split("/").filter(A=>!!A),!p).join("/"),(p?"/":"")+h||"."},relative:(o,h)=>{o=Ds.resolve(o).slice(1),h=Ds.resolve(h).slice(1);function p(Z){for(var re=0;re<Z.length&&Z[re]==="";re++);for(var me=Z.length-1;me>=0&&Z[me]==="";me--);return re>me?[]:Z.slice(re,me-re+1)}for(var b=p(o.split("/")),x=p(h.split("/")),A=Math.min(b.length,x.length),L=A,D=0;D<A;D++)if(b[D]!==x[D]){L=D;break}for(var B=[],D=L;D<b.length;D++)B.push("..");return B=B.concat(x.slice(L)),B.join("/")}},fo=[],Ns=o=>{for(var h=0,p=0;p<o.length;++p){var b=o.charCodeAt(p);b<=127?h++:b<=2047?h+=2:b>=55296&&b<=57343?(h+=4,++p):h+=3}return h},po=(o,h,p,b)=>{if(T(typeof o=="string",`stringToUTF8Array expects a string (got ${typeof o})`),!(b>0))return 0;for(var x=p,A=p+b-1,L=0;L<o.length;++L){var D=o.codePointAt(L);if(D<=127){if(p>=A)break;h[p++]=D}else if(D<=2047){if(p+1>=A)break;h[p++]=192|D>>6,h[p++]=128|D&63}else if(D<=65535){if(p+2>=A)break;h[p++]=224|D>>12,h[p++]=128|D>>6&63,h[p++]=128|D&63}else{if(p+3>=A)break;D>1114111&&Ge("Invalid Unicode code point "+Me(D)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),h[p++]=240|D>>18,h[p++]=128|D>>12&63,h[p++]=128|D>>6&63,h[p++]=128|D&63,L++}}return h[p]=0,p-x},N=(o,h,p)=>{var b=p>0?p:Ns(o)+1,x=new Array(b),A=po(o,x,0,x.length);return h&&(x.length=A),x},Y=()=>{if(!fo.length){var o=null;if(r){var h=256,p=Buffer.alloc(h),b=0,x=process.stdin.fd;try{b=E.readSync(x,p,0,h)}catch(A){if(A.toString().includes("EOF"))b=0;else throw A}b>0&&(o=p.slice(0,b).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(o=window.prompt("Input: "),o!==null&&(o+=`
`));if(!o)return null;fo=N(o,!0)}return fo.shift()},ue={ttys:[],init(){},shutdown(){},register(o,h){ue.ttys[o]={input:[],output:[],ops:h},P.registerDevice(o,ue.stream_ops)},stream_ops:{open(o){var h=ue.ttys[o.node.rdev];if(!h)throw new P.ErrnoError(43);o.tty=h,o.seekable=!1},close(o){o.tty.ops.fsync(o.tty)},fsync(o){o.tty.ops.fsync(o.tty)},read(o,h,p,b,x){if(!o.tty||!o.tty.ops.get_char)throw new P.ErrnoError(60);for(var A=0,L=0;L<b;L++){var D;try{D=o.tty.ops.get_char(o.tty)}catch{throw new P.ErrnoError(29)}if(D===void 0&&A===0)throw new P.ErrnoError(6);if(D==null)break;A++,h[p+L]=D}return A&&(o.node.atime=Date.now()),A},write(o,h,p,b,x){if(!o.tty||!o.tty.ops.put_char)throw new P.ErrnoError(60);try{for(var A=0;A<b;A++)o.tty.ops.put_char(o.tty,h[p+A])}catch{throw new P.ErrnoError(29)}return b&&(o.node.mtime=o.node.ctime=Date.now()),A}},default_tty_ops:{get_char(o){return Y()},put_char(o,h){h===null||h===10?(R(Ce(o.output)),o.output=[]):h!=0&&o.output.push(h)},fsync(o){o.output?.length>0&&(R(Ce(o.output)),o.output=[])},ioctl_tcgets(o){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(o,h,p){return 0},ioctl_tiocgwinsz(o){return[24,80]}},default_tty1_ops:{put_char(o,h){h===null||h===10?(M(Ce(o.output)),o.output=[]):h!=0&&o.output.push(h)},fsync(o){o.output?.length>0&&(M(Ce(o.output)),o.output=[])}}},le=o=>{Se("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},J={ops_table:null,mount(o){return J.createNode(null,"/",16895,0)},createNode(o,h,p,b){if(P.isBlkdev(p)||P.isFIFO(p))throw new P.ErrnoError(63);J.ops_table||={dir:{node:{getattr:J.node_ops.getattr,setattr:J.node_ops.setattr,lookup:J.node_ops.lookup,mknod:J.node_ops.mknod,rename:J.node_ops.rename,unlink:J.node_ops.unlink,rmdir:J.node_ops.rmdir,readdir:J.node_ops.readdir,symlink:J.node_ops.symlink},stream:{llseek:J.stream_ops.llseek}},file:{node:{getattr:J.node_ops.getattr,setattr:J.node_ops.setattr},stream:{llseek:J.stream_ops.llseek,read:J.stream_ops.read,write:J.stream_ops.write,mmap:J.stream_ops.mmap,msync:J.stream_ops.msync}},link:{node:{getattr:J.node_ops.getattr,setattr:J.node_ops.setattr,readlink:J.node_ops.readlink},stream:{}},chrdev:{node:{getattr:J.node_ops.getattr,setattr:J.node_ops.setattr},stream:P.chrdev_stream_ops}};var x=P.createNode(o,h,p,b);return P.isDir(x.mode)?(x.node_ops=J.ops_table.dir.node,x.stream_ops=J.ops_table.dir.stream,x.contents={}):P.isFile(x.mode)?(x.node_ops=J.ops_table.file.node,x.stream_ops=J.ops_table.file.stream,x.usedBytes=0,x.contents=null):P.isLink(x.mode)?(x.node_ops=J.ops_table.link.node,x.stream_ops=J.ops_table.link.stream):P.isChrdev(x.mode)&&(x.node_ops=J.ops_table.chrdev.node,x.stream_ops=J.ops_table.chrdev.stream),x.atime=x.mtime=x.ctime=Date.now(),o&&(o.contents[h]=x,o.atime=o.mtime=o.ctime=x.atime),x},getFileDataAsTypedArray(o){return o.contents?o.contents.subarray?o.contents.subarray(0,o.usedBytes):new Uint8Array(o.contents):new Uint8Array(0)},expandFileStorage(o,h){var p=o.contents?o.contents.length:0;if(!(p>=h)){var b=1024*1024;h=Math.max(h,p*(p<b?2:1.125)>>>0),p!=0&&(h=Math.max(h,256));var x=o.contents;o.contents=new Uint8Array(h),o.usedBytes>0&&o.contents.set(x.subarray(0,o.usedBytes),0)}},resizeFileStorage(o,h){if(o.usedBytes!=h)if(h==0)o.contents=null,o.usedBytes=0;else{var p=o.contents;o.contents=new Uint8Array(h),p&&o.contents.set(p.subarray(0,Math.min(h,o.usedBytes))),o.usedBytes=h}},node_ops:{getattr(o){var h={};return h.dev=P.isChrdev(o.mode)?o.id:1,h.ino=o.id,h.mode=o.mode,h.nlink=1,h.uid=0,h.gid=0,h.rdev=o.rdev,P.isDir(o.mode)?h.size=4096:P.isFile(o.mode)?h.size=o.usedBytes:P.isLink(o.mode)?h.size=o.link.length:h.size=0,h.atime=new Date(o.atime),h.mtime=new Date(o.mtime),h.ctime=new Date(o.ctime),h.blksize=4096,h.blocks=Math.ceil(h.size/h.blksize),h},setattr(o,h){for(let p of["mode","atime","mtime","ctime"])h[p]!=null&&(o[p]=h[p]);h.size!==void 0&&J.resizeFileStorage(o,h.size)},lookup(o,h){throw new P.ErrnoError(44)},mknod(o,h,p,b){return J.createNode(o,h,p,b)},rename(o,h,p){var b;try{b=P.lookupNode(h,p)}catch{}if(b){if(P.isDir(o.mode))for(var x in b.contents)throw new P.ErrnoError(55);P.hashRemoveNode(b)}delete o.parent.contents[o.name],h.contents[p]=o,o.name=p,h.ctime=h.mtime=o.parent.ctime=o.parent.mtime=Date.now()},unlink(o,h){delete o.contents[h],o.ctime=o.mtime=Date.now()},rmdir(o,h){var p=P.lookupNode(o,h);for(var b in p.contents)throw new P.ErrnoError(55);delete o.contents[h],o.ctime=o.mtime=Date.now()},readdir(o){return[".","..",...Object.keys(o.contents)]},symlink(o,h,p){var b=J.createNode(o,h,41471,0);return b.link=p,b},readlink(o){if(!P.isLink(o.mode))throw new P.ErrnoError(28);return o.link}},stream_ops:{read(o,h,p,b,x){var A=o.node.contents;if(x>=o.node.usedBytes)return 0;var L=Math.min(o.node.usedBytes-x,b);if(T(L>=0),L>8&&A.subarray)h.set(A.subarray(x,x+L),p);else for(var D=0;D<L;D++)h[p+D]=A[x+D];return L},write(o,h,p,b,x,A){if(T(!(h instanceof ArrayBuffer)),h.buffer===We.buffer&&(A=!1),!b)return 0;var L=o.node;if(L.mtime=L.ctime=Date.now(),h.subarray&&(!L.contents||L.contents.subarray)){if(A)return T(x===0,"canOwn must imply no weird position inside the file"),L.contents=h.subarray(p,p+b),L.usedBytes=b,b;if(L.usedBytes===0&&x===0)return L.contents=h.slice(p,p+b),L.usedBytes=b,b;if(x+b<=L.usedBytes)return L.contents.set(h.subarray(p,p+b),x),b}if(J.expandFileStorage(L,x+b),L.contents.subarray&&h.subarray)L.contents.set(h.subarray(p,p+b),x);else for(var D=0;D<b;D++)L.contents[x+D]=h[p+D];return L.usedBytes=Math.max(L.usedBytes,x+b),b},llseek(o,h,p){var b=h;if(p===1?b+=o.position:p===2&&P.isFile(o.node.mode)&&(b+=o.node.usedBytes),b<0)throw new P.ErrnoError(28);return b},mmap(o,h,p,b,x){if(!P.isFile(o.node.mode))throw new P.ErrnoError(43);var A,L,D=o.node.contents;if(!(x&2)&&D&&D.buffer===We.buffer)L=!1,A=D.byteOffset;else{if(L=!0,A=le(h),!A)throw new P.ErrnoError(48);D&&((p>0||p+h<D.length)&&(D.subarray?D=D.subarray(p,p+h):D=Array.prototype.slice.call(D,p,p+h)),We.set(D,A))}return{ptr:A,allocated:L}},msync(o,h,p,b,x){return J.stream_ops.write(o,h,0,b,p,!1),0}}},je=async o=>{var h=await _(o);return T(h,`Loading data file "${o}" failed (no arrayBuffer).`),new Uint8Array(h)},st=(...o)=>P.createDataFile(...o),Xe=o=>{for(var h=o;;){if(!K[o])return o;o=h+Math.random()}},Je=[],ht=(o,h,p,b)=>{typeof Browser<"u"&&Browser.init();var x=!1;return Je.forEach(A=>{x||A.canHandle(h)&&(A.handle(o,h,p,b),x=!0)}),x},mt=(o,h,p,b,x,A,L,D,B,Z)=>{var re=h?Ds.resolve(Vt.join2(o,h)):o,me=Xe(`cp ${re}`);function ve(ye){function De(ut){Z?.(),D||st(o,h,ut,b,x,B),A?.(),Ke(me)}ht(ye,re,De,()=>{L?.(),Ke(me)})||De(ye)}Ee(me),typeof p=="string"?je(p).then(ve,L):ve(p)},Lt=o=>{var h={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},p=h[o];if(typeof p>"u")throw new Error(`Unknown file open mode: ${o}`);return p},rt=(o,h)=>{var p=0;return o&&(p|=365),h&&(p|=146),p},Rt=o=>ft(vp(o)),Qt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},P={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(o){super(Ae?Rt(o):""),this.errno=o;for(var h in Qt)if(Qt[h]===o){this.code=h;break}}},FSStream:class{shared={};get object(){return this.node}set object(o){this.node=o}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(o){this.shared.flags=o}get position(){return this.shared.position}set position(o){this.shared.position=o}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(o,h,p,b){o||(o=this),this.parent=o,this.mount=o.mount,this.id=P.nextInode++,this.name=h,this.mode=p,this.rdev=b,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(o){o?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(o){o?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return P.isDir(this.mode)}get isDevice(){return P.isChrdev(this.mode)}},lookupPath(o,h={}){if(!o)throw new P.ErrnoError(44);h.follow_mount??=!0,Vt.isAbs(o)||(o=P.cwd()+"/"+o);e:for(var p=0;p<40;p++){for(var b=o.split("/").filter(Z=>!!Z),x=P.root,A="/",L=0;L<b.length;L++){var D=L===b.length-1;if(D&&h.parent)break;if(b[L]!=="."){if(b[L]===".."){if(A=Vt.dirname(A),P.isRoot(x)){o=A+"/"+b.slice(L+1).join("/");continue e}else x=x.parent;continue}A=Vt.join2(A,b[L]);try{x=P.lookupNode(x,b[L])}catch(Z){if(Z?.errno===44&&D&&h.noent_okay)return{path:A};throw Z}if(P.isMountpoint(x)&&(!D||h.follow_mount)&&(x=x.mounted.root),P.isLink(x.mode)&&(!D||h.follow)){if(!x.node_ops.readlink)throw new P.ErrnoError(52);var B=x.node_ops.readlink(x);Vt.isAbs(B)||(B=Vt.dirname(A)+"/"+B),o=B+"/"+b.slice(L+1).join("/");continue e}}}return{path:A,node:x}}throw new P.ErrnoError(32)},getPath(o){for(var h;;){if(P.isRoot(o)){var p=o.mount.mountpoint;return h?p[p.length-1]!=="/"?`${p}/${h}`:p+h:p}h=h?`${o.name}/${h}`:o.name,o=o.parent}},hashName(o,h){for(var p=0,b=0;b<h.length;b++)p=(p<<5)-p+h.charCodeAt(b)|0;return(o+p>>>0)%P.nameTable.length},hashAddNode(o){var h=P.hashName(o.parent.id,o.name);o.name_next=P.nameTable[h],P.nameTable[h]=o},hashRemoveNode(o){var h=P.hashName(o.parent.id,o.name);if(P.nameTable[h]===o)P.nameTable[h]=o.name_next;else for(var p=P.nameTable[h];p;){if(p.name_next===o){p.name_next=o.name_next;break}p=p.name_next}},lookupNode(o,h){var p=P.mayLookup(o);if(p)throw new P.ErrnoError(p);for(var b=P.hashName(o.id,h),x=P.nameTable[b];x;x=x.name_next){var A=x.name;if(x.parent.id===o.id&&A===h)return x}return P.lookup(o,h)},createNode(o,h,p,b){T(typeof o=="object");var x=new P.FSNode(o,h,p,b);return P.hashAddNode(x),x},destroyNode(o){P.hashRemoveNode(o)},isRoot(o){return o===o.parent},isMountpoint(o){return!!o.mounted},isFile(o){return(o&61440)===32768},isDir(o){return(o&61440)===16384},isLink(o){return(o&61440)===40960},isChrdev(o){return(o&61440)===8192},isBlkdev(o){return(o&61440)===24576},isFIFO(o){return(o&61440)===4096},isSocket(o){return(o&49152)===49152},flagsToPermissionString(o){var h=["r","w","rw"][o&3];return o&512&&(h+="w"),h},nodePermissions(o,h){return P.ignorePermissions?0:h.includes("r")&&!(o.mode&292)||h.includes("w")&&!(o.mode&146)||h.includes("x")&&!(o.mode&73)?2:0},mayLookup(o){if(!P.isDir(o.mode))return 54;var h=P.nodePermissions(o,"x");return h||(o.node_ops.lookup?0:2)},mayCreate(o,h){if(!P.isDir(o.mode))return 54;try{var p=P.lookupNode(o,h);return 20}catch{}return P.nodePermissions(o,"wx")},mayDelete(o,h,p){var b;try{b=P.lookupNode(o,h)}catch(A){return A.errno}var x=P.nodePermissions(o,"wx");if(x)return x;if(p){if(!P.isDir(b.mode))return 54;if(P.isRoot(b)||P.getPath(b)===P.cwd())return 10}else if(P.isDir(b.mode))return 31;return 0},mayOpen(o,h){return o?P.isLink(o.mode)?32:P.isDir(o.mode)&&(P.flagsToPermissionString(h)!=="r"||h&576)?31:P.nodePermissions(o,P.flagsToPermissionString(h)):44},checkOpExists(o,h){if(!o)throw new P.ErrnoError(h);return o},MAX_OPEN_FDS:4096,nextfd(){for(var o=0;o<=P.MAX_OPEN_FDS;o++)if(!P.streams[o])return o;throw new P.ErrnoError(33)},getStreamChecked(o){var h=P.getStream(o);if(!h)throw new P.ErrnoError(8);return h},getStream:o=>P.streams[o],createStream(o,h=-1){return T(h>=-1),o=Object.assign(new P.FSStream,o),h==-1&&(h=P.nextfd()),o.fd=h,P.streams[h]=o,o},closeStream(o){P.streams[o]=null},dupStream(o,h=-1){var p=P.createStream(o,h);return p.stream_ops?.dup?.(p),p},doSetAttr(o,h,p){var b=o?.stream_ops.setattr,x=b?o:h;b??=h.node_ops.setattr,P.checkOpExists(b,63),b(x,p)},chrdev_stream_ops:{open(o){var h=P.getDevice(o.node.rdev);o.stream_ops=h.stream_ops,o.stream_ops.open?.(o)},llseek(){throw new P.ErrnoError(70)}},major:o=>o>>8,minor:o=>o&255,makedev:(o,h)=>o<<8|h,registerDevice(o,h){P.devices[o]={stream_ops:h}},getDevice:o=>P.devices[o],getMounts(o){for(var h=[],p=[o];p.length;){var b=p.pop();h.push(b),p.push(...b.mounts)}return h},syncfs(o,h){typeof o=="function"&&(h=o,o=!1),P.syncFSRequests++,P.syncFSRequests>1&&M(`warning: ${P.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var p=P.getMounts(P.root.mount),b=0;function x(L){return T(P.syncFSRequests>0),P.syncFSRequests--,h(L)}function A(L){if(L)return A.errored?void 0:(A.errored=!0,x(L));++b>=p.length&&x(null)}p.forEach(L=>{if(!L.type.syncfs)return A(null);L.type.syncfs(L,o,A)})},mount(o,h,p){if(typeof o=="string")throw o;var b=p==="/",x=!p,A;if(b&&P.root)throw new P.ErrnoError(10);if(!b&&!x){var L=P.lookupPath(p,{follow_mount:!1});if(p=L.path,A=L.node,P.isMountpoint(A))throw new P.ErrnoError(10);if(!P.isDir(A.mode))throw new P.ErrnoError(54)}var D={type:o,opts:h,mountpoint:p,mounts:[]},B=o.mount(D);return B.mount=D,D.root=B,b?P.root=B:A&&(A.mounted=D,A.mount&&A.mount.mounts.push(D)),B},unmount(o){var h=P.lookupPath(o,{follow_mount:!1});if(!P.isMountpoint(h.node))throw new P.ErrnoError(28);var p=h.node,b=p.mounted,x=P.getMounts(b);Object.keys(P.nameTable).forEach(L=>{for(var D=P.nameTable[L];D;){var B=D.name_next;x.includes(D.mount)&&P.destroyNode(D),D=B}}),p.mounted=null;var A=p.mount.mounts.indexOf(b);T(A!==-1),p.mount.mounts.splice(A,1)},lookup(o,h){return o.node_ops.lookup(o,h)},mknod(o,h,p){var b=P.lookupPath(o,{parent:!0}),x=b.node,A=Vt.basename(o);if(!A)throw new P.ErrnoError(28);if(A==="."||A==="..")throw new P.ErrnoError(20);var L=P.mayCreate(x,A);if(L)throw new P.ErrnoError(L);if(!x.node_ops.mknod)throw new P.ErrnoError(63);return x.node_ops.mknod(x,A,h,p)},statfs(o){return P.statfsNode(P.lookupPath(o,{follow:!0}).node)},statfsStream(o){return P.statfsNode(o.node)},statfsNode(o){var h={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:P.nextInode,ffree:P.nextInode-1,fsid:42,flags:2,namelen:255};return o.node_ops.statfs&&Object.assign(h,o.node_ops.statfs(o.mount.opts.root)),h},create(o,h=438){return h&=4095,h|=32768,P.mknod(o,h,0)},mkdir(o,h=511){return h&=1023,h|=16384,P.mknod(o,h,0)},mkdirTree(o,h){var p=o.split("/"),b="";for(var x of p)if(x){(b||Vt.isAbs(o))&&(b+="/"),b+=x;try{P.mkdir(b,h)}catch(A){if(A.errno!=20)throw A}}},mkdev(o,h,p){return typeof p>"u"&&(p=h,h=438),h|=8192,P.mknod(o,h,p)},symlink(o,h){if(!Ds.resolve(o))throw new P.ErrnoError(44);var p=P.lookupPath(h,{parent:!0}),b=p.node;if(!b)throw new P.ErrnoError(44);var x=Vt.basename(h),A=P.mayCreate(b,x);if(A)throw new P.ErrnoError(A);if(!b.node_ops.symlink)throw new P.ErrnoError(63);return b.node_ops.symlink(b,x,o)},rename(o,h){var p=Vt.dirname(o),b=Vt.dirname(h),x=Vt.basename(o),A=Vt.basename(h),L,D,B;if(L=P.lookupPath(o,{parent:!0}),D=L.node,L=P.lookupPath(h,{parent:!0}),B=L.node,!D||!B)throw new P.ErrnoError(44);if(D.mount!==B.mount)throw new P.ErrnoError(75);var Z=P.lookupNode(D,x),re=Ds.relative(o,b);if(re.charAt(0)!==".")throw new P.ErrnoError(28);if(re=Ds.relative(h,p),re.charAt(0)!==".")throw new P.ErrnoError(55);var me;try{me=P.lookupNode(B,A)}catch{}if(Z!==me){var ve=P.isDir(Z.mode),ye=P.mayDelete(D,x,ve);if(ye)throw new P.ErrnoError(ye);if(ye=me?P.mayDelete(B,A,ve):P.mayCreate(B,A),ye)throw new P.ErrnoError(ye);if(!D.node_ops.rename)throw new P.ErrnoError(63);if(P.isMountpoint(Z)||me&&P.isMountpoint(me))throw new P.ErrnoError(10);if(B!==D&&(ye=P.nodePermissions(D,"w"),ye))throw new P.ErrnoError(ye);P.hashRemoveNode(Z);try{D.node_ops.rename(Z,B,A),Z.parent=B}catch(De){throw De}finally{P.hashAddNode(Z)}}},rmdir(o){var h=P.lookupPath(o,{parent:!0}),p=h.node,b=Vt.basename(o),x=P.lookupNode(p,b),A=P.mayDelete(p,b,!0);if(A)throw new P.ErrnoError(A);if(!p.node_ops.rmdir)throw new P.ErrnoError(63);if(P.isMountpoint(x))throw new P.ErrnoError(10);p.node_ops.rmdir(p,b),P.destroyNode(x)},readdir(o){var h=P.lookupPath(o,{follow:!0}),p=h.node,b=P.checkOpExists(p.node_ops.readdir,54);return b(p)},unlink(o){var h=P.lookupPath(o,{parent:!0}),p=h.node;if(!p)throw new P.ErrnoError(44);var b=Vt.basename(o),x=P.lookupNode(p,b),A=P.mayDelete(p,b,!1);if(A)throw new P.ErrnoError(A);if(!p.node_ops.unlink)throw new P.ErrnoError(63);if(P.isMountpoint(x))throw new P.ErrnoError(10);p.node_ops.unlink(p,b),P.destroyNode(x)},readlink(o){var h=P.lookupPath(o),p=h.node;if(!p)throw new P.ErrnoError(44);if(!p.node_ops.readlink)throw new P.ErrnoError(28);return p.node_ops.readlink(p)},stat(o,h){var p=P.lookupPath(o,{follow:!h}),b=p.node,x=P.checkOpExists(b.node_ops.getattr,63);return x(b)},fstat(o){var h=P.getStreamChecked(o),p=h.node,b=h.stream_ops.getattr,x=b?h:p;return b??=p.node_ops.getattr,P.checkOpExists(b,63),b(x)},lstat(o){return P.stat(o,!0)},doChmod(o,h,p,b){P.doSetAttr(o,h,{mode:p&4095|h.mode&-4096,ctime:Date.now(),dontFollow:b})},chmod(o,h,p){var b;if(typeof o=="string"){var x=P.lookupPath(o,{follow:!p});b=x.node}else b=o;P.doChmod(null,b,h,p)},lchmod(o,h){P.chmod(o,h,!0)},fchmod(o,h){var p=P.getStreamChecked(o);P.doChmod(p,p.node,h,!1)},doChown(o,h,p){P.doSetAttr(o,h,{timestamp:Date.now(),dontFollow:p})},chown(o,h,p,b){var x;if(typeof o=="string"){var A=P.lookupPath(o,{follow:!b});x=A.node}else x=o;P.doChown(null,x,b)},lchown(o,h,p){P.chown(o,h,p,!0)},fchown(o,h,p){var b=P.getStreamChecked(o);P.doChown(b,b.node,!1)},doTruncate(o,h,p){if(P.isDir(h.mode))throw new P.ErrnoError(31);if(!P.isFile(h.mode))throw new P.ErrnoError(28);var b=P.nodePermissions(h,"w");if(b)throw new P.ErrnoError(b);P.doSetAttr(o,h,{size:p,timestamp:Date.now()})},truncate(o,h){if(h<0)throw new P.ErrnoError(28);var p;if(typeof o=="string"){var b=P.lookupPath(o,{follow:!0});p=b.node}else p=o;P.doTruncate(null,p,h)},ftruncate(o,h){var p=P.getStreamChecked(o);if(h<0||(p.flags&2097155)===0)throw new P.ErrnoError(28);P.doTruncate(p,p.node,h)},utime(o,h,p){var b=P.lookupPath(o,{follow:!0}),x=b.node,A=P.checkOpExists(x.node_ops.setattr,63);A(x,{atime:h,mtime:p})},open(o,h,p=438){if(o==="")throw new P.ErrnoError(44);h=typeof h=="string"?Lt(h):h,h&64?p=p&4095|32768:p=0;var b,x;if(typeof o=="object")b=o;else{x=o.endsWith("/");var A=P.lookupPath(o,{follow:!(h&131072),noent_okay:!0});b=A.node,o=A.path}var L=!1;if(h&64)if(b){if(h&128)throw new P.ErrnoError(20)}else{if(x)throw new P.ErrnoError(31);b=P.mknod(o,p|511,0),L=!0}if(!b)throw new P.ErrnoError(44);if(P.isChrdev(b.mode)&&(h&=-513),h&65536&&!P.isDir(b.mode))throw new P.ErrnoError(54);if(!L){var D=P.mayOpen(b,h);if(D)throw new P.ErrnoError(D)}h&512&&!L&&P.truncate(b,0),h&=-131713;var B=P.createStream({node:b,path:P.getPath(b),flags:h,seekable:!0,position:0,stream_ops:b.stream_ops,ungotten:[],error:!1});return B.stream_ops.open&&B.stream_ops.open(B),L&&P.chmod(b,p&511),t.logReadFiles&&!(h&1)&&(o in P.readFiles||(P.readFiles[o]=1)),B},close(o){if(P.isClosed(o))throw new P.ErrnoError(8);o.getdents&&(o.getdents=null);try{o.stream_ops.close&&o.stream_ops.close(o)}catch(h){throw h}finally{P.closeStream(o.fd)}o.fd=null},isClosed(o){return o.fd===null},llseek(o,h,p){if(P.isClosed(o))throw new P.ErrnoError(8);if(!o.seekable||!o.stream_ops.llseek)throw new P.ErrnoError(70);if(p!=0&&p!=1&&p!=2)throw new P.ErrnoError(28);return o.position=o.stream_ops.llseek(o,h,p),o.ungotten=[],o.position},read(o,h,p,b,x){if(T(p>=0),b<0||x<0)throw new P.ErrnoError(28);if(P.isClosed(o))throw new P.ErrnoError(8);if((o.flags&2097155)===1)throw new P.ErrnoError(8);if(P.isDir(o.node.mode))throw new P.ErrnoError(31);if(!o.stream_ops.read)throw new P.ErrnoError(28);var A=typeof x<"u";if(!A)x=o.position;else if(!o.seekable)throw new P.ErrnoError(70);var L=o.stream_ops.read(o,h,p,b,x);return A||(o.position+=L),L},write(o,h,p,b,x,A){if(T(p>=0),b<0||x<0)throw new P.ErrnoError(28);if(P.isClosed(o))throw new P.ErrnoError(8);if((o.flags&2097155)===0)throw new P.ErrnoError(8);if(P.isDir(o.node.mode))throw new P.ErrnoError(31);if(!o.stream_ops.write)throw new P.ErrnoError(28);o.seekable&&o.flags&1024&&P.llseek(o,0,2);var L=typeof x<"u";if(!L)x=o.position;else if(!o.seekable)throw new P.ErrnoError(70);var D=o.stream_ops.write(o,h,p,b,x,A);return L||(o.position+=D),D},mmap(o,h,p,b,x){if((b&2)!==0&&(x&2)===0&&(o.flags&2097155)!==2)throw new P.ErrnoError(2);if((o.flags&2097155)===1)throw new P.ErrnoError(2);if(!o.stream_ops.mmap)throw new P.ErrnoError(43);if(!h)throw new P.ErrnoError(28);return o.stream_ops.mmap(o,h,p,b,x)},msync(o,h,p,b,x){return T(p>=0),o.stream_ops.msync?o.stream_ops.msync(o,h,p,b,x):0},ioctl(o,h,p){if(!o.stream_ops.ioctl)throw new P.ErrnoError(59);return o.stream_ops.ioctl(o,h,p)},readFile(o,h={}){if(h.flags=h.flags||0,h.encoding=h.encoding||"binary",h.encoding!=="utf8"&&h.encoding!=="binary")throw new Error(`Invalid encoding type "${h.encoding}"`);var p=P.open(o,h.flags),b=P.stat(o),x=b.size,A=new Uint8Array(x);return P.read(p,A,0,x,0),h.encoding==="utf8"&&(A=Ce(A)),P.close(p),A},writeFile(o,h,p={}){p.flags=p.flags||577;var b=P.open(o,p.flags,p.mode);if(typeof h=="string"&&(h=new Uint8Array(N(h,!0))),ArrayBuffer.isView(h))P.write(b,h,0,h.byteLength,void 0,p.canOwn);else throw new Error("Unsupported data type");P.close(b)},cwd:()=>P.currentPath,chdir(o){var h=P.lookupPath(o,{follow:!0});if(h.node===null)throw new P.ErrnoError(44);if(!P.isDir(h.node.mode))throw new P.ErrnoError(54);var p=P.nodePermissions(h.node,"x");if(p)throw new P.ErrnoError(p);P.currentPath=h.path},createDefaultDirectories(){P.mkdir("/tmp"),P.mkdir("/home"),P.mkdir("/home/web_user")},createDefaultDevices(){P.mkdir("/dev"),P.registerDevice(P.makedev(1,3),{read:()=>0,write:(b,x,A,L,D)=>L,llseek:()=>0}),P.mkdev("/dev/null",P.makedev(1,3)),ue.register(P.makedev(5,0),ue.default_tty_ops),ue.register(P.makedev(6,0),ue.default_tty1_ops),P.mkdev("/dev/tty",P.makedev(5,0)),P.mkdev("/dev/tty1",P.makedev(6,0));var o=new Uint8Array(1024),h=0,p=()=>(h===0&&(uo(o),h=o.byteLength),o[--h]);P.createDevice("/dev","random",p),P.createDevice("/dev","urandom",p),P.mkdir("/dev/shm"),P.mkdir("/dev/shm/tmp")},createSpecialDirectories(){P.mkdir("/proc");var o=P.mkdir("/proc/self");P.mkdir("/proc/self/fd"),P.mount({mount(){var h=P.createNode(o,"fd",16895,73);return h.stream_ops={llseek:J.stream_ops.llseek},h.node_ops={lookup(p,b){var x=+b,A=P.getStreamChecked(x),L={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>A.path},id:x+1};return L.parent=L,L},readdir(){return Array.from(P.streams.entries()).filter(([p,b])=>b).map(([p,b])=>p.toString())}},h}},{},"/proc/self/fd")},createStandardStreams(o,h,p){o?P.createDevice("/dev","stdin",o):P.symlink("/dev/tty","/dev/stdin"),h?P.createDevice("/dev","stdout",null,h):P.symlink("/dev/tty","/dev/stdout"),p?P.createDevice("/dev","stderr",null,p):P.symlink("/dev/tty1","/dev/stderr");var b=P.open("/dev/stdin",0),x=P.open("/dev/stdout",1),A=P.open("/dev/stderr",1);T(b.fd===0,`invalid handle for stdin (${b.fd})`),T(x.fd===1,`invalid handle for stdout (${x.fd})`),T(A.fd===2,`invalid handle for stderr (${A.fd})`)},staticInit(){P.nameTable=new Array(4096),P.mount(J,{},"/"),P.createDefaultDirectories(),P.createDefaultDevices(),P.createSpecialDirectories(),P.filesystems={MEMFS:J}},init(o,h,p){T(!P.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),P.initialized=!0,o??=t.stdin,h??=t.stdout,p??=t.stderr,P.createStandardStreams(o,h,p)},quit(){P.initialized=!1,tu(0);for(var o of P.streams)o&&P.close(o)},findObject(o,h){var p=P.analyzePath(o,h);return p.exists?p.object:null},analyzePath(o,h){try{var p=P.lookupPath(o,{follow:!h});o=p.path}catch{}var b={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var p=P.lookupPath(o,{parent:!0});b.parentExists=!0,b.parentPath=p.path,b.parentObject=p.node,b.name=Vt.basename(o),p=P.lookupPath(o,{follow:!h}),b.exists=!0,b.path=p.path,b.object=p.node,b.name=p.node.name,b.isRoot=p.path==="/"}catch(x){b.error=x.errno}return b},createPath(o,h,p,b){o=typeof o=="string"?o:P.getPath(o);for(var x=h.split("/").reverse();x.length;){var A=x.pop();if(A){var L=Vt.join2(o,A);try{P.mkdir(L)}catch(D){if(D.errno!=20)throw D}o=L}}return L},createFile(o,h,p,b,x){var A=Vt.join2(typeof o=="string"?o:P.getPath(o),h),L=rt(b,x);return P.create(A,L)},createDataFile(o,h,p,b,x,A){var L=h;o&&(o=typeof o=="string"?o:P.getPath(o),L=h?Vt.join2(o,h):o);var D=rt(b,x),B=P.create(L,D);if(p){if(typeof p=="string"){for(var Z=new Array(p.length),re=0,me=p.length;re<me;++re)Z[re]=p.charCodeAt(re);p=Z}P.chmod(B,D|146);var ve=P.open(B,577);P.write(ve,p,0,p.length,0,A),P.close(ve),P.chmod(B,D)}},createDevice(o,h,p,b){var x=Vt.join2(typeof o=="string"?o:P.getPath(o),h),A=rt(!!p,!!b);P.createDevice.major??=64;var L=P.makedev(P.createDevice.major++,0);return P.registerDevice(L,{open(D){D.seekable=!1},close(D){b?.buffer?.length&&b(10)},read(D,B,Z,re,me){for(var ve=0,ye=0;ye<re;ye++){var De;try{De=p()}catch{throw new P.ErrnoError(29)}if(De===void 0&&ve===0)throw new P.ErrnoError(6);if(De==null)break;ve++,B[Z+ye]=De}return ve&&(D.node.atime=Date.now()),ve},write(D,B,Z,re,me){for(var ve=0;ve<re;ve++)try{b(B[Z+ve])}catch{throw new P.ErrnoError(29)}return re&&(D.node.mtime=D.node.ctime=Date.now()),ve}}),P.mkdev(x,A,L)},forceLoadFile(o){if(o.isDevice||o.isFolder||o.link||o.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{o.contents=w(o.url),o.usedBytes=o.contents.length}catch{throw new P.ErrnoError(29)}},createLazyFile(o,h,p,b,x){class A{lengthKnown=!1;chunks=[];get(ye){if(!(ye>this.length-1||ye<0)){var De=ye%this.chunkSize,ut=ye/this.chunkSize|0;return this.getter(ut)[De]}}setDataGetter(ye){this.getter=ye}cacheLength(){var ye=new XMLHttpRequest;if(ye.open("HEAD",p,!1),ye.send(null),!(ye.status>=200&&ye.status<300||ye.status===304))throw new Error("Couldn't load "+p+". Status: "+ye.status);var De=Number(ye.getResponseHeader("Content-length")),ut,Et=(ut=ye.getResponseHeader("Accept-Ranges"))&&ut==="bytes",St=(ut=ye.getResponseHeader("Content-Encoding"))&&ut==="gzip",Xt=1024*1024;Et||(Xt=De);var Nt=(dn,Sn)=>{if(dn>Sn)throw new Error("invalid range ("+dn+", "+Sn+") or no bytes requested!");if(Sn>De-1)throw new Error("only "+De+" bytes available! programmer error!");var Wt=new XMLHttpRequest;if(Wt.open("GET",p,!1),De!==Xt&&Wt.setRequestHeader("Range","bytes="+dn+"-"+Sn),Wt.responseType="arraybuffer",Wt.overrideMimeType&&Wt.overrideMimeType("text/plain; charset=x-user-defined"),Wt.send(null),!(Wt.status>=200&&Wt.status<300||Wt.status===304))throw new Error("Couldn't load "+p+". Status: "+Wt.status);return Wt.response!==void 0?new Uint8Array(Wt.response||[]):N(Wt.responseText||"",!0)},wn=this;wn.setDataGetter(dn=>{var Sn=dn*Xt,Wt=(dn+1)*Xt-1;if(Wt=Math.min(Wt,De-1),typeof wn.chunks[dn]>"u"&&(wn.chunks[dn]=Nt(Sn,Wt)),typeof wn.chunks[dn]>"u")throw new Error("doXHR failed!");return wn.chunks[dn]}),(St||!De)&&(Xt=De=1,De=this.getter(0).length,Xt=De,R("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=De,this._chunkSize=Xt,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!i)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var L=new A,D={isDevice:!1,contents:L}}else var D={isDevice:!1,url:p};var B=P.createFile(o,h,D,b,x);D.contents?B.contents=D.contents:D.url&&(B.contents=null,B.url=D.url),Object.defineProperties(B,{usedBytes:{get:function(){return this.contents.length}}});var Z={},re=Object.keys(B.stream_ops);re.forEach(ve=>{var ye=B.stream_ops[ve];Z[ve]=(...De)=>(P.forceLoadFile(B),ye(...De))});function me(ve,ye,De,ut,Et){var St=ve.node.contents;if(Et>=St.length)return 0;var Xt=Math.min(St.length-Et,ut);if(T(Xt>=0),St.slice)for(var Nt=0;Nt<Xt;Nt++)ye[De+Nt]=St[Et+Nt];else for(var Nt=0;Nt<Xt;Nt++)ye[De+Nt]=St.get(Et+Nt);return Xt}return Z.read=(ve,ye,De,ut,Et)=>(P.forceLoadFile(B),me(ve,ye,De,ut,Et)),Z.mmap=(ve,ye,De,ut,Et)=>{P.forceLoadFile(B);var St=le(ye);if(!St)throw new P.ErrnoError(48);return me(ve,We,St,ye,De),{ptr:St,allocated:!0}},B.stream_ops=Z,B},absolutePath(){Se("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){Se("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){Se("FS.createLink has been removed; use FS.symlink instead")},joinPath(){Se("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){Se("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){Se("FS.standardizePath has been removed; use PATH.normalize instead")}},pt={DEFAULT_POLLMASK:5,calculateAt(o,h,p){if(Vt.isAbs(h))return h;var b;if(o===-100)b=P.cwd();else{var x=pt.getStreamFromFD(o);b=x.path}if(h.length==0){if(!p)throw new P.ErrnoError(44);return b}return b+"/"+h},writeStat(o,h){he[o>>2]=h.dev,he[o+4>>2]=h.mode,Pe[o+8>>2]=h.nlink,he[o+12>>2]=h.uid,he[o+16>>2]=h.gid,he[o+20>>2]=h.rdev,ne[o+24>>3]=BigInt(h.size),he[o+32>>2]=4096,he[o+36>>2]=h.blocks;var p=h.atime.getTime(),b=h.mtime.getTime(),x=h.ctime.getTime();return ne[o+40>>3]=BigInt(Math.floor(p/1e3)),Pe[o+48>>2]=p%1e3*1e3*1e3,ne[o+56>>3]=BigInt(Math.floor(b/1e3)),Pe[o+64>>2]=b%1e3*1e3*1e3,ne[o+72>>3]=BigInt(Math.floor(x/1e3)),Pe[o+80>>2]=x%1e3*1e3*1e3,ne[o+88>>3]=BigInt(h.ino),0},writeStatFs(o,h){he[o+4>>2]=h.bsize,he[o+40>>2]=h.bsize,he[o+8>>2]=h.blocks,he[o+12>>2]=h.bfree,he[o+16>>2]=h.bavail,he[o+20>>2]=h.files,he[o+24>>2]=h.ffree,he[o+28>>2]=h.fsid,he[o+44>>2]=h.flags,he[o+36>>2]=h.namelen},doMsync(o,h,p,b,x){if(!P.isFile(h.node.mode))throw new P.ErrnoError(43);if(b&2)return 0;var A=Ie.slice(o,o+p);P.msync(h,A,x,p,b)},getStreamFromFD(o){var h=P.getStreamChecked(o);return h},varargs:void 0,getStr(o){var h=ft(o);return h}};function yn(o,h,p){try{var b=pt.getStreamFromFD(o);if(T(!p),b.fd===h)return-28;if(h<0||h>=P.MAX_OPEN_FDS)return-8;var x=P.getStream(h);return x&&P.close(x),P.dupStream(b,h).fd}catch(A){if(typeof P>"u"||A.name!=="ErrnoError")throw A;return-A.errno}}var nt=()=>{T(pt.varargs!=null);var o=he[+pt.varargs>>2];return pt.varargs+=4,o},hn=nt;function Ot(o,h,p){pt.varargs=p;try{var b=pt.getStreamFromFD(o);switch(h){case 0:{var x=nt();if(x<0)return-28;for(;P.streams[x];)x++;var A;return A=P.dupStream(b,x),A.fd}case 1:case 2:return 0;case 3:return b.flags;case 4:{var x=nt();return b.flags|=x,0}case 12:{var x=hn(),L=0;return Le[x+L>>1]=2,0}case 13:case 14:return 0}return-28}catch(D){if(typeof P>"u"||D.name!=="ErrnoError")throw D;return-D.errno}}function rs(o,h){try{return pt.writeStat(h,P.fstat(o))}catch(p){if(typeof P>"u"||p.name!=="ErrnoError")throw p;return-p.errno}}function xn(o,h,p){pt.varargs=p;try{var b=pt.getStreamFromFD(o);switch(h){case 21509:return b.tty?0:-59;case 21505:{if(!b.tty)return-59;if(b.tty.ops.ioctl_tcgets){var x=b.tty.ops.ioctl_tcgets(b),A=hn();he[A>>2]=x.c_iflag||0,he[A+4>>2]=x.c_oflag||0,he[A+8>>2]=x.c_cflag||0,he[A+12>>2]=x.c_lflag||0;for(var L=0;L<32;L++)We[A+L+17]=x.c_cc[L]||0;return 0}return 0}case 21510:case 21511:case 21512:return b.tty?0:-59;case 21506:case 21507:case 21508:{if(!b.tty)return-59;if(b.tty.ops.ioctl_tcsets){for(var A=hn(),D=he[A>>2],B=he[A+4>>2],Z=he[A+8>>2],re=he[A+12>>2],me=[],L=0;L<32;L++)me.push(We[A+L+17]);return b.tty.ops.ioctl_tcsets(b.tty,h,{c_iflag:D,c_oflag:B,c_cflag:Z,c_lflag:re,c_cc:me})}return 0}case 21519:{if(!b.tty)return-59;var A=hn();return he[A>>2]=0,0}case 21520:return b.tty?-28:-59;case 21531:{var A=hn();return P.ioctl(b,h,A)}case 21523:{if(!b.tty)return-59;if(b.tty.ops.ioctl_tiocgwinsz){var ve=b.tty.ops.ioctl_tiocgwinsz(b.tty),A=hn();Le[A>>1]=ve[0],Le[A+2>>1]=ve[1]}return 0}case 21524:return b.tty?0:-59;case 21515:return b.tty?0:-59;default:return-28}}catch(ye){if(typeof P>"u"||ye.name!=="ErrnoError")throw ye;return-ye.errno}}function na(o,h){try{return o=pt.getStr(o),pt.writeStat(h,P.lstat(o))}catch(p){if(typeof P>"u"||p.name!=="ErrnoError")throw p;return-p.errno}}function Pi(o,h,p,b){try{h=pt.getStr(h);var x=b&256,A=b&4096;return b=b&-6401,T(!b,`unknown flags in __syscall_newfstatat: ${b}`),h=pt.calculateAt(o,h,A),pt.writeStat(p,x?P.lstat(h):P.stat(h))}catch(L){if(typeof P>"u"||L.name!=="ErrnoError")throw L;return-L.errno}}function as(o,h,p,b){pt.varargs=b;try{h=pt.getStr(h),h=pt.calculateAt(o,h);var x=b?nt():0;return P.open(h,p,x).fd}catch(A){if(typeof P>"u"||A.name!=="ErrnoError")throw A;return-A.errno}}function Dt(o,h){try{return o=pt.getStr(o),pt.writeStat(h,P.stat(o))}catch(p){if(typeof P>"u"||p.name!=="ErrnoError")throw p;return-p.errno}}var fn=()=>Se("native code called abort()"),Gt=o=>{for(var h="";;){var p=Ie[o++];if(!p)return h;h+=String.fromCharCode(p)}},Bt={},$t={},Ln={},ks=class extends Error{constructor(h){super(h),this.name="BindingError"}},Ft=o=>{throw new ks(o)};function H_(o,h,p={}){var b=h.name;if(o||Ft(`type "${b}" must have a positive integer typeid pointer`),$t.hasOwnProperty(o)){if(p.ignoreDuplicateRegistrations)return;Ft(`Cannot register type '${b}' twice`)}if($t[o]=h,delete Ln[o],Bt.hasOwnProperty(o)){var x=Bt[o];delete Bt[o],x.forEach(A=>A())}}function ni(o,h,p={}){if(h.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return H_(o,h,p)}var Wf=(o,h,p)=>{switch(h){case 1:return p?b=>We[b]:b=>Ie[b];case 2:return p?b=>Le[b>>1]:b=>et[b>>1];case 4:return p?b=>he[b>>2]:b=>Pe[b>>2];case 8:return p?b=>ne[b>>3]:b=>ge[b>>3];default:throw new TypeError(`invalid integer width (${h}): ${o}`)}},lr=o=>{if(o===null)return"null";var h=typeof o;return h==="object"||h==="array"||h==="function"?o.toString():""+o},qf=(o,h,p,b)=>{if(h<p||h>b)throw new TypeError(`Passing a number "${lr(h)}" from JS side to C/C++ side to an argument of type "${o}", which is outside the valid range [${p}, ${b}]!`)},V_=(o,h,p,b,x)=>{h=Gt(h);let A=b===0n,L=D=>D;if(A){let D=p*8;L=B=>BigInt.asUintN(D,B),x=L(x)}ni(o,{name:h,fromWireType:L,toWireType:(D,B)=>{if(typeof B=="number")B=BigInt(B);else if(typeof B!="bigint")throw new TypeError(`Cannot convert "${lr(B)}" to ${this.name}`);return qf(h,B,b,x),B},argPackAdvance:Ii,readValueFromPointer:Wf(h,p,!A),destructorFunction:null})},Ii=8,W_=(o,h,p,b)=>{h=Gt(h),ni(o,{name:h,fromWireType:function(x){return!!x},toWireType:function(x,A){return A?p:b},argPackAdvance:Ii,readValueFromPointer:function(x){return this.fromWireType(Ie[x])},destructorFunction:null})},q_=o=>({count:o.count,deleteScheduled:o.deleteScheduled,preservePointerOnDelete:o.preservePointerOnDelete,ptr:o.ptr,ptrType:o.ptrType,smartPtr:o.smartPtr,smartPtrType:o.smartPtrType}),Wh=o=>{function h(p){return p.$$.ptrType.registeredClass.name}Ft(h(o)+" instance already deleted")},qh=!1,jf=o=>{},j_=o=>{o.smartPtr?o.smartPtrType.rawDestructor(o.smartPtr):o.ptrType.registeredClass.rawDestructor(o.ptr)},Xf=o=>{o.count.value-=1;var h=o.count.value===0;h&&j_(o)},Kf=(o,h,p)=>{if(h===p)return o;if(p.baseClass===void 0)return null;var b=Kf(o,h,p.baseClass);return b===null?null:p.downcast(b)},$f={},X_={},K_=(o,h)=>{for(h===void 0&&Ft("ptr should not be undefined");o.baseClass;)h=o.upcast(h),o=o.baseClass;return h},$_=(o,h)=>(h=K_(o,h),X_[h]),Y_=class extends Error{constructor(h){super(h),this.name="InternalError"}},Jl=o=>{throw new Y_(o)},Zl=(o,h)=>{(!h.ptrType||!h.ptr)&&Jl("makeClassHandle requires ptr and ptrType");var p=!!h.smartPtrType,b=!!h.smartPtr;return p!==b&&Jl("Both smartPtrType and smartPtr must be specified"),h.count={value:1},mo(Object.create(o,{$$:{value:h,writable:!0}}))};function Yf(o){var h=this.getPointee(o);if(!h)return this.destructor(o),null;var p=$_(this.registeredClass,h);if(p!==void 0){if(p.$$.count.value===0)return p.$$.ptr=h,p.$$.smartPtr=o,p.clone();var b=p.clone();return this.destructor(o),b}function x(){return this.isSmartPointer?Zl(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:h,smartPtrType:this,smartPtr:o}):Zl(this.registeredClass.instancePrototype,{ptrType:this,ptr:o})}var A=this.registeredClass.getActualType(h),L=$f[A];if(!L)return x.call(this);var D;this.isConst?D=L.constPointerType:D=L.pointerType;var B=Kf(h,this.registeredClass,D.registeredClass);return B===null?x.call(this):this.isSmartPointer?Zl(D.registeredClass.instancePrototype,{ptrType:D,ptr:B,smartPtrType:this,smartPtr:o}):Zl(D.registeredClass.instancePrototype,{ptrType:D,ptr:B})}var mo=o=>typeof FinalizationRegistry>"u"?(mo=h=>h,o):(qh=new FinalizationRegistry(h=>{console.warn(h.leakWarning),Xf(h.$$)}),mo=h=>{var p=h.$$,b=!!p.smartPtr;if(b){var x={$$:p},A=p.ptrType.registeredClass,L=new Error(`Embind found a leaked C++ instance ${A.name} <${Me(p.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(L,Yf),x.leakWarning=L.stack.replace(/^Error: /,""),qh.register(h,x,h)}return h},jf=h=>qh.unregister(h),mo(o)),Ql=[],J_=()=>{for(;Ql.length;){var o=Ql.pop();o.$$.deleteScheduled=!1,o.delete()}},Jf,Z_=()=>{let o=ec.prototype;Object.assign(o,{isAliasOf(p){if(!(this instanceof ec)||!(p instanceof ec))return!1;var b=this.$$.ptrType.registeredClass,x=this.$$.ptr;p.$$=p.$$;for(var A=p.$$.ptrType.registeredClass,L=p.$$.ptr;b.baseClass;)x=b.upcast(x),b=b.baseClass;for(;A.baseClass;)L=A.upcast(L),A=A.baseClass;return b===A&&x===L},clone(){if(this.$$.ptr||Wh(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var p=mo(Object.create(Object.getPrototypeOf(this),{$$:{value:q_(this.$$)}}));return p.$$.count.value+=1,p.$$.deleteScheduled=!1,p},delete(){this.$$.ptr||Wh(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Ft("Object already scheduled for deletion"),jf(this),Xf(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Wh(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Ft("Object already scheduled for deletion"),Ql.push(this),Ql.length===1&&Jf&&Jf(J_),this.$$.deleteScheduled=!0,this}});let h=Symbol.dispose;h&&(o[h]=o.delete)};function ec(){}var tc=(o,h)=>Object.defineProperty(h,"name",{value:o}),jh=(o,h,p)=>{if(o[h].overloadTable===void 0){var b=o[h];o[h]=function(...x){return o[h].overloadTable.hasOwnProperty(x.length)||Ft(`Function '${p}' called with an invalid number of arguments (${x.length}) - expects one of (${o[h].overloadTable})!`),o[h].overloadTable[x.length].apply(this,x)},o[h].overloadTable=[],o[h].overloadTable[b.argCount]=b}},Xh=(o,h,p)=>{t.hasOwnProperty(o)?((p===void 0||t[o].overloadTable!==void 0&&t[o].overloadTable[p]!==void 0)&&Ft(`Cannot register public name '${o}' twice`),jh(t,o,o),t[o].overloadTable.hasOwnProperty(p)&&Ft(`Cannot register multiple overloads of a function with the same number of arguments (${p})!`),t[o].overloadTable[p]=h):(t[o]=h,t[o].argCount=p)},Q_=48,e1=57,t1=o=>{T(typeof o=="string"),o=o.replace(/[^a-zA-Z0-9_]/g,"$");var h=o.charCodeAt(0);return h>=Q_&&h<=e1?`_${o}`:o};function n1(o,h,p,b,x,A,L,D){this.name=o,this.constructor=h,this.instancePrototype=p,this.rawDestructor=b,this.baseClass=x,this.getActualType=A,this.upcast=L,this.downcast=D,this.pureVirtualFunctions=[]}var nc=(o,h,p)=>{for(;h!==p;)h.upcast||Ft(`Expected null or instance of ${p.name}, got an instance of ${h.name}`),o=h.upcast(o),h=h.baseClass;return o};function i1(o,h){if(h===null)return this.isReference&&Ft(`null is not a valid ${this.name}`),0;h.$$||Ft(`Cannot pass "${lr(h)}" as a ${this.name}`),h.$$.ptr||Ft(`Cannot pass deleted object as a pointer of type ${this.name}`);var p=h.$$.ptrType.registeredClass,b=nc(h.$$.ptr,p,this.registeredClass);return b}function s1(o,h){var p;if(h===null)return this.isReference&&Ft(`null is not a valid ${this.name}`),this.isSmartPointer?(p=this.rawConstructor(),o!==null&&o.push(this.rawDestructor,p),p):0;(!h||!h.$$)&&Ft(`Cannot pass "${lr(h)}" as a ${this.name}`),h.$$.ptr||Ft(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&h.$$.ptrType.isConst&&Ft(`Cannot convert argument of type ${h.$$.smartPtrType?h.$$.smartPtrType.name:h.$$.ptrType.name} to parameter type ${this.name}`);var b=h.$$.ptrType.registeredClass;if(p=nc(h.$$.ptr,b,this.registeredClass),this.isSmartPointer)switch(h.$$.smartPtr===void 0&&Ft("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:h.$$.smartPtrType===this?p=h.$$.smartPtr:Ft(`Cannot convert argument of type ${h.$$.smartPtrType?h.$$.smartPtrType.name:h.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:p=h.$$.smartPtr;break;case 2:if(h.$$.smartPtrType===this)p=h.$$.smartPtr;else{var x=h.clone();p=this.rawShare(p,pn.toHandle(()=>x.delete())),o!==null&&o.push(this.rawDestructor,p)}break;default:Ft("Unsupporting sharing policy")}return p}function r1(o,h){if(h===null)return this.isReference&&Ft(`null is not a valid ${this.name}`),0;h.$$||Ft(`Cannot pass "${lr(h)}" as a ${this.name}`),h.$$.ptr||Ft(`Cannot pass deleted object as a pointer of type ${this.name}`),h.$$.ptrType.isConst&&Ft(`Cannot convert argument of type ${h.$$.ptrType.name} to parameter type ${this.name}`);var p=h.$$.ptrType.registeredClass,b=nc(h.$$.ptr,p,this.registeredClass);return b}function ic(o){return this.fromWireType(Pe[o>>2])}var a1=()=>{Object.assign(sc.prototype,{getPointee(o){return this.rawGetPointee&&(o=this.rawGetPointee(o)),o},destructor(o){this.rawDestructor?.(o)},argPackAdvance:Ii,readValueFromPointer:ic,fromWireType:Yf})};function sc(o,h,p,b,x,A,L,D,B,Z,re){this.name=o,this.registeredClass=h,this.isReference=p,this.isConst=b,this.isSmartPointer=x,this.pointeeType=A,this.sharingPolicy=L,this.rawGetPointee=D,this.rawConstructor=B,this.rawShare=Z,this.rawDestructor=re,!x&&h.baseClass===void 0?b?(this.toWireType=i1,this.destructorFunction=null):(this.toWireType=r1,this.destructorFunction=null):this.toWireType=s1}var Zf=(o,h,p)=>{t.hasOwnProperty(o)||Jl("Replacing nonexistent public symbol"),t[o].overloadTable!==void 0&&p!==void 0?t[o].overloadTable[p]=h:(t[o]=h,t[o].argCount=p)},Qf=[],rc,Oe=o=>{var h=Qf[o];return h||(Qf[o]=h=rc.get(o)),T(rc.get(o)==h,"JavaScript-side Wasm function table mirror is out of date!"),h},Li=(o,h,p=!1)=>{T(!p,"Async bindings are only supported with JSPI."),o=Gt(o);function b(){var A=Oe(h);return A}var x=b();return typeof x!="function"&&Ft(`unknown function pointer with signature ${o}: ${h}`),x};class o1 extends Error{}var ep=o=>{var h=bp(o),p=Gt(h);return pi(h),p},cr=(o,h)=>{var p=[],b={};function x(A){if(!b[A]&&!$t[A]){if(Ln[A]){Ln[A].forEach(x);return}p.push(A),b[A]=!0}}throw h.forEach(x),new o1(`${o}: `+p.map(ep).join([", "]))},fi=(o,h,p)=>{o.forEach(D=>Ln[D]=h);function b(D){var B=p(D);B.length!==o.length&&Jl("Mismatched type converter count");for(var Z=0;Z<o.length;++Z)ni(o[Z],B[Z])}var x=new Array(h.length),A=[],L=0;h.forEach((D,B)=>{$t.hasOwnProperty(D)?x[B]=$t[D]:(A.push(D),Bt.hasOwnProperty(D)||(Bt[D]=[]),Bt[D].push(()=>{x[B]=$t[D],++L,L===A.length&&b(x)}))}),A.length===0&&b(x)},l1=(o,h,p,b,x,A,L,D,B,Z,re,me,ve)=>{re=Gt(re),A=Li(x,A),D&&=Li(L,D),Z&&=Li(B,Z),ve=Li(me,ve);var ye=t1(re);Xh(ye,function(){cr(`Cannot construct ${re} due to unbound types`,[b])}),fi([o,h,p],b?[b]:[],De=>{De=De[0];var ut,Et;b?(ut=De.registeredClass,Et=ut.instancePrototype):Et=ec.prototype;var St=tc(re,function(...Wt){if(Object.getPrototypeOf(this)!==Xt)throw new ks(`Use 'new' to construct ${re}`);if(Nt.constructor_body===void 0)throw new ks(`${re} has no accessible constructor`);var Di=Nt.constructor_body[Wt.length];if(Di===void 0)throw new ks(`Tried to invoke ctor of ${re} with invalid number of parameters (${Wt.length}) - expected (${Object.keys(Nt.constructor_body).toString()}) parameters instead!`);return Di.apply(this,Wt)}),Xt=Object.create(Et,{constructor:{value:St}});St.prototype=Xt;var Nt=new n1(re,St,Xt,ve,ut,A,D,Z);Nt.baseClass&&(Nt.baseClass.__derivedClasses??=[],Nt.baseClass.__derivedClasses.push(Nt));var wn=new sc(re,Nt,!0,!1,!1),dn=new sc(re+"*",Nt,!1,!1,!1),Sn=new sc(re+" const*",Nt,!1,!0,!1);return $f[o]={pointerType:dn,constPointerType:Sn},Zf(ye,St),[wn,dn,Sn]})},Kh=o=>{for(;o.length;){var h=o.pop(),p=o.pop();p(h)}};function tp(o){for(var h=1;h<o.length;++h)if(o[h]!==null&&o[h].destructorFunction===void 0)return!0;return!1}function c1(o,h,p,b,x){if(o<h||o>p){var A=h==p?h:`${h} to ${p}`;x(`function ${b} called with ${o} arguments, expected ${A}`)}}function h1(o,h,p,b){var x=tp(o),A=o.length-2,L=[],D=["fn"];h&&D.push("thisWired");for(var B=0;B<A;++B)L.push(`arg${B}`),D.push(`arg${B}Wired`);L=L.join(","),D=D.join(",");var Z=`return function (${L}) {
`;Z+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,x&&(Z+=`var destructors = [];
`);var re=x?"destructors":"null",me=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];h&&(Z+=`var thisWired = classParam['toWireType'](${re}, this);
`);for(var B=0;B<A;++B)Z+=`var arg${B}Wired = argType${B}['toWireType'](${re}, arg${B});
`,me.push(`argType${B}`);if(Z+=(p||b?"var rv = ":"")+`invoker(${D});
`,x)Z+=`runDestructors(destructors);
`;else for(var B=h?1:2;B<o.length;++B){var ve=B===1?"thisWired":"arg"+(B-2)+"Wired";o[B].destructorFunction!==null&&(Z+=`${ve}_dtor(${ve});
`,me.push(`${ve}_dtor`))}return p&&(Z+=`var ret = retType['fromWireType'](rv);
return ret;
`),Z+=`}
`,me.push("checkArgCount","minArgs","maxArgs"),Z=`if (arguments.length !== ${me.length}){ throw new Error(humanName + "Expected ${me.length} closure arguments " + arguments.length + " given."); }
${Z}`,[me,Z]}function u1(o){for(var h=o.length-2,p=o.length-1;p>=2&&o[p].optional;--p)h--;return h}function ac(o,h,p,b,x,A){var L=h.length;L<2&&Ft("argTypes array size mismatch! Must at least get return value and 'this' types!"),T(!A,"Async bindings are only supported with JSPI.");for(var D=h[1]!==null&&p!==null,B=tp(h),Z=h[0].name!=="void",re=L-2,me=u1(h),ve=[o,Ft,b,x,Kh,h[0],h[1]],ye=0;ye<L-2;++ye)ve.push(h[ye+2]);if(!B)for(var ye=D?1:2;ye<h.length;++ye)h[ye].destructorFunction!==null&&ve.push(h[ye].destructorFunction);ve.push(c1,me,re);let[De,ut]=h1(h,D,Z,A);var Et=new Function(...De,ut)(...ve);return tc(o,Et)}var oc=(o,h)=>{for(var p=[],b=0;b<o;b++)p.push(Pe[h+b*4>>2]);return p},$h=o=>{o=o.trim();let h=o.indexOf("(");return h===-1?o:(T(o.endsWith(")"),"Parentheses for argument names should match."),o.slice(0,h))},d1=(o,h,p,b,x,A,L,D,B)=>{var Z=oc(p,b);h=Gt(h),h=$h(h),A=Li(x,A,D),fi([],[o],re=>{re=re[0];var me=`${re.name}.${h}`;function ve(){cr(`Cannot call ${me} due to unbound types`,Z)}h.startsWith("@@")&&(h=Symbol[h.substring(2)]);var ye=re.registeredClass.constructor;return ye[h]===void 0?(ve.argCount=p-1,ye[h]=ve):(jh(ye,h,me),ye[h].overloadTable[p-1]=ve),fi([],Z,De=>{var ut=[De[0],null].concat(De.slice(1)),Et=ac(me,ut,null,A,L,D);if(ye[h].overloadTable===void 0?(Et.argCount=p-1,ye[h]=Et):ye[h].overloadTable[p-1]=Et,re.registeredClass.__derivedClasses)for(let St of re.registeredClass.__derivedClasses)St.constructor.hasOwnProperty(h)||(St.constructor[h]=Et);return[]}),[]})},f1=(o,h,p,b,x,A)=>{T(h>0);var L=oc(h,p);x=Li(b,x),fi([],[o],D=>{D=D[0];var B=`constructor ${D.name}`;if(D.registeredClass.constructor_body===void 0&&(D.registeredClass.constructor_body=[]),D.registeredClass.constructor_body[h-1]!==void 0)throw new ks(`Cannot register multiple constructors with identical number of parameters (${h-1}) for class '${D.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return D.registeredClass.constructor_body[h-1]=()=>{cr(`Cannot construct ${D.name} due to unbound types`,L)},fi([],L,Z=>(Z.splice(1,0,null),D.registeredClass.constructor_body[h-1]=ac(B,Z,null,x,A),[])),[]})},p1=(o,h,p,b,x,A,L,D,B,Z)=>{var re=oc(p,b);h=Gt(h),h=$h(h),A=Li(x,A,B),fi([],[o],me=>{me=me[0];var ve=`${me.name}.${h}`;h.startsWith("@@")&&(h=Symbol[h.substring(2)]),D&&me.registeredClass.pureVirtualFunctions.push(h);function ye(){cr(`Cannot call ${ve} due to unbound types`,re)}var De=me.registeredClass.instancePrototype,ut=De[h];return ut===void 0||ut.overloadTable===void 0&&ut.className!==me.name&&ut.argCount===p-2?(ye.argCount=p-2,ye.className=me.name,De[h]=ye):(jh(De,h,ve),De[h].overloadTable[p-2]=ye),fi([],re,Et=>{var St=ac(ve,Et,me,A,L,B);return De[h].overloadTable===void 0?(St.argCount=p-2,De[h]=St):De[h].overloadTable[p-2]=St,[]}),[]})},np=(o,h,p)=>(o instanceof Object||Ft(`${p} with invalid "this": ${o}`),o instanceof h.registeredClass.constructor||Ft(`${p} incompatible with "this" of type ${o.constructor.name}`),o.$$.ptr||Ft(`cannot call emscripten binding method ${p} on deleted object`),nc(o.$$.ptr,o.$$.ptrType.registeredClass,h.registeredClass)),m1=(o,h,p,b,x,A,L,D,B,Z)=>{h=Gt(h),x=Li(b,x),fi([],[o],re=>{re=re[0];var me=`${re.name}.${h}`,ve={get(){cr(`Cannot access ${me} due to unbound types`,[p,L])},enumerable:!0,configurable:!0};return B?ve.set=()=>cr(`Cannot access ${me} due to unbound types`,[p,L]):ve.set=ye=>Ft(me+" is a read-only property"),Object.defineProperty(re.registeredClass.instancePrototype,h,ve),fi([],B?[p,L]:[p],ye=>{var De=ye[0],ut={get(){var St=np(this,re,me+" getter");return De.fromWireType(x(A,St))},enumerable:!0};if(B){B=Li(D,B);var Et=ye[1];ut.set=function(St){var Xt=np(this,re,me+" setter"),Nt=[];B(Z,Xt,Et.toWireType(Nt,St)),Kh(Nt)}}return Object.defineProperty(re.registeredClass.instancePrototype,h,ut),[]}),[]})},g1=(o,h,p)=>{o=Gt(o),fi([],[h],b=>(b=b[0],t[o]=b.fromWireType(p),[]))},ip=[],Fi=[0,1,,1,null,1,!0,1,!1,1],Yh=o=>{o>9&&--Fi[o+1]===0&&(T(Fi[o]!==void 0,"Decref for unallocated handle."),Fi[o]=void 0,ip.push(o))},pn={toValue:o=>(o||Ft(`Cannot use deleted val. handle = ${o}`),T(o===2||Fi[o]!==void 0&&o%2===0,`invalid handle: ${o}`),Fi[o]),toHandle:o=>{switch(o){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let h=ip.pop()||Fi.length;return Fi[h]=o,Fi[h+1]=1,h}}}},sp={name:"emscripten::val",fromWireType:o=>{var h=pn.toValue(o);return Yh(o),h},toWireType:(o,h)=>pn.toHandle(h),argPackAdvance:Ii,readValueFromPointer:ic,destructorFunction:null},rp=o=>ni(o,sp),_1=(o,h,p)=>{switch(h){case 1:return p?function(b){return this.fromWireType(We[b])}:function(b){return this.fromWireType(Ie[b])};case 2:return p?function(b){return this.fromWireType(Le[b>>1])}:function(b){return this.fromWireType(et[b>>1])};case 4:return p?function(b){return this.fromWireType(he[b>>2])}:function(b){return this.fromWireType(Pe[b>>2])};default:throw new TypeError(`invalid integer width (${h}): ${o}`)}},b1=(o,h,p,b)=>{h=Gt(h);function x(){}x.values={},ni(o,{name:h,constructor:x,fromWireType:function(A){return this.constructor.values[A]},toWireType:(A,L)=>L.value,argPackAdvance:Ii,readValueFromPointer:_1(h,p,b),destructorFunction:null}),Xh(h,x)},go=(o,h)=>{var p=$t[o];return p===void 0&&Ft(`${h} has unknown type ${ep(o)}`),p},v1=(o,h,p)=>{var b=go(o,"enum");h=Gt(h);var x=b.constructor,A=Object.create(b.constructor.prototype,{value:{value:p},constructor:{value:tc(`${b.name}_${h}`,function(){})}});x.values[p]=A,x[h]=A},y1=(o,h)=>{switch(h){case 4:return function(p){return this.fromWireType(dt[p>>2])};case 8:return function(p){return this.fromWireType(de[p>>3])};default:throw new TypeError(`invalid float width (${h}): ${o}`)}},x1=(o,h,p)=>{h=Gt(h),ni(o,{name:h,fromWireType:b=>b,toWireType:(b,x)=>{if(typeof x!="number"&&typeof x!="boolean")throw new TypeError(`Cannot convert ${lr(x)} to ${this.name}`);return x},argPackAdvance:Ii,readValueFromPointer:y1(h,p),destructorFunction:null})},w1=(o,h,p,b,x,A,L,D)=>{var B=oc(h,p);o=Gt(o),o=$h(o),x=Li(b,x,L),Xh(o,function(){cr(`Cannot call ${o} due to unbound types`,B)},h-1),fi([],B,Z=>{var re=[Z[0],null].concat(Z.slice(1));return Zf(o,ac(o,re,null,x,A,L),h-1),[]})},S1=(o,h,p,b,x)=>{h=Gt(h);let A=b===0,L=B=>B;if(A){var D=32-8*p;L=B=>B<<D>>>D,x=L(x)}ni(o,{name:h,fromWireType:L,toWireType:(B,Z)=>{if(typeof Z!="number"&&typeof Z!="boolean")throw new TypeError(`Cannot convert "${lr(Z)}" to ${h}`);return qf(h,Z,b,x),Z},argPackAdvance:Ii,readValueFromPointer:Wf(h,p,b!==0),destructorFunction:null})},M1=(o,h,p)=>{var b=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],x=b[h];function A(L){var D=Pe[L>>2],B=Pe[L+4>>2];return new x(We.buffer,B,D)}p=Gt(p),ni(o,{name:p,fromWireType:A,argPackAdvance:Ii,readValueFromPointer:A},{ignoreDuplicateRegistrations:!0})},E1=Object.assign({optional:!0},sp),T1=(o,h)=>{ni(o,E1)},hr=(o,h,p)=>(T(typeof p=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),po(o,Ie,h,p)),A1=(o,h)=>{h=Gt(h);var p=!0;ni(o,{name:h,fromWireType(b){var x=Pe[b>>2],A=b+4,L;if(p)for(var D=A,B=0;B<=x;++B){var Z=A+B;if(B==x||Ie[Z]==0){var re=Z-D,me=ft(D,re);L===void 0?L=me:(L+="\0",L+=me),D=Z+1}}else{for(var ve=new Array(x),B=0;B<x;++B)ve[B]=String.fromCharCode(Ie[A+B]);L=ve.join("")}return pi(b),L},toWireType(b,x){x instanceof ArrayBuffer&&(x=new Uint8Array(x));var A,L=typeof x=="string";L||ArrayBuffer.isView(x)&&x.BYTES_PER_ELEMENT==1||Ft("Cannot pass non-string to std::string"),p&&L?A=Ns(x):A=x.length;var D=eu(4+A+1),B=D+4;if(Pe[D>>2]=A,L)if(p)hr(x,B,A+1);else for(var Z=0;Z<A;++Z){var re=x.charCodeAt(Z);re>255&&(pi(D),Ft("String has UTF-16 code units that do not fit in 8 bits")),Ie[B+Z]=re}else Ie.set(x,B);return b!==null&&b.push(pi,D),D},argPackAdvance:Ii,readValueFromPointer:ic,destructorFunction(b){pi(b)}})},ap=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,R1=(o,h)=>{T(o%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var p=o>>1,b=p+h/2,x=p;!(x>=b)&&et[x];)++x;if(x-p>16&&ap)return ap.decode(et.subarray(p,x));for(var A="",L=p;!(L>=b);++L){var D=et[L];if(D==0)break;A+=String.fromCharCode(D)}return A},C1=(o,h,p)=>{if(T(h%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),T(typeof p=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),p??=2147483647,p<2)return 0;p-=2;for(var b=h,x=p<o.length*2?p/2:o.length,A=0;A<x;++A){var L=o.charCodeAt(A);Le[h>>1]=L,h+=2}return Le[h>>1]=0,h-b},P1=o=>o.length*2,I1=(o,h)=>{T(o%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var p="",b=0;!(b>=h/4);b++){var x=he[o+b*4>>2];if(!x)break;p+=String.fromCodePoint(x)}return p},L1=(o,h,p)=>{if(T(h%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),T(typeof p=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),p??=2147483647,p<4)return 0;for(var b=h,x=b+p-4,A=0;A<o.length;++A){var L=o.codePointAt(A);if(L>65535&&A++,he[h>>2]=L,h+=4,h+4>x)break}return he[h>>2]=0,h-b},F1=o=>{for(var h=0,p=0;p<o.length;++p){var b=o.codePointAt(p);b>65535&&p++,h+=4}return h},D1=(o,h,p)=>{p=Gt(p);var b,x,A,L;h===2?(b=R1,x=C1,L=P1,A=D=>et[D>>1]):h===4&&(b=I1,x=L1,L=F1,A=D=>Pe[D>>2]),ni(o,{name:p,fromWireType:D=>{for(var B=Pe[D>>2],Z,re=D+4,me=0;me<=B;++me){var ve=D+4+me*h;if(me==B||A(ve)==0){var ye=ve-re,De=b(re,ye);Z===void 0?Z=De:(Z+="\0",Z+=De),re=ve+h}}return pi(D),Z},toWireType:(D,B)=>{typeof B!="string"&&Ft(`Cannot pass non-string to C++ string type ${p}`);var Z=L(B),re=eu(4+Z+h);return Pe[re>>2]=Z/h,x(B,re+4,Z+h),D!==null&&D.push(pi,re),re},argPackAdvance:Ii,readValueFromPointer:ic,destructorFunction(D){pi(D)}})},N1=(o,h)=>{rp(o)},k1=(o,h)=>{h=Gt(h),ni(o,{isVoid:!0,name:h,argPackAdvance:0,fromWireType:()=>{},toWireType:(p,b)=>{}})},O1=()=>{throw new W},op=(o,h,p)=>{var b=[],x=o.toWireType(b,p);return b.length&&(Pe[h>>2]=pn.toHandle(b)),x},U1=(o,h,p)=>(o=pn.toValue(o),h=go(h,"emval::as"),op(h,p,o)),B1=(o,h)=>(o=pn.toValue(o),h=go(h,"emval::as"),h.toWireType(null,o)),lc=[],z1=(o,h,p,b)=>(o=lc[o],h=pn.toValue(h),o(null,h,p,b)),G1={},Jh=o=>{var h=G1[o];return h===void 0?Gt(o):h},H1=(o,h,p,b,x)=>(o=lc[o],h=pn.toValue(h),p=Jh(p),o(h,h[p],b,x)),lp=()=>globalThis,V1=o=>o===0?pn.toHandle(lp()):(o=Jh(o),pn.toHandle(lp()[o])),W1=o=>{var h=lc.length;return lc.push(o),h},q1=(o,h)=>{for(var p=new Array(o),b=0;b<o;++b)p[b]=go(Pe[h+b*4>>2],`parameter ${b}`);return p},j1=(o,h,p)=>{var b=q1(o,h),x=b.shift();o--;var A=`return function (obj, func, destructorsRef, args) {
`,L=0,D=[];p===0&&D.push("obj");for(var B=["retType"],Z=[x],re=0;re<o;++re)D.push(`arg${re}`),B.push(`argType${re}`),Z.push(b[re]),A+=`  var arg${re} = argType${re}.readValueFromPointer(args${L?"+"+L:""});
`,L+=b[re].argPackAdvance;var me=p===1?"new func":"func.call";A+=`  var rv = ${me}(${D.join(", ")});
`,x.isVoid||(B.push("emval_returnValue"),Z.push(op),A+=`  return emval_returnValue(retType, destructorsRef, rv);
`),A+=`};
`;var ve=new Function(...B,A)(...Z),ye=`methodCaller<(${b.map(De=>De.name).join(", ")}) => ${x.name}>`;return W1(tc(ye,ve))},X1=(o,h)=>(o=pn.toValue(o),h=pn.toValue(h),pn.toHandle(o[h])),K1=o=>{o>9&&(Fi[o+1]+=1)},$1=o=>(o=pn.toValue(o),typeof o=="number"),Y1=o=>(o=pn.toValue(o),typeof o=="string"),J1=()=>pn.toHandle([]),Z1=o=>pn.toHandle(Jh(o)),Q1=o=>{var h=pn.toValue(o);Kh(h),Yh(o)},eb=(o,h)=>{o=go(o,"_emval_take_value");var p=o.readValueFromPointer(h);return pn.toHandle(p)},tb=o=>{throw o=pn.toValue(o),o},nb=o=>o%4===0&&(o%100!==0||o%400===0),ib=[0,31,60,91,121,152,182,213,244,274,305,335],sb=[0,31,59,90,120,151,181,212,243,273,304,334],cp=o=>{var h=nb(o.getFullYear()),p=h?ib:sb,b=p[o.getMonth()]+o.getDate()-1;return b},rb=9007199254740992,ab=-9007199254740992,Zh=o=>o<ab||o>rb?NaN:Number(o);function ob(o,h){o=Zh(o);var p=new Date(o*1e3);he[h>>2]=p.getSeconds(),he[h+4>>2]=p.getMinutes(),he[h+8>>2]=p.getHours(),he[h+12>>2]=p.getDate(),he[h+16>>2]=p.getMonth(),he[h+20>>2]=p.getFullYear()-1900,he[h+24>>2]=p.getDay();var b=cp(p)|0;he[h+28>>2]=b,he[h+36>>2]=-(p.getTimezoneOffset()*60);var x=new Date(p.getFullYear(),0,1),A=new Date(p.getFullYear(),6,1).getTimezoneOffset(),L=x.getTimezoneOffset(),D=(A!=L&&p.getTimezoneOffset()==Math.min(L,A))|0;he[h+32>>2]=D}var lb=function(o){var h=(()=>{var p=new Date(he[o+20>>2]+1900,he[o+16>>2],he[o+12>>2],he[o+8>>2],he[o+4>>2],he[o>>2],0),b=he[o+32>>2],x=p.getTimezoneOffset(),A=new Date(p.getFullYear(),0,1),L=new Date(p.getFullYear(),6,1).getTimezoneOffset(),D=A.getTimezoneOffset(),B=Math.min(D,L);if(b<0)he[o+32>>2]=+(L!=D&&B==x);else if(b>0!=(B==x)){var Z=Math.max(D,L),re=b>0?B:Z;p.setTime(p.getTime()+(re-x)*6e4)}he[o+24>>2]=p.getDay();var me=cp(p)|0;he[o+28>>2]=me,he[o>>2]=p.getSeconds(),he[o+4>>2]=p.getMinutes(),he[o+8>>2]=p.getHours(),he[o+12>>2]=p.getDate(),he[o+16>>2]=p.getMonth(),he[o+20>>2]=p.getYear();var ve=p.getTime();return isNaN(ve)?-1:ve/1e3})();return BigInt(h)},cb=(o,h,p,b)=>{var x=new Date().getFullYear(),A=new Date(x,0,1),L=new Date(x,6,1),D=A.getTimezoneOffset(),B=L.getTimezoneOffset(),Z=Math.max(D,B);Pe[o>>2]=Z*60,he[h>>2]=+(D!=B);var re=ye=>{var De=ye>=0?"-":"+",ut=Math.abs(ye),Et=String(Math.floor(ut/60)).padStart(2,"0"),St=String(ut%60).padStart(2,"0");return`UTC${De}${Et}${St}`},me=re(D),ve=re(B);T(me),T(ve),T(Ns(me)<=16,`timezone name truncated to fit in TZNAME_MAX (${me})`),T(Ns(ve)<=16,`timezone name truncated to fit in TZNAME_MAX (${ve})`),B<D?(hr(me,p,17),hr(ve,b,17)):(hr(me,b,17),hr(ve,p,17))},hp=()=>performance.now(),up=()=>Date.now(),hb=1,ub=o=>o>=0&&o<=3;function db(o,h,p){if(h=Zh(h),!ub(o))return 28;var b;if(o===0)b=up();else if(hb)b=hp();else return 52;var x=Math.round(b*1e3*1e3);return ne[p>>3]=BigInt(x),0}var cc=[],fb=(o,h)=>{T(Array.isArray(cc)),T(h%16==0),cc.length=0;for(var p;p=Ie[o++];){var b=String.fromCharCode(p),x=["d","f","i","p"];x.push("j"),T(x.includes(b),`Invalid character ${p}("${b}") in readEmAsmArgs! Use only [${x}], and do not specify "v" for void return argument.`);var A=p!=105;A&=p!=112,h+=A&&h%8?4:0,cc.push(p==112?Pe[h>>2]:p==106?ne[h>>3]:p==105?he[h>>2]:de[h>>3]),h+=A?8:4}return cc},pb=(o,h,p)=>{var b=fb(h,p);return T(_p.hasOwnProperty(o),`No EM_ASM constant found at address ${o}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),_p[o](...b)},mb=(o,h,p)=>pb(o,h,p),dp=()=>2147483648,gb=()=>dp(),_b=(o,h)=>(T(h,"alignment argument is required"),Math.ceil(o/h)*h),bb=o=>{var h=Re.buffer,p=(o-h.byteLength+65535)/65536|0;try{return Re.grow(p),Fe(),1}catch(b){M(`growMemory: Attempted to grow heap from ${h.byteLength} bytes to ${o} bytes, but got error: ${b}`)}},vb=o=>{var h=Ie.length;o>>>=0,T(o>h);var p=dp();if(o>p)return M(`Cannot enlarge memory, requested ${o} bytes, but the limit is ${p} bytes!`),!1;for(var b=1;b<=4;b*=2){var x=h*(1+.2/b);x=Math.min(x,o+100663296);var A=Math.min(p,_b(Math.max(o,x),65536)),L=bb(A);if(L)return!0}return M(`Failed to grow the heap from ${h} bytes to ${A} bytes, not enough memory!`),!1},Qh={},yb=()=>u||"./this.program",_o=()=>{if(!_o.strings){var o=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",h={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:o,_:yb()};for(var p in Qh)Qh[p]===void 0?delete h[p]:h[p]=Qh[p];var b=[];for(var p in h)b.push(`${p}=${h[p]}`);_o.strings=b}return _o.strings},xb=(o,h)=>{var p=0,b=0;for(var x of _o()){var A=h+p;Pe[o+b>>2]=A,p+=hr(x,A,1/0)+1,b+=4}return 0},wb=(o,h)=>{var p=_o();Pe[o>>2]=p.length;var b=0;for(var x of p)b+=Ns(x)+1;return Pe[h>>2]=b,0},fp=0,pp=()=>se||fp>0,Sb=o=>{S=o,pp()||(t.onExit?.(o),C=!0),d(o,new Be(o))},Mb=(o,h)=>{if(S=o,qy(),pp()&&!h){var p=`program exited (with status: ${o}), but keepRuntimeAlive() is set (counter=${fp}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;xe?.(p),M(p)}Sb(o)},Eb=Mb;function Tb(o){try{var h=pt.getStreamFromFD(o);return P.close(h),0}catch(p){if(typeof P>"u"||p.name!=="ErrnoError")throw p;return p.errno}}var Ab=(o,h,p,b)=>{for(var x=0,A=0;A<p;A++){var L=Pe[h>>2],D=Pe[h+4>>2];h+=8;var B=P.read(o,We,L,D,b);if(B<0)return-1;if(x+=B,B<D)break;typeof b<"u"&&(b+=B)}return x};function Rb(o,h,p,b){try{var x=pt.getStreamFromFD(o),A=Ab(x,h,p);return Pe[b>>2]=A,0}catch(L){if(typeof P>"u"||L.name!=="ErrnoError")throw L;return L.errno}}function Cb(o,h,p,b){h=Zh(h);try{if(isNaN(h))return 61;var x=pt.getStreamFromFD(o);return P.llseek(x,h,p),ne[b>>3]=BigInt(x.position),x.getdents&&h===0&&p===0&&(x.getdents=null),0}catch(A){if(typeof P>"u"||A.name!=="ErrnoError")throw A;return A.errno}}var Pb=(o,h,p,b)=>{for(var x=0,A=0;A<p;A++){var L=Pe[h>>2],D=Pe[h+4>>2];h+=8;var B=P.write(o,We,L,D,b);if(B<0)return-1;if(x+=B,B<D)break;typeof b<"u"&&(b+=B)}return x};function Ib(o,h,p,b){try{var x=pt.getStreamFromFD(o),A=Pb(x,h,p);return Pe[b>>2]=A,0}catch(L){if(typeof P>"u"||L.name!=="ErrnoError")throw L;return L.errno}}var Lb=o=>o,Fb=o=>{var h=t["_"+o];return T(h,"Cannot call unknown function "+o+", make sure it is exported"),h},Db=(o,h)=>{T(o.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),We.set(o,h)},hc=o=>Sp(o),Nb=o=>{var h=Ns(o)+1,p=hc(h);return hr(o,p,h),p},mp=(o,h,p,b,x)=>{var A={string:De=>{var ut=0;return De!=null&&De!==0&&(ut=Nb(De)),ut},array:De=>{var ut=hc(De.length);return Db(De,ut),ut}};function L(De){return h==="string"?ft(De):h==="boolean"?!!De:De}var D=Fb(o),B=[],Z=0;if(T(h!=="array",'Return type should not be "array".'),b)for(var re=0;re<b.length;re++){var me=A[p[re]];me?(Z===0&&(Z=ee()),B[re]=me(b[re])):B[re]=b[re]}var ve=D(...B);function ye(De){return Z!==0&&$(Z),L(De)}return ve=ye(ve),ve},kb=(o,h,p,b)=>(...x)=>mp(o,h,p,x,b),Ob=(...o)=>P.createPath(...o),Ub=(...o)=>P.unlink(...o),Bb=(...o)=>P.createLazyFile(...o),zb=(...o)=>P.createDevice(...o),Gb=o=>uc(o),Hb=o=>iu(o),Vb=o=>{var h=ee(),p=hc(4),b=hc(4);Ep(o,p,b);var x=Pe[p>>2],A=Pe[b>>2],L=ft(x);pi(x);var D;return A&&(D=ft(A),pi(A)),$(h),[L,D]},gp=o=>Vb(o);P.createPreloadedFile=mt,P.staticInit(),Z_(),a1(),T(Fi.length===10),t.noExitRuntime&&(se=t.noExitRuntime),t.preloadPlugins&&(Je=t.preloadPlugins),t.print&&(R=t.print),t.printErr&&(M=t.printErr),t.wasmBinary&&(I=t.wasmBinary),jb(),t.arguments&&(c=t.arguments),t.thisProgram&&(u=t.thisProgram),T(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),T(typeof t.read>"u","Module.read option was removed"),T(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),T(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),T(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),T(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),T(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),T(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),T(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),T(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=Ee,t.removeRunDependency=Ke,t.ccall=mp,t.cwrap=kb,t.FS_createPreloadedFile=mt,t.FS_unlink=Ub,t.FS_createPath=Ob,t.FS_createDevice=zb,t.FS=P,t.FS_createDataFile=st,t.FS_createLazyFile=Bb,t.MEMFS=J;var Wb=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];Wb.forEach(pe);var qb=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];qb.forEach(Te),t.incrementExceptionRefcount=Gb,t.decrementExceptionRefcount=Hb,t.getExceptionMessage=gp;function jb(){ce("fetchSettings")}var _p={704648:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(o){Object.defineProperty(t,o,{get:function(){return t["get_"+o]()},set:function(h){},enumerable:!0,configurable:!0})})}},bp=j("___getTypeName"),eu=j("_malloc"),Xb=j("___cxa_free_exception"),tu=j("_fflush"),pi=j("_free"),nu=j("_emscripten_stack_get_end"),Kb=j("_emscripten_stack_get_base"),vp=j("_strerror"),ke=j("_setThrew"),yp=j("__emscripten_tempret_set"),xp=j("_emscripten_stack_init"),$b=j("_emscripten_stack_get_free"),wp=j("__emscripten_stack_restore"),Sp=j("__emscripten_stack_alloc"),Mp=j("_emscripten_stack_get_current"),iu=j("___cxa_decrement_exception_refcount"),uc=j("___cxa_increment_exception_refcount"),Ep=j("___get_exception_message"),Tp=j("___cxa_can_catch"),Ap=j("___cxa_get_exception_ptr");function Yb(o){bp=at("__getTypeName",1),eu=at("malloc",1),Xb=at("__cxa_free_exception",1),tu=at("fflush",1),pi=at("free",1),nu=o.emscripten_stack_get_end,Kb=o.emscripten_stack_get_base,vp=at("strerror",1),ke=at("setThrew",2),yp=at("_emscripten_tempret_set",1),xp=o.emscripten_stack_init,$b=o.emscripten_stack_get_free,wp=o._emscripten_stack_restore,Sp=o._emscripten_stack_alloc,Mp=o.emscripten_stack_get_current,iu=at("__cxa_decrement_exception_refcount",1),uc=at("__cxa_increment_exception_refcount",1),Ep=at("__get_exception_message",3),Tp=at("__cxa_can_catch",3),Ap=at("__cxa_get_exception_ptr",1)}var Rp={__assert_fail:ot,__cxa_begin_catch:cn,__cxa_current_primary_exception:Wn,__cxa_end_catch:lo,__cxa_find_matching_catch_2:ss,__cxa_find_matching_catch_3:co,__cxa_find_matching_catch_4:Xl,__cxa_rethrow:ho,__cxa_rethrow_primary_exception:ta,__cxa_throw:Kl,__cxa_uncaught_exceptions:$l,__resumeException:or,__syscall_dup3:yn,__syscall_fcntl64:Ot,__syscall_fstat64:rs,__syscall_ioctl:xn,__syscall_lstat64:na,__syscall_newfstatat:Pi,__syscall_openat:as,__syscall_stat64:Dt,_abort_js:fn,_embind_register_bigint:V_,_embind_register_bool:W_,_embind_register_class:l1,_embind_register_class_class_function:d1,_embind_register_class_constructor:f1,_embind_register_class_function:p1,_embind_register_class_property:m1,_embind_register_constant:g1,_embind_register_emval:rp,_embind_register_enum:b1,_embind_register_enum_value:v1,_embind_register_float:x1,_embind_register_function:w1,_embind_register_integer:S1,_embind_register_memory_view:M1,_embind_register_optional:T1,_embind_register_std_string:A1,_embind_register_std_wstring:D1,_embind_register_user_type:N1,_embind_register_void:k1,_emscripten_throw_longjmp:O1,_emval_as:U1,_emval_as_int64:B1,_emval_call:z1,_emval_call_method:H1,_emval_decref:Yh,_emval_get_global:V1,_emval_get_method_caller:j1,_emval_get_property:X1,_emval_incref:K1,_emval_is_number:$1,_emval_is_string:Y1,_emval_new_array:J1,_emval_new_cstring:Z1,_emval_run_destructors:Q1,_emval_take_value:eb,_emval_throw:tb,_localtime_js:ob,_mktime_js:lb,_tzset_js:cb,clock_time_get:db,emscripten_asm_const_int:mb,emscripten_date_now:up,emscripten_get_heap_max:gb,emscripten_get_now:hp,emscripten_resize_heap:vb,environ_get:xb,environ_sizes_get:wb,exit:Eb,fd_close:Tb,fd_read:Rb,fd_seek:Cb,fd_write:Ib,invoke_ddd:Ly,invoke_dddi:Hv,invoke_dddidi:Vv,invoke_ddidi:Gv,invoke_di:Wv,invoke_didd:wy,invoke_dii:Lv,invoke_diii:uv,invoke_diiii:zv,invoke_diiiidd:Uv,invoke_diiiidi:pv,invoke_diiiii:rv,invoke_diiiiii:yv,invoke_diiiiiii:qv,invoke_diiiiiiiii:bv,invoke_diiiiiiiiiiii:vv,invoke_fiii:Gy,invoke_i:av,invoke_id:ry,invoke_ii:Qb,invoke_iid:ny,invoke_iidiii:Cv,invoke_iidiiid:Av,invoke_iidiiiiidi:Pv,invoke_iif:Ny,invoke_iii:Jb,invoke_iiid:Iv,invoke_iiididdddddd:Rv,invoke_iiidiiiiiiii:Tv,invoke_iiii:nv,invoke_iiiidddiiiii:Xv,invoke_iiiii:hv,invoke_iiiiid:yy,invoke_iiiiii:hy,invoke_iiiiiii:sy,invoke_iiiiiiii:ty,invoke_iiiiiiiidd:_y,invoke_iiiiiiiii:Ov,invoke_iiiiiiiiid:Iy,invoke_iiiiiiiiii:ly,invoke_iiiiiiiiiidddiiiiiiiii:Mv,invoke_iiiiiiiiiidddiiiiiiiiii:Ev,invoke_iiiiiiiiiii:ay,invoke_iiiiiiiiiiii:Hy,invoke_iiiiiiiiiiiii:zy,invoke_iiij:cy,invoke_iiji:oy,invoke_j:Uy,invoke_ji:Py,invoke_jiiii:uy,invoke_jij:Ey,invoke_v:tv,invoke_vi:ev,invoke_vid:iy,invoke_viddd:dy,invoke_vidddd:fy,invoke_vidi:Bv,invoke_vidiii:wv,invoke_vif:ky,invoke_vii:sv,invoke_viid:Nv,invoke_viiddii:jv,invoke_viidi:Dv,invoke_viidii:fv,invoke_viidiii:Qv,invoke_viidiiid:Jv,invoke_viidiiiii:Sv,invoke_viidiiiiidi:ey,invoke_viidiiiiiiii:xv,invoke_viii:Zb,invoke_viiid:gv,invoke_viiidd:my,invoke_viiidi:Fv,invoke_viiididdddddd:Zv,invoke_viiidiiiiiiii:Yv,invoke_viiii:lv,invoke_viiiid:by,invoke_viiiiddddii:vy,invoke_viiiidi:Fy,invoke_viiiifi:Dy,invoke_viiiii:iv,invoke_viiiiid:mv,invoke_viiiiidd:xy,invoke_viiiiii:ov,invoke_viiiiiii:dv,invoke_viiiiiiii:kv,invoke_viiiiiiiii:gy,invoke_viiiiiiiiii:Sy,invoke_viiiiiiiiiidddiiiiiiiii:Kv,invoke_viiiiiiiiiidddiiiiiiiiii:$v,invoke_viiiiiiiiiiid:_v,invoke_viiiiiiiiiiii:Ay,invoke_viiiiiiiiiiiii:Ry,invoke_viiiiiiiiiiiiii:Ty,invoke_viiiiiiiiiiiiiii:Vy,invoke_viiiiiiiiiiiiiiiiii:Cy,invoke_viiij:cv,invoke_viij:Oy,invoke_viijii:By,invoke_vij:My,invoke_vijji:py,llvm_eh_typeid_for:Lb},ur=await Ve();function Jb(o,h,p){var b=ee();try{return Oe(o)(h,p)}catch(x){if($(b),!(x instanceof O))throw x;ke(1,0)}}function Zb(o,h,p,b){var x=ee();try{Oe(o)(h,p,b)}catch(A){if($(x),!(A instanceof O))throw A;ke(1,0)}}function Qb(o,h){var p=ee();try{return Oe(o)(h)}catch(b){if($(p),!(b instanceof O))throw b;ke(1,0)}}function ev(o,h){var p=ee();try{Oe(o)(h)}catch(b){if($(p),!(b instanceof O))throw b;ke(1,0)}}function tv(o){var h=ee();try{Oe(o)()}catch(p){if($(h),!(p instanceof O))throw p;ke(1,0)}}function nv(o,h,p,b){var x=ee();try{return Oe(o)(h,p,b)}catch(A){if($(x),!(A instanceof O))throw A;ke(1,0)}}function iv(o,h,p,b,x,A){var L=ee();try{Oe(o)(h,p,b,x,A)}catch(D){if($(L),!(D instanceof O))throw D;ke(1,0)}}function sv(o,h,p){var b=ee();try{Oe(o)(h,p)}catch(x){if($(b),!(x instanceof O))throw x;ke(1,0)}}function rv(o,h,p,b,x,A){var L=ee();try{return Oe(o)(h,p,b,x,A)}catch(D){if($(L),!(D instanceof O))throw D;ke(1,0)}}function av(o){var h=ee();try{return Oe(o)()}catch(p){if($(h),!(p instanceof O))throw p;ke(1,0)}}function ov(o,h,p,b,x,A,L){var D=ee();try{Oe(o)(h,p,b,x,A,L)}catch(B){if($(D),!(B instanceof O))throw B;ke(1,0)}}function lv(o,h,p,b,x){var A=ee();try{Oe(o)(h,p,b,x)}catch(L){if($(A),!(L instanceof O))throw L;ke(1,0)}}function cv(o,h,p,b,x){var A=ee();try{Oe(o)(h,p,b,x)}catch(L){if($(A),!(L instanceof O))throw L;ke(1,0)}}function hv(o,h,p,b,x){var A=ee();try{return Oe(o)(h,p,b,x)}catch(L){if($(A),!(L instanceof O))throw L;ke(1,0)}}function uv(o,h,p,b){var x=ee();try{return Oe(o)(h,p,b)}catch(A){if($(x),!(A instanceof O))throw A;ke(1,0)}}function dv(o,h,p,b,x,A,L,D){var B=ee();try{Oe(o)(h,p,b,x,A,L,D)}catch(Z){if($(B),!(Z instanceof O))throw Z;ke(1,0)}}function fv(o,h,p,b,x,A){var L=ee();try{Oe(o)(h,p,b,x,A)}catch(D){if($(L),!(D instanceof O))throw D;ke(1,0)}}function pv(o,h,p,b,x,A,L){var D=ee();try{return Oe(o)(h,p,b,x,A,L)}catch(B){if($(D),!(B instanceof O))throw B;ke(1,0)}}function mv(o,h,p,b,x,A,L){var D=ee();try{Oe(o)(h,p,b,x,A,L)}catch(B){if($(D),!(B instanceof O))throw B;ke(1,0)}}function gv(o,h,p,b,x){var A=ee();try{Oe(o)(h,p,b,x)}catch(L){if($(A),!(L instanceof O))throw L;ke(1,0)}}function _v(o,h,p,b,x,A,L,D,B,Z,re,me,ve){var ye=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z,re,me,ve)}catch(De){if($(ye),!(De instanceof O))throw De;ke(1,0)}}function bv(o,h,p,b,x,A,L,D,B,Z){var re=ee();try{return Oe(o)(h,p,b,x,A,L,D,B,Z)}catch(me){if($(re),!(me instanceof O))throw me;ke(1,0)}}function vv(o,h,p,b,x,A,L,D,B,Z,re,me,ve){var ye=ee();try{return Oe(o)(h,p,b,x,A,L,D,B,Z,re,me,ve)}catch(De){if($(ye),!(De instanceof O))throw De;ke(1,0)}}function yv(o,h,p,b,x,A,L){var D=ee();try{return Oe(o)(h,p,b,x,A,L)}catch(B){if($(D),!(B instanceof O))throw B;ke(1,0)}}function xv(o,h,p,b,x,A,L,D,B,Z,re,me){var ve=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z,re,me)}catch(ye){if($(ve),!(ye instanceof O))throw ye;ke(1,0)}}function wv(o,h,p,b,x,A){var L=ee();try{Oe(o)(h,p,b,x,A)}catch(D){if($(L),!(D instanceof O))throw D;ke(1,0)}}function Sv(o,h,p,b,x,A,L,D,B){var Z=ee();try{Oe(o)(h,p,b,x,A,L,D,B)}catch(re){if($(Z),!(re instanceof O))throw re;ke(1,0)}}function Mv(o,h,p,b,x,A,L,D,B,Z,re,me,ve,ye,De,ut,Et,St,Xt,Nt,wn,dn){var Sn=ee();try{return Oe(o)(h,p,b,x,A,L,D,B,Z,re,me,ve,ye,De,ut,Et,St,Xt,Nt,wn,dn)}catch(Wt){if($(Sn),!(Wt instanceof O))throw Wt;ke(1,0)}}function Ev(o,h,p,b,x,A,L,D,B,Z,re,me,ve,ye,De,ut,Et,St,Xt,Nt,wn,dn,Sn){var Wt=ee();try{return Oe(o)(h,p,b,x,A,L,D,B,Z,re,me,ve,ye,De,ut,Et,St,Xt,Nt,wn,dn,Sn)}catch(Di){if($(Wt),!(Di instanceof O))throw Di;ke(1,0)}}function Tv(o,h,p,b,x,A,L,D,B,Z,re,me){var ve=ee();try{return Oe(o)(h,p,b,x,A,L,D,B,Z,re,me)}catch(ye){if($(ve),!(ye instanceof O))throw ye;ke(1,0)}}function Av(o,h,p,b,x,A,L){var D=ee();try{return Oe(o)(h,p,b,x,A,L)}catch(B){if($(D),!(B instanceof O))throw B;ke(1,0)}}function Rv(o,h,p,b,x,A,L,D,B,Z,re,me){var ve=ee();try{return Oe(o)(h,p,b,x,A,L,D,B,Z,re,me)}catch(ye){if($(ve),!(ye instanceof O))throw ye;ke(1,0)}}function Cv(o,h,p,b,x,A){var L=ee();try{return Oe(o)(h,p,b,x,A)}catch(D){if($(L),!(D instanceof O))throw D;ke(1,0)}}function Pv(o,h,p,b,x,A,L,D,B,Z){var re=ee();try{return Oe(o)(h,p,b,x,A,L,D,B,Z)}catch(me){if($(re),!(me instanceof O))throw me;ke(1,0)}}function Iv(o,h,p,b){var x=ee();try{return Oe(o)(h,p,b)}catch(A){if($(x),!(A instanceof O))throw A;ke(1,0)}}function Lv(o,h,p){var b=ee();try{return Oe(o)(h,p)}catch(x){if($(b),!(x instanceof O))throw x;ke(1,0)}}function Fv(o,h,p,b,x,A){var L=ee();try{Oe(o)(h,p,b,x,A)}catch(D){if($(L),!(D instanceof O))throw D;ke(1,0)}}function Dv(o,h,p,b,x){var A=ee();try{Oe(o)(h,p,b,x)}catch(L){if($(A),!(L instanceof O))throw L;ke(1,0)}}function Nv(o,h,p,b){var x=ee();try{Oe(o)(h,p,b)}catch(A){if($(x),!(A instanceof O))throw A;ke(1,0)}}function kv(o,h,p,b,x,A,L,D,B){var Z=ee();try{Oe(o)(h,p,b,x,A,L,D,B)}catch(re){if($(Z),!(re instanceof O))throw re;ke(1,0)}}function Ov(o,h,p,b,x,A,L,D,B){var Z=ee();try{return Oe(o)(h,p,b,x,A,L,D,B)}catch(re){if($(Z),!(re instanceof O))throw re;ke(1,0)}}function Uv(o,h,p,b,x,A,L){var D=ee();try{return Oe(o)(h,p,b,x,A,L)}catch(B){if($(D),!(B instanceof O))throw B;ke(1,0)}}function Bv(o,h,p,b){var x=ee();try{Oe(o)(h,p,b)}catch(A){if($(x),!(A instanceof O))throw A;ke(1,0)}}function zv(o,h,p,b,x){var A=ee();try{return Oe(o)(h,p,b,x)}catch(L){if($(A),!(L instanceof O))throw L;ke(1,0)}}function Gv(o,h,p,b,x){var A=ee();try{return Oe(o)(h,p,b,x)}catch(L){if($(A),!(L instanceof O))throw L;ke(1,0)}}function Hv(o,h,p,b){var x=ee();try{return Oe(o)(h,p,b)}catch(A){if($(x),!(A instanceof O))throw A;ke(1,0)}}function Vv(o,h,p,b,x,A){var L=ee();try{return Oe(o)(h,p,b,x,A)}catch(D){if($(L),!(D instanceof O))throw D;ke(1,0)}}function Wv(o,h){var p=ee();try{return Oe(o)(h)}catch(b){if($(p),!(b instanceof O))throw b;ke(1,0)}}function qv(o,h,p,b,x,A,L,D){var B=ee();try{return Oe(o)(h,p,b,x,A,L,D)}catch(Z){if($(B),!(Z instanceof O))throw Z;ke(1,0)}}function jv(o,h,p,b,x,A,L){var D=ee();try{Oe(o)(h,p,b,x,A,L)}catch(B){if($(D),!(B instanceof O))throw B;ke(1,0)}}function Xv(o,h,p,b,x,A,L,D,B,Z,re,me){var ve=ee();try{return Oe(o)(h,p,b,x,A,L,D,B,Z,re,me)}catch(ye){if($(ve),!(ye instanceof O))throw ye;ke(1,0)}}function Kv(o,h,p,b,x,A,L,D,B,Z,re,me,ve,ye,De,ut,Et,St,Xt,Nt,wn,dn,Sn){var Wt=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z,re,me,ve,ye,De,ut,Et,St,Xt,Nt,wn,dn,Sn)}catch(Di){if($(Wt),!(Di instanceof O))throw Di;ke(1,0)}}function $v(o,h,p,b,x,A,L,D,B,Z,re,me,ve,ye,De,ut,Et,St,Xt,Nt,wn,dn,Sn,Wt){var Di=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z,re,me,ve,ye,De,ut,Et,St,Xt,Nt,wn,dn,Sn,Wt)}catch(Pp){if($(Di),!(Pp instanceof O))throw Pp;ke(1,0)}}function Yv(o,h,p,b,x,A,L,D,B,Z,re,me,ve){var ye=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z,re,me,ve)}catch(De){if($(ye),!(De instanceof O))throw De;ke(1,0)}}function Jv(o,h,p,b,x,A,L,D){var B=ee();try{Oe(o)(h,p,b,x,A,L,D)}catch(Z){if($(B),!(Z instanceof O))throw Z;ke(1,0)}}function Zv(o,h,p,b,x,A,L,D,B,Z,re,me,ve){var ye=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z,re,me,ve)}catch(De){if($(ye),!(De instanceof O))throw De;ke(1,0)}}function Qv(o,h,p,b,x,A,L){var D=ee();try{Oe(o)(h,p,b,x,A,L)}catch(B){if($(D),!(B instanceof O))throw B;ke(1,0)}}function ey(o,h,p,b,x,A,L,D,B,Z,re){var me=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z,re)}catch(ve){if($(me),!(ve instanceof O))throw ve;ke(1,0)}}function ty(o,h,p,b,x,A,L,D){var B=ee();try{return Oe(o)(h,p,b,x,A,L,D)}catch(Z){if($(B),!(Z instanceof O))throw Z;ke(1,0)}}function ny(o,h,p){var b=ee();try{return Oe(o)(h,p)}catch(x){if($(b),!(x instanceof O))throw x;ke(1,0)}}function iy(o,h,p){var b=ee();try{Oe(o)(h,p)}catch(x){if($(b),!(x instanceof O))throw x;ke(1,0)}}function sy(o,h,p,b,x,A,L){var D=ee();try{return Oe(o)(h,p,b,x,A,L)}catch(B){if($(D),!(B instanceof O))throw B;ke(1,0)}}function ry(o,h){var p=ee();try{return Oe(o)(h)}catch(b){if($(p),!(b instanceof O))throw b;ke(1,0)}}function ay(o,h,p,b,x,A,L,D,B,Z,re){var me=ee();try{return Oe(o)(h,p,b,x,A,L,D,B,Z,re)}catch(ve){if($(me),!(ve instanceof O))throw ve;ke(1,0)}}function oy(o,h,p,b){var x=ee();try{return Oe(o)(h,p,b)}catch(A){if($(x),!(A instanceof O))throw A;ke(1,0)}}function ly(o,h,p,b,x,A,L,D,B,Z){var re=ee();try{return Oe(o)(h,p,b,x,A,L,D,B,Z)}catch(me){if($(re),!(me instanceof O))throw me;ke(1,0)}}function cy(o,h,p,b){var x=ee();try{return Oe(o)(h,p,b)}catch(A){if($(x),!(A instanceof O))throw A;ke(1,0)}}function hy(o,h,p,b,x,A){var L=ee();try{return Oe(o)(h,p,b,x,A)}catch(D){if($(L),!(D instanceof O))throw D;ke(1,0)}}function uy(o,h,p,b,x){var A=ee();try{return Oe(o)(h,p,b,x)}catch(L){if($(A),!(L instanceof O))throw L;return ke(1,0),0n}}function dy(o,h,p,b,x){var A=ee();try{Oe(o)(h,p,b,x)}catch(L){if($(A),!(L instanceof O))throw L;ke(1,0)}}function fy(o,h,p,b,x,A){var L=ee();try{Oe(o)(h,p,b,x,A)}catch(D){if($(L),!(D instanceof O))throw D;ke(1,0)}}function py(o,h,p,b,x){var A=ee();try{Oe(o)(h,p,b,x)}catch(L){if($(A),!(L instanceof O))throw L;ke(1,0)}}function my(o,h,p,b,x,A){var L=ee();try{Oe(o)(h,p,b,x,A)}catch(D){if($(L),!(D instanceof O))throw D;ke(1,0)}}function gy(o,h,p,b,x,A,L,D,B,Z){var re=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z)}catch(me){if($(re),!(me instanceof O))throw me;ke(1,0)}}function _y(o,h,p,b,x,A,L,D,B,Z){var re=ee();try{return Oe(o)(h,p,b,x,A,L,D,B,Z)}catch(me){if($(re),!(me instanceof O))throw me;ke(1,0)}}function by(o,h,p,b,x,A){var L=ee();try{Oe(o)(h,p,b,x,A)}catch(D){if($(L),!(D instanceof O))throw D;ke(1,0)}}function vy(o,h,p,b,x,A,L,D,B,Z,re){var me=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z,re)}catch(ve){if($(me),!(ve instanceof O))throw ve;ke(1,0)}}function yy(o,h,p,b,x,A){var L=ee();try{return Oe(o)(h,p,b,x,A)}catch(D){if($(L),!(D instanceof O))throw D;ke(1,0)}}function xy(o,h,p,b,x,A,L,D){var B=ee();try{Oe(o)(h,p,b,x,A,L,D)}catch(Z){if($(B),!(Z instanceof O))throw Z;ke(1,0)}}function wy(o,h,p,b){var x=ee();try{return Oe(o)(h,p,b)}catch(A){if($(x),!(A instanceof O))throw A;ke(1,0)}}function Sy(o,h,p,b,x,A,L,D,B,Z,re){var me=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z,re)}catch(ve){if($(me),!(ve instanceof O))throw ve;ke(1,0)}}function My(o,h,p){var b=ee();try{Oe(o)(h,p)}catch(x){if($(b),!(x instanceof O))throw x;ke(1,0)}}function Ey(o,h,p){var b=ee();try{return Oe(o)(h,p)}catch(x){if($(b),!(x instanceof O))throw x;return ke(1,0),0n}}function Ty(o,h,p,b,x,A,L,D,B,Z,re,me,ve,ye,De){var ut=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z,re,me,ve,ye,De)}catch(Et){if($(ut),!(Et instanceof O))throw Et;ke(1,0)}}function Ay(o,h,p,b,x,A,L,D,B,Z,re,me,ve){var ye=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z,re,me,ve)}catch(De){if($(ye),!(De instanceof O))throw De;ke(1,0)}}function Ry(o,h,p,b,x,A,L,D,B,Z,re,me,ve,ye){var De=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z,re,me,ve,ye)}catch(ut){if($(De),!(ut instanceof O))throw ut;ke(1,0)}}function Cy(o,h,p,b,x,A,L,D,B,Z,re,me,ve,ye,De,ut,Et,St,Xt){var Nt=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z,re,me,ve,ye,De,ut,Et,St,Xt)}catch(wn){if($(Nt),!(wn instanceof O))throw wn;ke(1,0)}}function Py(o,h){var p=ee();try{return Oe(o)(h)}catch(b){if($(p),!(b instanceof O))throw b;return ke(1,0),0n}}function Iy(o,h,p,b,x,A,L,D,B,Z){var re=ee();try{return Oe(o)(h,p,b,x,A,L,D,B,Z)}catch(me){if($(re),!(me instanceof O))throw me;ke(1,0)}}function Ly(o,h,p){var b=ee();try{return Oe(o)(h,p)}catch(x){if($(b),!(x instanceof O))throw x;ke(1,0)}}function Fy(o,h,p,b,x,A,L){var D=ee();try{Oe(o)(h,p,b,x,A,L)}catch(B){if($(D),!(B instanceof O))throw B;ke(1,0)}}function Dy(o,h,p,b,x,A,L){var D=ee();try{Oe(o)(h,p,b,x,A,L)}catch(B){if($(D),!(B instanceof O))throw B;ke(1,0)}}function Ny(o,h,p){var b=ee();try{return Oe(o)(h,p)}catch(x){if($(b),!(x instanceof O))throw x;ke(1,0)}}function ky(o,h,p){var b=ee();try{Oe(o)(h,p)}catch(x){if($(b),!(x instanceof O))throw x;ke(1,0)}}function Oy(o,h,p,b){var x=ee();try{Oe(o)(h,p,b)}catch(A){if($(x),!(A instanceof O))throw A;ke(1,0)}}function Uy(o){var h=ee();try{return Oe(o)()}catch(p){if($(h),!(p instanceof O))throw p;return ke(1,0),0n}}function By(o,h,p,b,x,A){var L=ee();try{Oe(o)(h,p,b,x,A)}catch(D){if($(L),!(D instanceof O))throw D;ke(1,0)}}function zy(o,h,p,b,x,A,L,D,B,Z,re,me,ve){var ye=ee();try{return Oe(o)(h,p,b,x,A,L,D,B,Z,re,me,ve)}catch(De){if($(ye),!(De instanceof O))throw De;ke(1,0)}}function Gy(o,h,p,b){var x=ee();try{return Oe(o)(h,p,b)}catch(A){if($(x),!(A instanceof O))throw A;ke(1,0)}}function Hy(o,h,p,b,x,A,L,D,B,Z,re,me){var ve=ee();try{return Oe(o)(h,p,b,x,A,L,D,B,Z,re,me)}catch(ye){if($(ve),!(ye instanceof O))throw ye;ke(1,0)}}function Vy(o,h,p,b,x,A,L,D,B,Z,re,me,ve,ye,De,ut){var Et=ee();try{Oe(o)(h,p,b,x,A,L,D,B,Z,re,me,ve,ye,De,ut)}catch(St){if($(Et),!(St instanceof O))throw St;ke(1,0)}}var Cp;function Wy(){xp(),k()}function su(){if(bt>0){Mt=su;return}if(Wy(),$e(),bt>0){Mt=su;return}function o(){T(!Cp),Cp=!0,t.calledRun=!0,!C&&(Qe(),te?.(t),t.onRuntimeInitialized?.(),X("onRuntimeInitialized"),T(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),yt())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),o()},1)):o(),G()}function qy(){var o=R,h=M,p=!1;R=M=b=>{p=!0};try{tu(0),["stdout","stderr"].forEach(b=>{var x=P.analyzePath("/dev/"+b);if(x){var A=x.object,L=A.rdev,D=ue.ttys[L];D?.output?.length&&(p=!0)}})}catch{}R=o,M=h,p&&Ge("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function jy(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();X("preInit")}jy(),su(),Ae?e=t:e=new Promise((o,h)=>{te=o,xe=h});for(let o of Object.keys(t))o in s||Object.defineProperty(s,o,{configurable:!0,get(){Se(`Access to module property ('${o}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),Ip=Xy;var Cm=0,Ju=1,Pm=2;var Es=1,Im=2,Ba=3,ji=0,Mn=1,An=2,Pr=0,za=1,ll=2,Zu=3,Qu=4,Lm=5;var Ir=100,Fm=101,Dm=102,Nm=103,km=104,Om=200,Um=201,Bm=202,zm=203,ed=204,td=205,Gm=206,Hm=207,Vm=208,Wm=209,qm=210,jm=211,Xm=212,Km=213,$m=214,jc=0,Xc=1,Kc=2,ba=3,$c=4,Yc=5,Jc=6,Zc=7,nd=0,Ym=1,Jm=2,Xi=0,id=1,sd=2,rd=3,ad=4,od=5,ld=6,Ts=7,Du="attached",Zm="detached",cd=300,As=301,Xs=302,cl=303,hl=304,Hs=1e3,si=1001,va=1002,Jt=1003,Ga=1004;var ul=1005;var gn=1006,S0=1007;var Ki=1008;var Gn=1009,hd=1010,ud=1011,Ha=1012,M0=1013,wi=1014,Rn=1015,Si=1016,E0=1017,T0=1018,Lr=1020,dd=35902,fd=35899,pd=1021,md=1022,li=1023,Bi=1026,$i=1027,A0=1028,R0=1029,Ks=1030,C0=1031;var P0=1033,dl=33776,fl=33777,pl=33778,ml=33779,I0=35840,L0=35841,F0=35842,D0=35843,N0=36196,k0=37492,O0=37496,U0=37488,B0=37489,gl=37490,z0=37491,G0=37808,H0=37809,V0=37810,W0=37811,q0=37812,j0=37813,X0=37814,K0=37815,$0=37816,Y0=37817,J0=37818,Z0=37819,Q0=37820,eh=37821,th=36492,nh=36494,ih=36495,sh=36283,rh=36284,_l=36285,ah=36286;var _r=2300,br=2301,Wc=2302,Nu=2303,ku=2400,Ou=2401,Uu=2402,Qm=2500;var gd=0,bl=1,Va=2,eg=3200;var oh=0,tg=1,Rs="",en="srgb",Dn="srgb-linear",Fo="linear",qt="srgb";var qc=7680;var ng=519,ig=512,sg=513,rg=514,_d=515,ag=516,og=517,bd=518,vd=519,yd=35044;var xd="300 es",ri=2e3,ya=2001;function Ky(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var $y={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($y.Float16Array=Float16Array);function Yy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function xa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lg(){let s=xa("canvas");return s.style.display="block",s}var Lp={},wa=null;function Do(...s){let e="THREE."+s.shift();wa?wa("log",e,...s):console.log(e,...s)}function cg(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function lt(...s){s=cg(s);let e="THREE."+s.shift();if(wa)wa("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function gt(...s){s=cg(s);let e="THREE."+s.shift();if(wa)wa("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ai(...s){let e=s.join(" ");e in Lp||(Lp[e]=!0,lt(...s))}function hg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ug={[jc]:jc,[Kc]:Jc,[$c]:$c,[ba]:Yc,[Xc]:Xc,[Jc]:Kc,[Zc]:Zc,[Yc]:ba},zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fp=1234567,Co=Math.PI/180,vr=180/Math.PI;function Mi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[s&255]+En[s>>8&255]+En[s>>16&255]+En[s>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function Tt(s,e,t){return Math.max(e,Math.min(t,s))}function wd(s,e){return(s%e+e)%e}function Jy(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Zy(s,e,t){return s!==e?(t-s)/(e-s):0}function Po(s,e,t){return(1-t)*s+t*e}function Qy(s,e,t,n){return Po(s,e,1-Math.exp(-t*n))}function ex(s,e=1){return e-Math.abs(wd(s,e*2)-e)}function tx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function nx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ix(s,e){return s+Math.floor(Math.random()*(e-s+1))}function sx(s,e){return s+Math.random()*(e-s)}function rx(s){return s*(.5-Math.random())}function ax(s){s!==void 0&&(Fp=s);let e=Fp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ox(s){return s*Co}function lx(s){return s*vr}function cx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function hx(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function vl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function ux(s,e,t,n,i){let r=Math.cos,a=Math.sin,l=r(t/2),c=a(t/2),u=r((e+n)/2),d=a((e+n)/2),f=r((e-n)/2),m=a((e-n)/2),g=r((n-e)/2),_=a((n-e)/2);switch(i){case"XYX":s.set(l*d,c*f,c*m,l*u);break;case"YZY":s.set(c*m,l*d,c*f,l*u);break;case"ZXZ":s.set(c*f,c*m,l*d,l*u);break;case"XZX":s.set(l*d,c*_,c*g,l*u);break;case"YXY":s.set(c*g,l*d,c*_,l*u);break;case"ZYZ":s.set(c*_,c*g,l*d,l*u);break;default:lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function lh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Md(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Wa={DEG2RAD:Co,RAD2DEG:vr,generateUUID:Mi,clamp:Tt,euclideanModulo:wd,mapLinear:Jy,inverseLerp:Zy,lerp:Po,damp:Qy,pingpong:ex,smoothstep:tx,smootherstep:nx,randInt:ix,randFloat:sx,randFloatSpread:rx,seededRandom:ax,degToRad:ox,radToDeg:lx,isPowerOfTwo:cx,ceilPowerOfTwo:hx,floorPowerOfTwo:vl,setQuaternionFromProperEuler:ux,normalize:Md,denormalize:Sd},Ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,l){let c=n[i+0],u=n[i+1],d=n[i+2],f=n[i+3],m=r[a+0],g=r[a+1],_=r[a+2],w=r[a+3];if(f!==w||c!==m||u!==g||d!==_){let v=c*m+u*g+d*_+f*w;v<0&&(m=-m,g=-g,_=-_,w=-w,v=-v);let y=1-l;if(v<.9995){let E=Math.acos(v),R=Math.sin(E);y=Math.sin(y*E)/R,l=Math.sin(l*E)/R,c=c*y+m*l,u=u*y+g*l,d=d*y+_*l,f=f*y+w*l}else{c=c*y+m*l,u=u*y+g*l,d=d*y+_*l,f=f*y+w*l;let E=1/Math.sqrt(c*c+u*u+d*d+f*f);c*=E,u*=E,d*=E,f*=E}}e[t]=c,e[t+1]=u,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,a){let l=n[i],c=n[i+1],u=n[i+2],d=n[i+3],f=r[a],m=r[a+1],g=r[a+2],_=r[a+3];return e[t]=l*_+d*f+c*g-u*m,e[t+1]=c*_+d*m+u*f-l*g,e[t+2]=u*_+d*g+l*m-c*f,e[t+3]=d*_-l*f-c*m-u*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,u=l(n/2),d=l(i/2),f=l(r/2),m=c(n/2),g=c(i/2),_=c(r/2);switch(a){case"XYZ":this._x=m*d*f+u*g*_,this._y=u*g*f-m*d*_,this._z=u*d*_+m*g*f,this._w=u*d*f-m*g*_;break;case"YXZ":this._x=m*d*f+u*g*_,this._y=u*g*f-m*d*_,this._z=u*d*_-m*g*f,this._w=u*d*f+m*g*_;break;case"ZXY":this._x=m*d*f-u*g*_,this._y=u*g*f+m*d*_,this._z=u*d*_+m*g*f,this._w=u*d*f-m*g*_;break;case"ZYX":this._x=m*d*f-u*g*_,this._y=u*g*f+m*d*_,this._z=u*d*_-m*g*f,this._w=u*d*f+m*g*_;break;case"YZX":this._x=m*d*f+u*g*_,this._y=u*g*f+m*d*_,this._z=u*d*_-m*g*f,this._w=u*d*f-m*g*_;break;case"XZY":this._x=m*d*f-u*g*_,this._y=u*g*f-m*d*_,this._z=u*d*_+m*g*f,this._w=u*d*f+m*g*_;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],l=t[5],c=t[9],u=t[2],d=t[6],f=t[10],m=n+l+f;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(d-c)*g,this._y=(r-u)*g,this._z=(a-i)*g}else if(n>l&&n>f){let g=2*Math.sqrt(1+n-l-f);this._w=(d-c)/g,this._x=.25*g,this._y=(i+a)/g,this._z=(r+u)/g}else if(l>f){let g=2*Math.sqrt(1+l-n-f);this._w=(r-u)/g,this._x=(i+a)/g,this._y=.25*g,this._z=(c+d)/g}else{let g=2*Math.sqrt(1+f-n-l);this._w=(a-i)/g,this._x=(r+u)/g,this._y=(c+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,l=t._x,c=t._y,u=t._z,d=t._w;return this._x=n*d+a*l+i*u-r*c,this._y=i*d+a*c+r*l-n*u,this._z=r*d+a*u+n*c-i*l,this._w=a*d-n*l-i*c-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,i=-i,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let u=Math.acos(l),d=Math.sin(u);c=Math.sin(c*u)/d,t=Math.sin(t*u)/d,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,l=e.z,c=e.w,u=2*(a*i-l*n),d=2*(l*t-r*i),f=2*(r*n-a*t);return this.x=t+c*u+a*f-l*d,this.y=n+c*d+l*u-r*f,this.z=i+c*f+r*d-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=i*c-r*l,this.y=r*a-n*c,this.z=n*l-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ru.copy(this).projectOnVector(e),this.sub(ru)}reflect(e){return this.sub(ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ru=new V,Dp=new Xn,xt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,l,c,u)}set(e,t,n,i,r,a,l,c,u){let d=this.elements;return d[0]=e,d[1]=i,d[2]=l,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],u=n[1],d=n[4],f=n[7],m=n[2],g=n[5],_=n[8],w=i[0],v=i[3],y=i[6],E=i[1],R=i[4],M=i[7],I=i[2],C=i[5],S=i[8];return r[0]=a*w+l*E+c*I,r[3]=a*v+l*R+c*C,r[6]=a*y+l*M+c*S,r[1]=u*w+d*E+f*I,r[4]=u*v+d*R+f*C,r[7]=u*y+d*M+f*S,r[2]=m*w+g*E+_*I,r[5]=m*v+g*R+_*C,r[8]=m*y+g*M+_*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],c=e[6],u=e[7],d=e[8];return t*a*d-t*l*u-n*r*d+n*l*c+i*r*u-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],c=e[6],u=e[7],d=e[8],f=d*a-l*u,m=l*c-d*r,g=u*r-a*c,_=t*f+n*m+i*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/_;return e[0]=f*w,e[1]=(i*u-d*n)*w,e[2]=(l*n-i*a)*w,e[3]=m*w,e[4]=(d*t-i*c)*w,e[5]=(i*r-l*t)*w,e[6]=g*w,e[7]=(n*c-u*t)*w,e[8]=(a*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,l){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*a+u*l)+a+e,-i*u,i*c,-i*(-u*a+c*l)+l+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(au.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(au.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(au.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},au=new xt,Np=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kp=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dx(){let s={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qt&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qt&&(i.r=_a(i.r),i.g=_a(i.g),i.b=_a(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rs?Fo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Dn]:{primaries:e,whitePoint:n,transfer:Fo,toXYZ:Np,fromXYZ:kp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:qt,toXYZ:Np,fromXYZ:kp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),s}var Pt=dx();function fs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _a(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ia,Qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ia===void 0&&(ia=xa("canvas")),ia.width=e.width,ia.height=e.height;let i=ia.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ia}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fx=0,Sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?r.push(ou(i[a].image)):r.push(ou(i[a]))}else r=ou(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ou(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Qc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var px=0,lu=new V,_n=class s extends zi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=si,i=si,r=gn,a=Ki,l=li,c=Gn,u=s.DEFAULT_ANISOTROPY,d=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Mi(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lu).x}get height(){return this.source.getSize(lu).y}get depth(){return this.source.getSize(lu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hs:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hs:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=cd;_n.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,u=c[0],d=c[4],f=c[8],m=c[1],g=c[5],_=c[9],w=c[2],v=c[6],y=c[10];if(Math.abs(d-m)<.01&&Math.abs(f-w)<.01&&Math.abs(_-v)<.01){if(Math.abs(d+m)<.1&&Math.abs(f+w)<.1&&Math.abs(_+v)<.1&&Math.abs(u+g+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(u+1)/2,M=(g+1)/2,I=(y+1)/2,C=(d+m)/4,S=(f+w)/4,T=(_+v)/4;return R>M&&R>I?R<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(R),i=C/n,r=S/n):M>I?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=C/i,r=T/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=S/r,i=T/r),this.set(n,i,r,t),this}let E=Math.sqrt((v-_)*(v-_)+(f-w)*(f-w)+(m-d)*(m-d));return Math.abs(E)<.001&&(E=1),this.x=(v-_)/E,this.y=(f-w)/E,this.z=(m-d)/E,this.w=Math.acos((u+g+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},e0=class extends zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Sa(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends e0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},No=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var t0=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,l,c,u,d,f,m,g,_,w,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,l,c,u,d,f,m,g,_,w,v)}set(e,t,n,i,r,a,l,c,u,d,f,m,g,_,w,v){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=i,y[1]=r,y[5]=a,y[9]=l,y[13]=c,y[2]=u,y[6]=d,y[10]=f,y[14]=m,y[3]=g,y[7]=_,y[11]=w,y[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/sa.setFromMatrixColumn(e,0).length(),r=1/sa.setFromMatrixColumn(e,1).length(),a=1/sa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(i),u=Math.sin(i),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let m=a*d,g=a*f,_=l*d,w=l*f;t[0]=c*d,t[4]=-c*f,t[8]=u,t[1]=g+_*u,t[5]=m-w*u,t[9]=-l*c,t[2]=w-m*u,t[6]=_+g*u,t[10]=a*c}else if(e.order==="YXZ"){let m=c*d,g=c*f,_=u*d,w=u*f;t[0]=m+w*l,t[4]=_*l-g,t[8]=a*u,t[1]=a*f,t[5]=a*d,t[9]=-l,t[2]=g*l-_,t[6]=w+m*l,t[10]=a*c}else if(e.order==="ZXY"){let m=c*d,g=c*f,_=u*d,w=u*f;t[0]=m-w*l,t[4]=-a*f,t[8]=_+g*l,t[1]=g+_*l,t[5]=a*d,t[9]=w-m*l,t[2]=-a*u,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let m=a*d,g=a*f,_=l*d,w=l*f;t[0]=c*d,t[4]=_*u-g,t[8]=m*u+w,t[1]=c*f,t[5]=w*u+m,t[9]=g*u-_,t[2]=-u,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let m=a*c,g=a*u,_=l*c,w=l*u;t[0]=c*d,t[4]=w-m*f,t[8]=_*f+g,t[1]=f,t[5]=a*d,t[9]=-l*d,t[2]=-u*d,t[6]=g*f+_,t[10]=m-w*f}else if(e.order==="XZY"){let m=a*c,g=a*u,_=l*c,w=l*u;t[0]=c*d,t[4]=-f,t[8]=u*d,t[1]=m*f+w,t[5]=a*d,t[9]=g*f-_,t[2]=_*f-g,t[6]=l*d,t[10]=w*f+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mx,e,gx)}lookAt(e,t,n){let i=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Os.crossVectors(n,qn),Os.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Os.crossVectors(n,qn)),Os.normalize(),dc.crossVectors(qn,Os),i[0]=Os.x,i[4]=dc.x,i[8]=qn.x,i[1]=Os.y,i[5]=dc.y,i[9]=qn.y,i[2]=Os.z,i[6]=dc.z,i[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],u=n[12],d=n[1],f=n[5],m=n[9],g=n[13],_=n[2],w=n[6],v=n[10],y=n[14],E=n[3],R=n[7],M=n[11],I=n[15],C=i[0],S=i[4],T=i[8],z=i[12],k=i[1],G=i[5],O=i[9],W=i[13],Q=i[2],ie=i[6],X=i[10],j=i[14],ce=i[3],ae=i[7],fe=i[11],q=i[15];return r[0]=a*C+l*k+c*Q+u*ce,r[4]=a*S+l*G+c*ie+u*ae,r[8]=a*T+l*O+c*X+u*fe,r[12]=a*z+l*W+c*j+u*q,r[1]=d*C+f*k+m*Q+g*ce,r[5]=d*S+f*G+m*ie+g*ae,r[9]=d*T+f*O+m*X+g*fe,r[13]=d*z+f*W+m*j+g*q,r[2]=_*C+w*k+v*Q+y*ce,r[6]=_*S+w*G+v*ie+y*ae,r[10]=_*T+w*O+v*X+y*fe,r[14]=_*z+w*W+v*j+y*q,r[3]=E*C+R*k+M*Q+I*ce,r[7]=E*S+R*G+M*ie+I*ae,r[11]=E*T+R*O+M*X+I*fe,r[15]=E*z+R*W+M*j+I*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],l=e[5],c=e[9],u=e[13],d=e[2],f=e[6],m=e[10],g=e[14],_=e[3],w=e[7],v=e[11],y=e[15],E=c*g-u*m,R=l*g-u*f,M=l*m-c*f,I=a*g-u*d,C=a*m-c*d,S=a*f-l*d;return t*(w*E-v*R+y*M)-n*(_*E-v*I+y*C)+i*(_*R-w*I+y*S)-r*(_*M-w*C+v*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10];return t*(a*d-l*u)-n*(r*d-l*c)+i*(r*u-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],c=e[6],u=e[7],d=e[8],f=e[9],m=e[10],g=e[11],_=e[12],w=e[13],v=e[14],y=e[15],E=t*l-n*a,R=t*c-i*a,M=t*u-r*a,I=n*c-i*l,C=n*u-r*l,S=i*u-r*c,T=d*w-f*_,z=d*v-m*_,k=d*y-g*_,G=f*v-m*w,O=f*y-g*w,W=m*y-g*v,Q=E*W-R*O+M*G+I*k-C*z+S*T;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ie=1/Q;return e[0]=(l*W-c*O+u*G)*ie,e[1]=(i*O-n*W-r*G)*ie,e[2]=(w*S-v*C+y*I)*ie,e[3]=(m*C-f*S-g*I)*ie,e[4]=(c*k-a*W-u*z)*ie,e[5]=(t*W-i*k+r*z)*ie,e[6]=(v*M-_*S-y*R)*ie,e[7]=(d*S-m*M+g*R)*ie,e[8]=(a*O-l*k+u*T)*ie,e[9]=(n*k-t*O-r*T)*ie,e[10]=(_*C-w*M+y*E)*ie,e[11]=(f*M-d*C-g*E)*ie,e[12]=(l*z-a*G-c*T)*ie,e[13]=(t*G-n*z+i*T)*ie,e[14]=(w*R-_*I-v*E)*ie,e[15]=(d*I-f*R+m*E)*ie,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,u=r*a,d=r*l;return this.set(u*a+n,u*l-i*c,u*c+i*l,0,u*l+i*c,d*l+n,d*c-i*a,0,u*c-i*l,d*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,u=r+r,d=a+a,f=l+l,m=r*u,g=r*d,_=r*f,w=a*d,v=a*f,y=l*f,E=c*u,R=c*d,M=c*f,I=n.x,C=n.y,S=n.z;return i[0]=(1-(w+y))*I,i[1]=(g+M)*I,i[2]=(_-R)*I,i[3]=0,i[4]=(g-M)*C,i[5]=(1-(m+y))*C,i[6]=(v+E)*C,i[7]=0,i[8]=(_+R)*S,i[9]=(v-E)*S,i[10]=(1-(m+w))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=sa.set(i[0],i[1],i[2]).length(),l=sa.set(i[4],i[5],i[6]).length(),c=sa.set(i[8],i[9],i[10]).length();r<0&&(a=-a),mi.copy(this);let u=1/a,d=1/l,f=1/c;return mi.elements[0]*=u,mi.elements[1]*=u,mi.elements[2]*=u,mi.elements[4]*=d,mi.elements[5]*=d,mi.elements[6]*=d,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,t.setFromRotationMatrix(mi),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,i,r,a,l=ri,c=!1){let u=this.elements,d=2*r/(t-e),f=2*r/(n-i),m=(t+e)/(t-e),g=(n+i)/(n-i),_,w;if(c)_=r/(a-r),w=a*r/(a-r);else if(l===ri)_=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(l===ya)_=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=f,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=w,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,i,r,a,l=ri,c=!1){let u=this.elements,d=2/(t-e),f=2/(n-i),m=-(t+e)/(t-e),g=-(n+i)/(n-i),_,w;if(c)_=1/(a-r),w=a/(a-r);else if(l===ri)_=-2/(a-r),w=-(a+r)/(a-r);else if(l===ya)_=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=0,u[12]=m,u[1]=0,u[5]=f,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=_,u[14]=w,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sa=new V,mi=new vt,mx=new V(0,0,0),gx=new V(1,1,1),Os=new V,dc=new V,qn=new V,Op=new vt,Up=new Xn,ps=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],l=i[8],c=i[1],u=i[5],d=i[9],f=i[2],m=i[6],g=i[10];switch(t){case"XYZ":this._y=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Op.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Op,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Up.setFromEuler(this),this.setFromQuaternion(Up,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ps.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_x=0,Bp=new V,ra=new Xn,os=new vt,fc=new V,bo=new V,bx=new V,vx=new Xn,zp=new V(1,0,0),Gp=new V(0,1,0),Hp=new V(0,0,1),Vp={type:"added"},yx={type:"removed"},aa={type:"childadded",child:null},cu={type:"childremoved",child:null},hu=!0,uu=!0,un=class s extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new V,t=new ps,n=new Xn,i=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new vt},normalMatrix:{value:new xt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=hu,this.matrixWorldAutoUpdate=uu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ra.setFromAxisAngle(e,t),this.quaternion.multiply(ra),this}rotateOnWorldAxis(e,t){return ra.setFromAxisAngle(e,t),this.quaternion.premultiply(ra),this}rotateX(e){return this.rotateOnAxis(zp,e)}rotateY(e){return this.rotateOnAxis(Gp,e)}rotateZ(e){return this.rotateOnAxis(Hp,e)}translateOnAxis(e,t){return Bp.copy(e).applyQuaternion(this.quaternion),this.position.add(Bp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zp,e)}translateY(e){return this.translateOnAxis(Gp,e)}translateZ(e){return this.translateOnAxis(Hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fc.copy(e):fc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(bo,fc,this.up):os.lookAt(fc,bo,this.up),this.quaternion.setFromRotationMatrix(os),i&&(os.extractRotation(i.matrixWorld),ra.setFromRotationMatrix(os),this.quaternion.premultiply(ra.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vp),aa.child=e,this.dispatchEvent(aa),aa.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yx),cu.child=e,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vp),aa.child=e,this.dispatchEvent(aa),aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,bx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,vx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,d=c.length;u<d;u++){let f=c[u];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(r(e.materials,this.material[c]));i.material=l}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];i.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),u=a(e.textures),d=a(e.images),f=a(e.shapes),m=a(e.skeletons),g=a(e.animations),_=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(l){let c=[];for(let u in l){let d=l[u];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uu=e}};un.DEFAULT_UP=new V(0,1,0);var kt=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},xx={type:"move"},Ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,l=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let w of e.hand.values()){let v=t.getJointPose(w,n),y=this._getHandJoint(u,w);v!==null&&(y.matrix.fromArray(v.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=v.radius),y.visible=v!==null}let d=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],m=d.position.distanceTo(f.position),g=.02,_=.005;u.inputState.pinching&&m>g+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&m<=g-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(xx)))}return l!==null&&(l.visible=i!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},dr={h:0,s:0,l:0};function du(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Pt.workingColorSpace){if(e=wd(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=du(a,r,e+1/3),this.g=du(a,r,e),this.b=du(a,r,e-1/3)}return Pt.colorSpaceToWorking(this,i),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=dg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Pt.workingToColorSpace(Tn.copy(this),e),Math.round(Tt(Tn.r*255,0,255))*65536+Math.round(Tt(Tn.g*255,0,255))*256+Math.round(Tt(Tn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,i=Tn.g,r=Tn.b,a=Math.max(n,i,r),l=Math.min(n,i,r),c,u,d=(l+a)/2;if(l===a)c=0,u=0;else{let f=a-l;switch(u=d<=.5?f/(a+l):f/(2-a-l),a){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=u,e.l=d,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=en){Pt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,i=Tn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(dr),gi.s===0&&(gi.h=dr.h),dr.s===0&&(dr.h=gi.h);let n=Po(gi.h,dr.h,t),i=Po(gi.s,dr.s,t),r=Po(gi.l,dr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new ct;ct.NAMES=dg;var Gi=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ps,this.environmentIntensity=1,this.environmentRotation=new ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new V,ls=new V,fu=new V,cs=new V,oa=new V,la=new V,Wp=new V,pu=new V,mu=new V,gu=new V,_u=new Ut,bu=new Ut,vu=new Ut,ko=class s{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_i.subVectors(e,t),i.cross(_i);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){_i.subVectors(i,t),ls.subVectors(n,t),fu.subVectors(e,t);let a=_i.dot(_i),l=_i.dot(ls),c=_i.dot(fu),u=ls.dot(ls),d=ls.dot(fu),f=a*u-l*l;if(f===0)return r.set(0,0,0),null;let m=1/f,g=(u*c-l*d)*m,_=(a*d-l*c)*m;return r.set(1-g-_,_,g)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,n,i,r,a,l,c){return this.getBarycoord(e,t,n,i,cs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,cs.x),c.addScaledVector(a,cs.y),c.addScaledVector(l,cs.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return _u.setScalar(0),bu.setScalar(0),vu.setScalar(0),_u.fromBufferAttribute(e,t),bu.fromBufferAttribute(e,n),vu.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(_u,r.x),a.addScaledVector(bu,r.y),a.addScaledVector(vu,r.z),a}static isFrontFacing(e,t,n,i){return _i.subVectors(n,t),ls.subVectors(e,t),_i.cross(ls).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),_i.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,l;oa.subVectors(i,n),la.subVectors(r,n),pu.subVectors(e,n);let c=oa.dot(pu),u=la.dot(pu);if(c<=0&&u<=0)return t.copy(n);mu.subVectors(e,i);let d=oa.dot(mu),f=la.dot(mu);if(d>=0&&f<=d)return t.copy(i);let m=c*f-d*u;if(m<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(oa,a);gu.subVectors(e,r);let g=oa.dot(gu),_=la.dot(gu);if(_>=0&&g<=_)return t.copy(r);let w=g*u-c*_;if(w<=0&&u>=0&&_<=0)return l=u/(u-_),t.copy(n).addScaledVector(la,l);let v=d*_-g*f;if(v<=0&&f-d>=0&&g-_>=0)return Wp.subVectors(r,i),l=(f-d)/(f-d+(g-_)),t.copy(i).addScaledVector(Wp,l);let y=1/(v+w+m);return a=w*y,l=m*y,t.copy(n).addScaledVector(oa,a).addScaledVector(la,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$n=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pc.copy(n.boundingBox)),pc.applyMatrix4(e.matrixWorld),this.union(pc)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(vo),mc.subVectors(this.max,vo),ca.subVectors(e.a,vo),ha.subVectors(e.b,vo),ua.subVectors(e.c,vo),!yu(wx,ca,ha,ua,mc)))return!1;Us.subVectors(ha,ca),Bs.subVectors(ua,ha),fr.subVectors(ca,ua);let t=[0,-Us.z,Us.y,0,-Bs.z,Bs.y,0,-fr.z,fr.y,Us.z,0,-Us.x,Bs.z,0,-Bs.x,fr.z,0,-fr.x,-Us.y,Us.x,0,-Bs.y,Bs.x,0,-fr.y,fr.x,0];return yu(t,ca,ha,ua,mc)?(gc.crossVectors(Us,Bs),t=[gc.x,gc.y,gc.z],yu(t,ca,ha,ua,mc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new V,new V,new V,new V,new V,new V,new V,new V],bi=new V,pc=new $n,ca=new V,ha=new V,ua=new V,Us=new V,Bs=new V,fr=new V,vo=new V,mc=new V,gc=new V,pr=new V,wx=[1,0,0,0,1,0,0,0,1];function yu(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){pr.fromArray(s,r);let l=i.x*Math.abs(pr.x)+i.y*Math.abs(pr.y)+i.z*Math.abs(pr.z),c=e.dot(pr),u=t.dot(pr),d=n.dot(pr);if(Math.max(-Math.max(c,u,d),Math.min(c,u,d))>l)return!1}return!0}var mn=new V,_c=new Ue,Sx=0,on=class extends zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yd,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?lh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_c.fromBufferAttribute(this,t),_c.applyMatrix3(e),this.setXY(t,_c.x,_c.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.array)}};var Ta=class extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Aa=class extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mx=new $n,yo=new V,xu=new V,Un=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mx.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(yo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(xu)),this.expandByPoint(yo.copy(e.center).sub(xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ex=0,ii=new vt,wu=new un,da=new V,jn=new $n,xo=new $n,Ni=new V,bc=new V,vc=new V,Kt=class s extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ky(e)?Aa:Ta)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return wu.lookAt(e),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(bc.addVectors(this.boundingBox.min,jn.min),vc.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(bc),this.boundingBox.expandByPoint(vc)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];xo.setFromBufferAttribute(l),this.morphTargetsRelative?(bc.addVectors(jn.min,xo.min),vc.addVectors(jn.max,xo.max),jn.expandByPoint(bc),jn.expandByPoint(vc)):(jn.expandByPoint(xo.min),jn.expandByPoint(xo.max))}jn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Ni.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ni));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let u=0,d=l.count;u<d;u++)Ni.fromBufferAttribute(l,u),c&&(da.fromBufferAttribute(e,u),Ni.add(da)),i=Math.max(i,n.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new on(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],u=new Uint8Array(n.count);for(let z=0;z<n.count;z++)l[z]=new V,c[z]=new V;let d=new V,f=new V,m=new V,g=new Ue,_=new Ue,w=new Ue,v=new V,y=new V;function E(z,k,G){u[z]=u[k]=u[G]=1,d.fromBufferAttribute(n,z),f.fromBufferAttribute(n,k),m.fromBufferAttribute(n,G),g.fromBufferAttribute(r,z),_.fromBufferAttribute(r,k),w.fromBufferAttribute(r,G),f.sub(d),m.sub(d),_.sub(g),w.sub(g);let O=1/(_.x*w.y-w.x*_.y);isFinite(O)&&(v.copy(f).multiplyScalar(w.y).addScaledVector(m,-_.y).multiplyScalar(O),y.copy(m).multiplyScalar(_.x).addScaledVector(f,-w.x).multiplyScalar(O),l[z].add(v),l[k].add(v),l[G].add(v),c[z].add(y),c[k].add(y),c[G].add(y))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let z=0,k=R.length;z<k;++z){let G=R[z],O=G.start,W=G.count;for(let Q=O,ie=Math.min(e.count,O+W);Q<ie;Q+=3)E(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}let M=new V,I=new V,C=new V,S=new V;function T(z){C.fromBufferAttribute(i,z),S.copy(C);let k=l[z];M.copy(k),M.sub(C.multiplyScalar(C.dot(k))).normalize(),M.lengthSq()===0&&(Math.abs(S.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(S,M).normalize()),I.crossVectors(S,k);let O=I.dot(c[z])<0?-1:1;a.setXYZW(z,M.x,M.y,M.z,O)}for(let z=0,k=n.count;z<k;++z)u[z]&&T(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);let i=new V,r=new V,a=new V,l=new V,c=new V,u=new V,d=new V,f=new V;if(e)for(let m=0,g=e.count;m<g;m+=3){let _=e.getX(m+0),w=e.getX(m+1),v=e.getX(m+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,w),a.fromBufferAttribute(t,v),d.subVectors(a,r),f.subVectors(i,r),d.cross(f),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,v),l.add(d),c.add(d),u.add(d),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let m=0,g=t.count;m<g;m+=3)i.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),d.subVectors(a,r),f.subVectors(i,r),d.cross(f),n.setXYZ(m+0,d.x,d.y,d.z),n.setXYZ(m+1,d.x,d.y,d.z),n.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(l,c){let u=l.array,d=l.itemSize,f=l.normalized,m=new u.constructor(c.length*d),g=0,_=0;for(let w=0,v=c.length;w<v;w++){l.isInterleavedBufferAttribute?g=c[w]*l.data.stride+l.offset:g=c[w]*d;for(let y=0;y<d;y++)m[_++]=u[g++]}return new on(m,d,f)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let l in i){let c=i[l],u=e(c,n);t.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let c=[],u=r[l];for(let d=0,f=u.length;d<f;d++){let m=u[d],g=e(m,n);c.push(g)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let u=n[c];e.data.attributes[c]=u.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],d=[];for(let f=0,m=u.length;f<m;f++){let g=u[f];d.push(g.toJSON(e.data))}d.length>0&&(i[c]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let d=i[u];this.setAttribute(u,d.clone(t))}let r=e.morphAttributes;for(let u in r){let d=[],f=r[u];for(let m=0,g=f.length;m<g;m++)d.push(f[m].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,d=a.length;u<d;u++){let f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ra=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yd,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Mi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Fn=new V,Ca=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?lh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Do("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Do("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.data.array)}},Su=new V,Tx=new V,Ax=new xt,sn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Su.subVectors(n,t).cross(Tx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Su),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ax.getNormalMatrix(e),i=this.coplanarPoint(Su).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rx=0,Nn=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=za,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ed,this.blendDst=td,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ng,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qc,this.stencilZFail=qc,this.stencilZPass=qc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new sn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var us=new V,Mu=new V,yc=new V,xc=new V,Vs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Mu.copy(e).add(t).multiplyScalar(.5),yc.copy(t).sub(e).normalize(),xc.copy(this.origin).sub(Mu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(yc),l=xc.dot(this.direction),c=-xc.dot(yc),u=xc.lengthSq(),d=Math.abs(1-a*a),f,m,g,_;if(d>0)if(f=a*c-l,m=a*l-c,_=r*d,f>=0)if(m>=-_)if(m<=_){let w=1/d;f*=w,m*=w,g=f*(f+a*m+2*l)+m*(a*f+m+2*c)+u}else m=r,f=Math.max(0,-(a*m+l)),g=-f*f+m*(m+2*c)+u;else m=-r,f=Math.max(0,-(a*m+l)),g=-f*f+m*(m+2*c)+u;else m<=-_?(f=Math.max(0,-(-a*r+l)),m=f>0?-r:Math.min(Math.max(-r,-c),r),g=-f*f+m*(m+2*c)+u):m<=_?(f=0,m=Math.min(Math.max(-r,-c),r),g=m*(m+2*c)+u):(f=Math.max(0,-(a*r+l)),m=f>0?r:Math.min(Math.max(-r,-c),r),g=-f*f+m*(m+2*c)+u);else m=a>0?-r:r,f=Math.max(0,-(a*m+l)),g=-f*f+m*(m+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Mu).addScaledVector(yc,m),g}intersectSphere(e,t){if(e.radius<0)return null;us.subVectors(e.center,this.origin);let n=us.dot(this.direction),i=us.dot(us)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,l,c,u=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,m=this.origin;return u>=0?(n=(e.min.x-m.x)*u,i=(e.max.x-m.x)*u):(n=(e.max.x-m.x)*u,i=(e.min.x-m.x)*u),d>=0?(r=(e.min.y-m.y)*d,a=(e.max.y-m.y)*d):(r=(e.max.y-m.y)*d,a=(e.min.y-m.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(l=(e.min.z-m.z)*f,c=(e.max.z-m.z)*f):(l=(e.max.z-m.z)*f,c=(e.min.z-m.z)*f),n>c||l>i)||((l>n||n!==n)&&(n=l),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,l=this.direction,c=l.x,u=l.y,d=l.z,f=e.x-a.x,m=e.y-a.y,g=e.z-a.z,_=t.x-a.x,w=t.y-a.y,v=t.z-a.z,y=n.x-a.x,E=n.y-a.y,R=n.z-a.z,M=Math.abs(c),I=Math.abs(u),C=Math.abs(d),S,T,z,k,G,O,W,Q,ie,X,j,ce;if(M>=I&&M>=C?(z=c,O=f,ie=_,ce=y,c>=0?(S=u,T=d,k=m,G=g,W=w,Q=v,X=E,j=R):(S=d,T=u,k=g,G=m,W=v,Q=w,X=R,j=E)):I>=C?(z=u,O=m,ie=w,ce=E,u>=0?(S=d,T=c,k=g,G=f,W=v,Q=_,X=R,j=y):(S=c,T=d,k=f,G=g,W=_,Q=v,X=y,j=R)):(z=d,O=g,ie=v,ce=R,d>=0?(S=c,T=u,k=f,G=m,W=_,Q=w,X=y,j=E):(S=u,T=c,k=m,G=f,W=w,Q=_,X=E,j=y)),z===0)return null;let ae=S/z,fe=T/z,q=1/z,pe=k-ae*O,Te=G-fe*O,te=W-ae*ie,xe=Q-fe*ie,Re=X-ae*ce,We=j-fe*ce,Ie=Re*xe-We*te,Le=pe*We-Te*Re,et=te*Te-xe*pe;if(i){if(Ie<0||Le<0||et<0)return null}else if((Ie<0||Le<0||et<0)&&(Ie>0||Le>0||et>0))return null;let he=Ie+Le+et;if(he===0)return null;let Pe=q*(Ie*O+Le*ie+et*ce);return(he>0?Pe<0:Pe>0)?null:this.at(Pe/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ps,this.combine=nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jp=new vt,mr=new Vs,wc=new Un,Xp=new V,Sc=new V,Mc=new V,Ec=new V,Kp=new V,$p=new V,Yp=new V,Tc=new Ue,Ac=new Ue,Rc=new Ue,Eu=new Ut,Cc=new Ut,Jp=new V,Pc=new V,_t=class extends un{constructor(e=new Kt,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],l=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Cc.setScalar(0);for(let u=0,d=a.length;u<d;u++){let f=c[u];f!==0&&(Eu.fromBufferAttribute(a[u],t),l?Cc.addScaledVector(Eu,f):Cc.addScaledVector(Eu.sub(n),f))}n.add(Cc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(r),mr.copy(e.ray).recast(e.near),!(wc.containsPoint(mr.origin)===!1&&(mr.intersectSphere(wc,Xp)===null||mr.origin.distanceToSquared(Xp)>(e.far-e.near)**2))&&(jp.copy(r).invert(),mr.copy(e.ray).applyMatrix4(jp),!(n.boundingBox!==null&&mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mr)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,u=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,m=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,w=m.length;_<w;_++){let v=m[_],y=a[v.materialIndex],E=Math.max(v.start,g.start),R=Math.min(l.count,Math.min(v.start+v.count,g.start+g.count));for(let M=E,I=R;M<I;M+=3){let C=l.getX(M),S=l.getX(M+1),T=l.getX(M+2);i=Ic(this,y,e,n,u,d,f,C,S,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{let _=Math.max(0,g.start),w=Math.min(l.count,g.start+g.count);for(let v=_,y=w;v<y;v+=3){let E=l.getX(v),R=l.getX(v+1),M=l.getX(v+2);i=Ic(this,a,e,n,u,d,f,E,R,M),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,w=m.length;_<w;_++){let v=m[_],y=a[v.materialIndex],E=Math.max(v.start,g.start),R=Math.min(c.count,Math.min(v.start+v.count,g.start+g.count));for(let M=E,I=R;M<I;M+=3){let C=M,S=M+1,T=M+2;i=Ic(this,y,e,n,u,d,f,C,S,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{let _=Math.max(0,g.start),w=Math.min(c.count,g.start+g.count);for(let v=_,y=w;v<y;v+=3){let E=v,R=v+1,M=v+2;i=Ic(this,a,e,n,u,d,f,E,R,M),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}}};function Cx(s,e,t,n,i,r,a,l){let c;if(e.side===Mn?c=n.intersectTriangle(a,r,i,!0,l):c=n.intersectTriangle(i,r,a,e.side===ji,l),c===null)return null;Pc.copy(l),Pc.applyMatrix4(s.matrixWorld);let u=t.ray.origin.distanceTo(Pc);return u<t.near||u>t.far?null:{distance:u,point:Pc.clone(),object:s}}function Ic(s,e,t,n,i,r,a,l,c,u){s.getVertexAttribute("position",l,Sc),s.getVertexAttribute("position",c,Mc),s.getVertexAttribute("position",u,Ec);let d=Cx(s,e,t,n,Sc,Mc,Ec,Jp);if(d){let f=new V;ko.getBarycoord(Jp,Sc,Mc,Ec,f),i&&(s.getVertexAttribute("uv",l,Tc),s.getVertexAttribute("uv",c,Ac),s.getVertexAttribute("uv",u,Rc),d.uv=new Ue().addScaledVector(Tc,f.x).addScaledVector(Ac,f.y).addScaledVector(Rc,f.z)),r&&(s.getVertexAttribute("uv1",l,Tc),s.getVertexAttribute("uv1",c,Ac),s.getVertexAttribute("uv1",u,Rc),d.uv1=new Ue().addScaledVector(Tc,f.x).addScaledVector(Ac,f.y).addScaledVector(Rc,f.z)),a&&(s.getVertexAttribute("normal",l,Kp),s.getVertexAttribute("normal",c,$p),s.getVertexAttribute("normal",u,Yp),d.normal=new V().addScaledVector(Kp,f.x).addScaledVector($p,f.y).addScaledVector(Yp,f.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let m={a:l,b:c,c:u,normal:new V,materialIndex:0};ko.getNormal(Sc,Mc,Ec,m.normal),d.face=m,d.barycoord=f}return d}var wo=new Ut,Zp=new Ut,Qp=new Ut,em=new Ut,So=new Ut,Lc=new V,Tu=new Un,tm=new vt,Au=new Vs,Oo=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Du,this.bindMatrix=new vt,this.bindMatrixInverse=new vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lc),this.boundingBox.expandByPoint(Lc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lc),this.boundingSphere.expandByPoint(Lc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tu.copy(this.boundingSphere),Tu.applyMatrix4(i),e.ray.intersectsSphere(Tu)!==!1&&(tm.copy(i).invert(),Au.copy(e.ray).applyMatrix4(tm),!(this.boundingBox!==null&&Au.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Au)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(So.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,So),n.x=So.x,n.y=So.y,n.z=So.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ut,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zm?this.bindMatrixInverse.copy(this.bindMatrix).invert():lt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Zp.fromBufferAttribute(i.attributes.skinIndex,e),Qp.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(wo.copy(t),t.set(0,0,0,0)):(wo.set(t.x,t.y,t.z,1),t.set(0,0,0)),wo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Qp.getComponent(r);if(a!==0){let l=Zp.getComponent(r);em.copy(wo).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(em,a)}}return t.isVector4&&(t.w=wo.w),t.applyMatrix4(this.bindMatrixInverse)}},Pa=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ia=class extends _n{constructor(e=null,t=1,n=1,i,r,a,l,c,u=Jt,d=Jt,f,m){super(null,a,l,c,u,d,i,r,f,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nm=new vt,Px=new vt,Uo=class s{constructor(e=[],t=[]){this.uuid=Mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){lt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new vt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new vt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:Px;nm.multiplyMatrices(l,t[r]),nm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ia(t,e,e,li,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(lt("Skeleton: No bone found with UUID:",r),a=new Pa),this.bones.push(a),this.boneInverses.push(new vt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let l=n[i];e.boneInverses.push(l.toArray())}return e}},ms=class extends on{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fa=new vt,im=new vt,Fc=[],sm=new $n,Ix=new vt,Mo=new _t,Eo=new Un,Bo=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ix)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fa),sm.copy(e.boundingBox).applyMatrix4(fa),this.boundingBox.union(sm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fa),Eo.copy(e.boundingSphere).applyMatrix4(fa),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=i[a+l]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,fa),im.multiplyMatrices(n,fa),Mo.matrixWorld=im,Mo.raycast(e,Fc);for(let a=0,l=Fc.length;a<l;a++){let c=Fc[a];c.instanceId=r,c.object=this,t.push(c)}Fc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ia(new Float32Array(i*this.count),i,this.count,A0,Rn));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gr=new Un,Lx=new Ue(.5,.5),Dc=new V,Ws=class{constructor(e=new sn,t=new sn,n=new sn,i=new sn,r=new sn,a=new sn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let i=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],u=r[3],d=r[4],f=r[5],m=r[6],g=r[7],_=r[8],w=r[9],v=r[10],y=r[11],E=r[12],R=r[13],M=r[14],I=r[15];if(i[0].setComponents(u-a,g-d,y-_,I-E).normalize(),i[1].setComponents(u+a,g+d,y+_,I+E).normalize(),i[2].setComponents(u+l,g+f,y+w,I+R).normalize(),i[3].setComponents(u-l,g-f,y-w,I-R).normalize(),n)i[4].setComponents(c,m,v,M).normalize(),i[5].setComponents(u-c,g-m,y-v,I-M).normalize();else if(i[4].setComponents(u-c,g-m,y-v,I-M).normalize(),t===ri)i[5].setComponents(u+c,g+m,y+v,I+M).normalize();else if(t===ya)i[5].setComponents(c,m,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(e){gr.center.set(0,0,0);let t=Lx.distanceTo(e.center);return gr.radius=.7071067811865476+t,gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Dc.x=i.normal.x>0?e.max.x:e.min.x,Dc.y=i.normal.y>0?e.max.y:e.min.y,Dc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rm=new vt,n0=class s{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];rm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ws),n[i].setFromProjectionMatrix(rm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ws),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var La=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},i0=new V,s0=new V,am=new vt,To=new Vs,Nc=new Un,Ru=new V,om=new V,yr=class extends un{constructor(e=new Kt,t=new La){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)i0.fromBufferAttribute(t,i-1),s0.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=i0.distanceTo(s0);e.setAttribute("lineDistance",new At(n,1))}else lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(i),Nc.radius+=r,e.ray.intersectsSphere(Nc)===!1)return;am.copy(i).invert(),To.copy(e.ray).applyMatrix4(am);let l=r/i.getMaxScaleOnAxis(),c=l*l,u=this.isLineSegments?2:1,d=n.index,m=n.attributes.position;if(d!==null){let g=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let w=g,v=_-1;w<v;w+=u){let y=d.getX(w),E=d.getX(w+1),R=kc(this,e,To,c,y,E,w);R&&t.push(R)}if(this.isLineLoop){let w=d.getX(_-1),v=d.getX(g),y=kc(this,e,To,c,w,v,_-1);y&&t.push(y)}}else{let g=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let w=g,v=_-1;w<v;w+=u){let y=kc(this,e,To,c,w,w+1,w);y&&t.push(y)}if(this.isLineLoop){let w=kc(this,e,To,c,_-1,g,_-1);w&&t.push(w)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function kc(s,e,t,n,i,r,a){let l=s.geometry.attributes.position;if(i0.fromBufferAttribute(l,i),s0.fromBufferAttribute(l,r),t.distanceSqToSegment(i0,s0,Ru,om)>n)return;Ru.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(Ru);if(!(u<e.near||u>e.far))return{distance:u,point:om.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var lm=new V,cm=new V,zo=class extends yr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)lm.fromBufferAttribute(t,i),cm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+lm.distanceTo(cm);e.setAttribute("lineDistance",new At(n,1))}else lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Go=class extends yr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},qs=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hm=new vt,Bu=new Vs,Oc=new Un,Uc=new V,xr=class extends un{constructor(e=new Kt,t=new qs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(i),Oc.radius+=r,e.ray.intersectsSphere(Oc)===!1)return;hm.copy(i).invert(),Bu.copy(e.ray).applyMatrix4(hm);let l=r/i.getMaxScaleOnAxis(),c=l*l,u=n.index,f=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=m,w=g;_<w;_++){let v=u.getX(_);Uc.fromBufferAttribute(f,v),um(Uc,v,c,i,e,t,this)}}else{let m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=m,w=g;_<w;_++)Uc.fromBufferAttribute(f,_),um(Uc,_,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function um(s,e,t,n,i,r,a){let l=Bu.distanceSqToPoint(s);if(l<t){let c=new V;Bu.closestPointToPoint(s,c),c.applyMatrix4(n);let u=i.ray.origin.distanceTo(c);if(u<i.near||u>i.far)return;r.push({distance:u,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ho=class extends _n{constructor(e=[],t=As,n,i,r,a,l,c,u,d){super(e,t,n,i,r,a,l,c,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vi=class extends _n{constructor(e,t,n,i,r,a,l,c,u){super(e,t,n,i,r,a,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends _n{constructor(e,t,n=wi,i,r,a,l=Jt,c=Jt,u,d=Bi,f=1){if(d!==Bi&&d!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:f};super(m,i,r,a,l,c,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vo=class extends gs{constructor(e,t=wi,n=As,i,r,a=Jt,l=Jt,c,u=Bi){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,i,r,a,l,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wo=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oi=class s extends Kt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let l=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],u=[],d=[],f=[],m=0,g=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,i,a,2),_("x","z","y",1,-1,e,n,-t,i,a,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(f,2));function _(w,v,y,E,R,M,I,C,S,T,z){let k=M/S,G=I/T,O=M/2,W=I/2,Q=C/2,ie=S+1,X=T+1,j=0,ce=0,ae=new V;for(let fe=0;fe<X;fe++){let q=fe*G-W;for(let pe=0;pe<ie;pe++){let Te=pe*k-O;ae[w]=Te*E,ae[v]=q*R,ae[y]=Q,u.push(ae.x,ae.y,ae.z),ae[w]=0,ae[v]=0,ae[y]=C>0?1:-1,d.push(ae.x,ae.y,ae.z),f.push(pe/S),f.push(1-fe/T),j+=1}}for(let fe=0;fe<T;fe++)for(let q=0;q<S;q++){let pe=m+q+ie*fe,Te=m+q+ie*(fe+1),te=m+(q+1)+ie*(fe+1),xe=m+(q+1)+ie*fe;c.push(pe,Te,xe),c.push(Te,te,xe),ce+=6}l.addGroup(g,ce,z),g+=ce,m+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qo=class s extends Kt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],l=[],c=[],u=[],d=t/2,f=Math.PI/2*e,m=t,g=2*f+m,_=n*2+r,w=i+1,v=new V,y=new V;for(let E=0;E<=_;E++){let R=0,M=0,I=0,C=0;if(E<=n){let z=E/n,k=z*Math.PI/2;M=-d-e*Math.cos(k),I=e*Math.sin(k),C=-e*Math.cos(k),R=z*f}else if(E<=n+r){let z=(E-n)/r;M=-d+z*t,I=e,C=0,R=f+z*m}else{let z=(E-n-r)/n,k=z*Math.PI/2;M=d+e*Math.sin(k),I=e*Math.cos(k),C=e*Math.sin(k),R=f+m+z*f}let S=Math.max(0,Math.min(1,R/g)),T=0;E===0?T=-.5/i:E===_&&(T=.5/i);for(let z=0;z<=i;z++){let k=z/i,G=k*Math.PI*2,O=Math.sin(G),W=Math.cos(G);y.x=-I*W,y.y=M,y.z=I*O,l.push(y.x,y.y,y.z),v.set(-I*W,C,I*O),v.normalize(),c.push(v.x,v.y,v.z),u.push(k+T,S)}if(E>0){let z=(E-1)*w;for(let k=0;k<i;k++){let G=z+k,O=z+k+1,W=E*w+k,Q=E*w+k+1;a.push(G,O,W),a.push(O,Q,W)}}}this.setIndex(a),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},wr=class s extends Kt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],l=[],c=[],u=new V,d=new Ue;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let f=0,m=3;f<=t;f++,m+=3){let g=n+f/t*i;u.x=e*Math.cos(g),u.y=e*Math.sin(g),a.push(u.x,u.y,u.z),l.push(0,0,1),d.x=(a[m]/e+1)/2,d.y=(a[m+1]/e+1)/2,c.push(d.x,d.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Hi=class s extends Kt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let u=this;i=Math.floor(i),r=Math.floor(r);let d=[],f=[],m=[],g=[],_=0,w=[],v=n/2,y=0;E(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(d),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(m,3)),this.setAttribute("uv",new At(g,2));function E(){let M=new V,I=new V,C=0,S=(t-e)/n;for(let T=0;T<=r;T++){let z=[],k=T/r,G=k*(t-e)+e;for(let O=0;O<=i;O++){let W=O/i,Q=W*c+l,ie=Math.sin(Q),X=Math.cos(Q);I.x=G*ie,I.y=-k*n+v,I.z=G*X,f.push(I.x,I.y,I.z),M.set(ie,S,X).normalize(),m.push(M.x,M.y,M.z),g.push(W,1-k),z.push(_++)}w.push(z)}for(let T=0;T<i;T++)for(let z=0;z<r;z++){let k=w[z][T],G=w[z+1][T],O=w[z+1][T+1],W=w[z][T+1];(e>0||z!==0)&&(d.push(k,G,W),C+=3),(t>0||z!==r-1)&&(d.push(G,O,W),C+=3)}u.addGroup(y,C,0),y+=C}function R(M){let I=_,C=new Ue,S=new V,T=0,z=M===!0?e:t,k=M===!0?1:-1;for(let O=1;O<=i;O++)f.push(0,v*k,0),m.push(0,k,0),g.push(.5,.5),_++;let G=_;for(let O=0;O<=i;O++){let Q=O/i*c+l,ie=Math.cos(Q),X=Math.sin(Q);S.x=z*X,S.y=v*k,S.z=z*ie,f.push(S.x,S.y,S.z),m.push(0,k,0),C.x=ie*.5+.5,C.y=X*.5*k+.5,g.push(C.x,C.y),_++}for(let O=0;O<i;O++){let W=I+O,Q=G+O;M===!0?d.push(Q,Q+1,W):d.push(Q+1,Q,W),T+=3}u.addGroup(y,T,M===!0?1:2),y+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sr=class s extends Hi{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,i,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},r0=class s extends Kt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];l(i),u(n),d(),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(r.slice(),3)),this.setAttribute("uv",new At(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function l(E){let R=new V,M=new V,I=new V;for(let C=0;C<t.length;C+=3)g(t[C+0],R),g(t[C+1],M),g(t[C+2],I),c(R,M,I,E)}function c(E,R,M,I){let C=I+1,S=[];for(let T=0;T<=C;T++){S[T]=[];let z=E.clone().lerp(M,T/C),k=R.clone().lerp(M,T/C),G=C-T;for(let O=0;O<=G;O++)O===0&&T===C?S[T][O]=z:S[T][O]=z.clone().lerp(k,O/G)}for(let T=0;T<C;T++)for(let z=0;z<2*(C-T)-1;z++){let k=Math.floor(z/2);z%2===0?(m(S[T][k+1]),m(S[T+1][k]),m(S[T][k])):(m(S[T][k+1]),m(S[T+1][k+1]),m(S[T+1][k]))}}function u(E){let R=new V;for(let M=0;M<r.length;M+=3)R.x=r[M+0],R.y=r[M+1],R.z=r[M+2],R.normalize().multiplyScalar(E),r[M+0]=R.x,r[M+1]=R.y,r[M+2]=R.z}function d(){let E=new V;for(let R=0;R<r.length;R+=3){E.x=r[R+0],E.y=r[R+1],E.z=r[R+2];let M=v(E)/2/Math.PI+.5,I=y(E)/Math.PI+.5;a.push(M,1-I)}_(),f()}function f(){for(let E=0;E<a.length;E+=6){let R=a[E+0],M=a[E+2],I=a[E+4],C=Math.max(R,M,I),S=Math.min(R,M,I);C>.9&&S<.1&&(R<.2&&(a[E+0]+=1),M<.2&&(a[E+2]+=1),I<.2&&(a[E+4]+=1))}}function m(E){r.push(E.x,E.y,E.z)}function g(E,R){let M=E*3;R.x=e[M+0],R.y=e[M+1],R.z=e[M+2]}function _(){let E=new V,R=new V,M=new V,I=new V,C=new Ue,S=new Ue,T=new Ue;for(let z=0,k=0;z<r.length;z+=9,k+=6){E.set(r[z+0],r[z+1],r[z+2]),R.set(r[z+3],r[z+4],r[z+5]),M.set(r[z+6],r[z+7],r[z+8]),C.set(a[k+0],a[k+1]),S.set(a[k+2],a[k+3]),T.set(a[k+4],a[k+5]),I.copy(E).add(R).add(M).divideScalar(3);let G=v(I);w(C,k+0,E,G),w(S,k+2,R,G),w(T,k+4,M,G)}}function w(E,R,M,I){I<0&&E.x===1&&(a[R]=E.x-1),M.x===0&&M.z===0&&(a[R]=I/2/Math.PI+.5)}function v(E){return Math.atan2(E.z,-E.x)}function y(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,c=r-1,u;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),u=n[i]-a,u<0)l=i+1;else if(u>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let d=n[i],m=n[i+1]-d,g=(a-d)/m;return(i+g)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),l=this.getPoint(r),c=t||(a.isVector2?new Ue:new V);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,i=[],r=[],a=[],l=new V,c=new vt;for(let g=0;g<=e;g++){let _=g/e;i[g]=this.getTangentAt(_,new V)}r[0]=new V,a[0]=new V;let u=Number.MAX_VALUE,d=Math.abs(i[0].x),f=Math.abs(i[0].y),m=Math.abs(i[0].z);d<=u&&(u=d,n.set(1,0,0)),f<=u&&(u=f,n.set(0,1,0)),m<=u&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],l),a[0].crossVectors(i[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),l.crossVectors(i[g-1],i[g]),l.length()>Number.EPSILON){l.normalize();let _=Math.acos(Tt(i[g-1].dot(i[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(l,_))}a[g].crossVectors(i[g],r[g])}if(t===!0){let g=Math.acos(Tt(r[0].dot(r[e]),-1,1));g/=e,i[0].dot(l.crossVectors(r[0],r[e]))>0&&(g=-g);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(i[_],g*_)),a[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fa=class extends Yn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new Ue){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let l=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=c-this.aX,g=u-this.aY;c=m*d-g*f+this.aX,u=m*f+g*d+this.aY}return n.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},a0=class extends Fa{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ed(){let s=0,e=0,t=0,n=0;function i(r,a,l,c){s=r,e=l,t=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,u){i(a,l,u*(l-r),u*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,u,d,f){let m=(a-r)/u-(l-r)/(u+d)+(l-a)/d,g=(l-a)/d-(c-a)/(d+f)+(c-l)/f;m*=d,g*=d,i(a,l,m,g)},calc:function(r){let a=r*r,l=a*r;return s+e*r+t*a+n*l}}}var dm=new V,fm=new V,Cu=new Ed,Pu=new Ed,Iu=new Ed,o0=class extends Yn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new V){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let u,d;this.closed||l>0?u=i[(l-1)%r]:(fm.subVectors(i[0],i[1]).add(i[0]),u=fm);let f=i[l%r],m=i[(l+1)%r];if(this.closed||l+2<r?d=i[(l+2)%r]:(dm.subVectors(i[r-1],i[r-2]).add(i[r-1]),d=dm),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,_=Math.pow(u.distanceToSquared(f),g),w=Math.pow(f.distanceToSquared(m),g),v=Math.pow(m.distanceToSquared(d),g);w<1e-4&&(w=1),_<1e-4&&(_=w),v<1e-4&&(v=w),Cu.initNonuniformCatmullRom(u.x,f.x,m.x,d.x,_,w,v),Pu.initNonuniformCatmullRom(u.y,f.y,m.y,d.y,_,w,v),Iu.initNonuniformCatmullRom(u.z,f.z,m.z,d.z,_,w,v)}else this.curveType==="catmullrom"&&(Cu.initCatmullRom(u.x,f.x,m.x,d.x,this.tension),Pu.initCatmullRom(u.y,f.y,m.y,d.y,this.tension),Iu.initCatmullRom(u.z,f.z,m.z,d.z,this.tension));return n.set(Cu.calc(c),Pu.calc(c),Iu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new V().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pm(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,l=s*s,c=s*l;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*l+r*s+t}function Fx(s,e){let t=1-s;return t*t*e}function Dx(s,e){return 2*(1-s)*s*e}function Nx(s,e){return s*s*e}function Io(s,e,t,n){return Fx(s,e)+Dx(s,t)+Nx(s,n)}function kx(s,e){let t=1-s;return t*t*t*e}function Ox(s,e){let t=1-s;return 3*t*t*s*e}function Ux(s,e){return 3*(1-s)*s*s*e}function Bx(s,e){return s*s*s*e}function Lo(s,e,t,n,i){return kx(s,e)+Ox(s,t)+Ux(s,n)+Bx(s,i)}var jo=class extends Yn{constructor(e=new Ue,t=new Ue,n=new Ue,i=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ue){let n=t,i=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Lo(e,i.x,r.x,a.x,l.x),Lo(e,i.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},l0=class extends Yn{constructor(e=new V,t=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new V){let n=t,i=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Lo(e,i.x,r.x,a.x,l.x),Lo(e,i.y,r.y,a.y,l.y),Lo(e,i.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xo=class extends Yn{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},c0=class extends Yn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Yn{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Io(e,i.x,r.x,a.x),Io(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},h0=class extends Yn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Io(e,i.x,r.x,a.x),Io(e,i.y,r.y,a.y),Io(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),l=r-a,c=i[a===0?a:a-1],u=i[a],d=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(pm(l,c.x,u.x,d.x,f.x),pm(l,c.y,u.y,d.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ue().fromArray(i))}return this}},zu=Object.freeze({__proto__:null,ArcCurve:a0,CatmullRomCurve3:o0,CubicBezierCurve:jo,CubicBezierCurve3:l0,EllipseCurve:Fa,LineCurve:Xo,LineCurve3:c0,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:h0,SplineCurve:$o}),u0=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,l=this.curves[r],c=l.getLength(),u=c===0?0:1-a/c;return l.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(l);for(let u=0;u<c.length;u++){let d=c[u];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new zu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},_s=class extends u0{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xo(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ko(this.currentPoint.clone(),new Ue(e,t),new Ue(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let l=new jo(this.currentPoint.clone(),new Ue(e,t),new Ue(n,i),new Ue(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $o(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,l,c){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+u,t+d,n,i,r,a,l,c),this}absellipse(e,t,n,i,r,a,l,c){let u=new Fa(e,t,n,i,r,a,l,c);if(this.curves.length>0){let f=u.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yi=class extends _s{constructor(e){super(e),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new _s().fromJSON(i))}return this}};function zx(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=fg(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,c,u;if(n&&(r=qx(s,e,r,t)),s.length>80*t){l=s[0],c=s[1];let d=l,f=c;for(let m=t;m<i;m+=t){let g=s[m],_=s[m+1];g<l&&(l=g),_<c&&(c=_),g>d&&(d=g),_>f&&(f=_)}u=Math.max(d-l,f-c),u=u!==0?32767/u:0}return Yo(r,a,t,l,c,u,0),a}function fg(s,e,t,n,i){let r;if(i===n2(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=mm(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=mm(a/n|0,s[a],s[a+1],r);return r&&Da(r,r.next)&&(Zo(r),r=r.next),r}function Mr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Da(t,t.next)||an(t.prev,t,t.next)===0)){if(Zo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yo(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Yx(s,n,i,r);let l=s;for(;s.prev!==s.next;){let c=s.prev,u=s.next;if(r?Hx(s,n,i,r):Gx(s)){e.push(c.i,s.i,u.i),Zo(s),s=u.next,l=u.next;continue}if(s=u,s===l){a?a===1?(s=Vx(Mr(s),e),Yo(s,e,t,n,i,r,2)):a===2&&Wx(s,e,t,n,i,r):Yo(Mr(s),e,t,n,i,r,1);break}}}function Gx(s){let e=s.prev,t=s,n=s.next;if(an(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,l=e.y,c=t.y,u=n.y,d=Math.min(i,r,a),f=Math.min(l,c,u),m=Math.max(i,r,a),g=Math.max(l,c,u),_=n.next;for(;_!==e;){if(_.x>=d&&_.x<=m&&_.y>=f&&_.y<=g&&Ao(i,l,r,c,a,u,_.x,_.y)&&an(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Hx(s,e,t,n){let i=s.prev,r=s,a=s.next;if(an(i,r,a)>=0)return!1;let l=i.x,c=r.x,u=a.x,d=i.y,f=r.y,m=a.y,g=Math.min(l,c,u),_=Math.min(d,f,m),w=Math.max(l,c,u),v=Math.max(d,f,m),y=Gu(g,_,e,t,n),E=Gu(w,v,e,t,n),R=s.prevZ,M=s.nextZ;for(;R&&R.z>=y&&M&&M.z<=E;){if(R.x>=g&&R.x<=w&&R.y>=_&&R.y<=v&&R!==i&&R!==a&&Ao(l,d,c,f,u,m,R.x,R.y)&&an(R.prev,R,R.next)>=0||(R=R.prevZ,M.x>=g&&M.x<=w&&M.y>=_&&M.y<=v&&M!==i&&M!==a&&Ao(l,d,c,f,u,m,M.x,M.y)&&an(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;R&&R.z>=y;){if(R.x>=g&&R.x<=w&&R.y>=_&&R.y<=v&&R!==i&&R!==a&&Ao(l,d,c,f,u,m,R.x,R.y)&&an(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;M&&M.z<=E;){if(M.x>=g&&M.x<=w&&M.y>=_&&M.y<=v&&M!==i&&M!==a&&Ao(l,d,c,f,u,m,M.x,M.y)&&an(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Vx(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Da(n,i)&&mg(n,t,t.next,i)&&Jo(n,i)&&Jo(i,n)&&(e.push(n.i,t.i,i.i),Zo(t),Zo(t.next),t=s=i),t=t.next}while(t!==s);return Mr(t)}function Wx(s,e,t,n,i,r){let a=s;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Qx(a,l)){let c=gg(a,l);a=Mr(a,a.next),c=Mr(c,c.next),Yo(a,e,t,n,i,r,0),Yo(c,e,t,n,i,r,0);return}l=l.next}a=a.next}while(a!==s)}function qx(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,c=r<a-1?e[r+1]*n:s.length,u=fg(s,l,c,n,!1);u===u.next&&(u.steiner=!0),i.push(Zx(u))}i.sort(jx);for(let r=0;r<i.length;r++)t=Xx(i[r],t);return t}function jx(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Xx(s,e){let t=Kx(s,e);if(!t)return e;let n=gg(t,s);return Mr(n,n.next),Mr(t,t.next)}function Kx(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Da(s,t))return t;do{if(Da(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,c=a.x,u=a.y,d=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&pg(i<u?n:r,i,c,u,i<u?r:n,i,t.x,t.y)){let f=Math.abs(i-t.y)/(n-t.x);Jo(t,s)&&(f<d||f===d&&(t.x>a.x||t.x===a.x&&$x(a,t)))&&(a=t,d=f)}t=t.next}while(t!==l);return a}function $x(s,e){return an(s.prev,s,e.prev)<0&&an(e.next,s,s.next)<0}function Yx(s,e,t,n){let i=s;do i.z===0&&(i.z=Gu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Jx(i)}function Jx(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let u=0;u<t&&(l++,a=a.nextZ,!!a);u++);let c=t;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,l--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Gu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Zx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function pg(s,e,t,n,i,r,a,l){return(i-a)*(e-l)>=(s-a)*(r-l)&&(s-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(i-a)*(n-l)}function Ao(s,e,t,n,i,r,a,l){return!(s===a&&e===l)&&pg(s,e,t,n,i,r,a,l)}function Qx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!e2(s,e)&&(Jo(s,e)&&Jo(e,s)&&t2(s,e)&&(an(s.prev,s,e.prev)||an(s,e.prev,e))||Da(s,e)&&an(s.prev,s,s.next)>0&&an(e.prev,e,e.next)>0)}function an(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Da(s,e){return s.x===e.x&&s.y===e.y}function mg(s,e,t,n){let i=zc(an(s,e,t)),r=zc(an(s,e,n)),a=zc(an(t,n,s)),l=zc(an(t,n,e));return!!(i!==r&&a!==l||i===0&&Bc(s,t,e)||r===0&&Bc(s,n,e)||a===0&&Bc(t,s,n)||l===0&&Bc(t,e,n))}function Bc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function zc(s){return s>0?1:s<0?-1:0}function e2(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&mg(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Jo(s,e){return an(s.prev,s,s.next)<0?an(s,e,s.next)>=0&&an(s,s.prev,e)>=0:an(s,e,s.prev)<0||an(s,s.next,e)<0}function t2(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function gg(s,e){let t=Hu(s.i,s.x,s.y),n=Hu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mm(s,e,t,n){let i=Hu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Zo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Hu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n2(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Vu=class{static triangulate(e,t,n=2){return zx(e,t,n)}},Oi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];gm(e),_m(n,e);let a=e.length;t.forEach(gm);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,_m(n,t[c]);let l=Vu.triangulate(n,i);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function gm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function _m(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var bs=class s extends Kt{constructor(e=new yi([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let l=0,c=e.length;l<c;l++){let u=e[l];a(u)}this.setAttribute("position",new At(i,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals();function a(l){let c=[],u=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:g-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:i2,R,M=!1,I,C,S,T;if(y){R=y.getSpacedPoints(d),M=!0,m=!1;let de=y.isCatmullRomCurve3?y.closed:!1;I=y.computeFrenetFrames(d,de),C=new V,S=new V,T=new V}m||(v=0,g=0,_=0,w=0);let z=l.extractPoints(u),k=z.shape,G=z.holes;!Oi.isClockWise(k)&&(k=k.reverse());for(let de=0,ne=G.length;de<ne;de++){let ge=G[de];Oi.isClockWise(ge)&&(G[de]=ge.reverse())}function W(de){let ge=10000000000000001e-36,Ae=de[0];for(let Fe=1;Fe<=de.length;Fe++){let $e=Fe%de.length,Qe=de[$e],yt=Qe.x-Ae.x,bt=Qe.y-Ae.y,Mt=yt*yt+bt*bt,K=Math.max(Math.abs(Qe.x),Math.abs(Qe.y),Math.abs(Ae.x),Math.abs(Ae.y)),zt=ge*K*K;if(Mt<=zt){de.splice($e,1),Fe--;continue}Ae=Qe}}W(k),G.forEach(W);let Q=G.length,ie=k;for(let de=0;de<Q;de++){let ne=G[de];k=k.concat(ne)}function X(de,ne,ge){return ne||gt("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(ne,ge)}let j=k.length;function ce(de,ne,ge){let Ae,Fe,$e,Qe=de.x-ne.x,yt=de.y-ne.y,bt=ge.x-de.x,Mt=ge.y-de.y,K=Qe*Qe+yt*yt,zt=Qe*Mt-yt*bt;if(Math.abs(zt)>Number.EPSILON){let Ee=Math.sqrt(K),Ke=Math.sqrt(bt*bt+Mt*Mt),Se=ne.x-yt/Ee,at=ne.y+Qe/Ee,Ye=ge.x-Mt/Ke,tt=ge.y+bt/Ke,U=((Ye-Se)*Mt-(tt-at)*bt)/(Qe*Mt-yt*bt);Ae=Se+Qe*U-de.x,Fe=at+yt*U-de.y;let F=Ae*Ae+Fe*Fe;if(F<=2)return new Ue(Ae,Fe);$e=Math.sqrt(F/2)}else{let Ee=!1;Qe>Number.EPSILON?bt>Number.EPSILON&&(Ee=!0):Qe<-Number.EPSILON?bt<-Number.EPSILON&&(Ee=!0):Math.sign(yt)===Math.sign(Mt)&&(Ee=!0),Ee?(Ae=-yt,Fe=Qe,$e=Math.sqrt(K)):(Ae=Qe,Fe=yt,$e=Math.sqrt(K/2))}return new Ue(Ae/$e,Fe/$e)}let ae=[];for(let de=0,ne=ie.length,ge=ne-1,Ae=de+1;de<ne;de++,ge++,Ae++)ge===ne&&(ge=0),Ae===ne&&(Ae=0),ae[de]=ce(ie[de],ie[ge],ie[Ae]);let fe=[],q,pe=ae.concat();for(let de=0,ne=Q;de<ne;de++){let ge=G[de];q=[];for(let Ae=0,Fe=ge.length,$e=Fe-1,Qe=Ae+1;Ae<Fe;Ae++,$e++,Qe++)$e===Fe&&($e=0),Qe===Fe&&(Qe=0),q[Ae]=ce(ge[Ae],ge[$e],ge[Qe]);fe.push(q),pe=pe.concat(q)}let Te;if(v===0)Te=Oi.triangulateShape(ie,G);else{let de=[],ne=[];for(let ge=0;ge<v;ge++){let Ae=ge/v,Fe=g*Math.cos(Ae*Math.PI/2),$e=_*Math.sin(Ae*Math.PI/2)+w;for(let Qe=0,yt=ie.length;Qe<yt;Qe++){let bt=X(ie[Qe],ae[Qe],$e);Le(bt.x,bt.y,-Fe),Ae===0&&de.push(bt)}for(let Qe=0,yt=Q;Qe<yt;Qe++){let bt=G[Qe];q=fe[Qe];let Mt=[];for(let K=0,zt=bt.length;K<zt;K++){let Ee=X(bt[K],q[K],$e);Le(Ee.x,Ee.y,-Fe),Ae===0&&Mt.push(Ee)}Ae===0&&ne.push(Mt)}}Te=Oi.triangulateShape(de,ne)}let te=Te.length,xe=_+w;for(let de=0;de<j;de++){let ne=m?X(k[de],pe[de],xe):k[de];M?(S.copy(I.normals[0]).multiplyScalar(ne.x),C.copy(I.binormals[0]).multiplyScalar(ne.y),T.copy(R[0]).add(S).add(C),Le(T.x,T.y,T.z)):Le(ne.x,ne.y,0)}for(let de=1;de<=d;de++)for(let ne=0;ne<j;ne++){let ge=m?X(k[ne],pe[ne],xe):k[ne];M?(S.copy(I.normals[de]).multiplyScalar(ge.x),C.copy(I.binormals[de]).multiplyScalar(ge.y),T.copy(R[de]).add(S).add(C),Le(T.x,T.y,T.z)):Le(ge.x,ge.y,f/d*de)}for(let de=v-1;de>=0;de--){let ne=de/v,ge=g*Math.cos(ne*Math.PI/2),Ae=_*Math.sin(ne*Math.PI/2)+w;for(let Fe=0,$e=ie.length;Fe<$e;Fe++){let Qe=X(ie[Fe],ae[Fe],Ae);Le(Qe.x,Qe.y,f+ge)}for(let Fe=0,$e=G.length;Fe<$e;Fe++){let Qe=G[Fe];q=fe[Fe];for(let yt=0,bt=Qe.length;yt<bt;yt++){let Mt=X(Qe[yt],q[yt],Ae);M?Le(Mt.x,Mt.y+R[d-1].y,R[d-1].x+ge):Le(Mt.x,Mt.y,f+ge)}}}Re(),We();function Re(){let de=i.length/3;if(m){let ne=0,ge=j*ne;for(let Ae=0;Ae<te;Ae++){let Fe=Te[Ae];et(Fe[2]+ge,Fe[1]+ge,Fe[0]+ge)}ne=d+v*2,ge=j*ne;for(let Ae=0;Ae<te;Ae++){let Fe=Te[Ae];et(Fe[0]+ge,Fe[1]+ge,Fe[2]+ge)}}else{for(let ne=0;ne<te;ne++){let ge=Te[ne];et(ge[2],ge[1],ge[0])}for(let ne=0;ne<te;ne++){let ge=Te[ne];et(ge[0]+j*d,ge[1]+j*d,ge[2]+j*d)}}n.addGroup(de,i.length/3-de,0)}function We(){let de=i.length/3,ne=0;Ie(ie,ne),ne+=ie.length;for(let ge=0,Ae=G.length;ge<Ae;ge++){let Fe=G[ge];Ie(Fe,ne),ne+=Fe.length}n.addGroup(de,i.length/3-de,1)}function Ie(de,ne){let ge=de.length;for(;--ge>=0;){let Ae=ge,Fe=ge-1;Fe<0&&(Fe=de.length-1);for(let $e=0,Qe=d+v*2;$e<Qe;$e++){let yt=j*$e,bt=j*($e+1),Mt=ne+Ae+yt,K=ne+Fe+yt,zt=ne+Fe+bt,Ee=ne+Ae+bt;he(Mt,K,zt,Ee)}}}function Le(de,ne,ge){c.push(de),c.push(ne),c.push(ge)}function et(de,ne,ge){Pe(de),Pe(ne),Pe(ge);let Ae=i.length/3,Fe=E.generateTopUV(n,i,Ae-3,Ae-2,Ae-1);dt(Fe[0]),dt(Fe[1]),dt(Fe[2])}function he(de,ne,ge,Ae){Pe(de),Pe(ne),Pe(Ae),Pe(ne),Pe(ge),Pe(Ae);let Fe=i.length/3,$e=E.generateSideWallUV(n,i,Fe-6,Fe-3,Fe-2,Fe-1);dt($e[0]),dt($e[1]),dt($e[3]),dt($e[1]),dt($e[2]),dt($e[3])}function Pe(de){i.push(c[de*3+0]),i.push(c[de*3+1]),i.push(c[de*3+2])}function dt(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return s2(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new zu[i.type]().fromJSON(i)),new s(n,e.options)}},i2={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],l=e[n*3],c=e[n*3+1],u=e[i*3],d=e[i*3+1];return[new Ue(r,a),new Ue(l,c),new Ue(u,d)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],l=e[t*3+1],c=e[t*3+2],u=e[n*3],d=e[n*3+1],f=e[n*3+2],m=e[i*3],g=e[i*3+1],_=e[i*3+2],w=e[r*3],v=e[r*3+1],y=e[r*3+2];return Math.abs(l-d)<Math.abs(a-u)?[new Ue(a,1-c),new Ue(u,1-f),new Ue(m,1-_),new Ue(w,1-y)]:[new Ue(l,1-c),new Ue(d,1-f),new Ue(g,1-_),new Ue(v,1-y)]}};function s2(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Er=class s extends r0{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Qo=class s extends Kt{constructor(e=[new Ue(0,-.5),new Ue(.5,0),new Ue(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Tt(i,0,Math.PI*2);let r=[],a=[],l=[],c=[],u=[],d=1/t,f=new V,m=new Ue,g=new V,_=new V,w=new V,v=0,y=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:v=e[E+1].x-e[E].x,y=e[E+1].y-e[E].y,g.x=y*1,g.y=-v,g.z=y*0,w.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case e.length-1:w.normalize(),c.push(w.x,w.y,w.z);break;default:v=e[E+1].x-e[E].x,y=e[E+1].y-e[E].y,g.x=y*1,g.y=-v,g.z=y*0,_.copy(g),g.x+=w.x,g.y+=w.y,g.z+=w.z,g.normalize(),c.push(g.x,g.y,g.z),w.copy(_)}for(let E=0;E<=t;E++){let R=n+E*d*i,M=Math.sin(R),I=Math.cos(R);for(let C=0;C<=e.length-1;C++){f.x=e[C].x*M,f.y=e[C].y,f.z=e[C].x*I,a.push(f.x,f.y,f.z),m.x=E/t,m.y=C/(e.length-1),l.push(m.x,m.y);let S=c[3*C+0]*M,T=c[3*C+1],z=c[3*C+0]*I;u.push(S,T,z)}}for(let E=0;E<t;E++)for(let R=0;R<e.length-1;R++){let M=R+E*e.length,I=M,C=M+e.length,S=M+e.length+1,T=M+1;r.push(I,C,T),r.push(S,T,C)}this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("uv",new At(l,2)),this.setAttribute("normal",new At(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Bn=class s extends Kt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(i),u=l+1,d=c+1,f=e/l,m=t/c,g=[],_=[],w=[],v=[];for(let y=0;y<d;y++){let E=y*m-a;for(let R=0;R<u;R++){let M=R*f-r;_.push(M,-E,0),w.push(0,0,1),v.push(R/l),v.push(1-y/c)}}for(let y=0;y<c;y++)for(let E=0;E<l;E++){let R=E+u*y,M=E+u*(y+1),I=E+1+u*(y+1),C=E+1+u*y;g.push(R,M,C),g.push(M,I,C)}this.setIndex(g),this.setAttribute("position",new At(_,3)),this.setAttribute("normal",new At(w,3)),this.setAttribute("uv",new At(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Na=class s extends Kt{constructor(e=new yi([new Ue(0,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],l=0,c=0;if(Array.isArray(e)===!1)u(e);else for(let d=0;d<e.length;d++)u(e[d]),this.addGroup(l,c,d),l+=c,c=0;this.setIndex(n),this.setAttribute("position",new At(i,3)),this.setAttribute("normal",new At(r,3)),this.setAttribute("uv",new At(a,2));function u(d){let f=i.length/3,m=d.extractPoints(t),g=m.shape,_=m.holes;Oi.isClockWise(g)===!1&&(g=g.reverse());for(let v=0,y=_.length;v<y;v++){let E=_[v];Oi.isClockWise(E)===!0&&(_[v]=E.reverse())}let w=Oi.triangulateShape(g,_);for(let v=0,y=_.length;v<y;v++){let E=_[v];g=g.concat(E)}for(let v=0,y=g.length;v<y;v++){let E=g[v];i.push(E.x,E.y,0),r.push(0,0,1),a.push(E.x,E.y)}for(let v=0,y=w.length;v<y;v++){let E=w[v],R=E[0]+f,M=E[1]+f,I=E[2]+f;n.push(R,M,I),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return r2(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function r2(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Vi=class s extends Kt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),u=0,d=[],f=new V,m=new V,g=[],_=[],w=[],v=[];for(let y=0;y<=n;y++){let E=[],R=y/n,M=a+R*l,I=e*Math.cos(M),C=Math.sqrt(e*e-I*I),S=0;y===0&&a===0?S=.5/t:y===n&&c===Math.PI&&(S=-.5/t);for(let T=0;T<=t;T++){let z=T/t,k=i+z*r;f.x=-C*Math.cos(k),f.y=I,f.z=C*Math.sin(k),_.push(f.x,f.y,f.z),m.copy(f).normalize(),w.push(m.x,m.y,m.z),v.push(z+S,1-R),E.push(u++)}d.push(E)}for(let y=0;y<n;y++)for(let E=0;E<t;E++){let R=d[y][E+1],M=d[y][E],I=d[y+1][E],C=d[y+1][E+1];(y!==0||a>0)&&g.push(R,M,C),(y!==n-1||c<Math.PI)&&g.push(M,I,C)}this.setIndex(g),this.setAttribute("position",new At(_,3)),this.setAttribute("normal",new At(w,3)),this.setAttribute("uv",new At(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Tr=class s extends Kt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),i=Math.floor(i);let c=[],u=[],d=[],f=[],m=new V,g=new V,_=new V;for(let w=0;w<=n;w++){let v=a+w/n*l;for(let y=0;y<=i;y++){let E=y/i*r;g.x=(e+t*Math.cos(v))*Math.cos(E),g.y=(e+t*Math.cos(v))*Math.sin(E),g.z=t*Math.sin(v),u.push(g.x,g.y,g.z),m.x=e*Math.cos(E),m.y=e*Math.sin(E),_.subVectors(g,m).normalize(),d.push(_.x,_.y,_.z),f.push(y/i),f.push(w/n)}}for(let w=1;w<=n;w++)for(let v=1;v<=i;v++){let y=(i+1)*w+v-1,E=(i+1)*(w-1)+v-1,R=(i+1)*(w-1)+v,M=(i+1)*w+v;c.push(y,E,M),c.push(E,R,M)}this.setIndex(c),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ar=class extends Nn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ct(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Fr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(bm(i))i.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(bm(i[0])){let r=[];for(let a=0,l=i.length;a<l;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Cn(s){let e={};for(let t=0;t<s.length;t++){let n=Fr(s[t]);for(let i in n)e[i]=n[i]}return e}function bm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function a2(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Td(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var _g={clone:Fr,merge:Cn},o2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o2,this.fragmentShader=l2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=a2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(i.value);break;case"m3":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},d0=class extends Jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zt=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ps,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ht=class extends Zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var f0=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},p0=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ro(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function c2(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function vm(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let l=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[l+c]}return i}function h2(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Wi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},m0=class extends Wi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ku,endingEnd:ku}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,l=i[r],c=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case Ou:r=e,l=2*t-n;break;case Uu:r=i.length-2,l=t+i[r]-i[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ou:a=e,c=2*n-t;break;case Uu:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let u=(n-t)*.5,d=this.valueSize;this._weightPrev=u/(t-l),this._weightNext=u/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,u=c-l,d=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,g=this._weightNext,_=(n-t)/(i-t),w=_*_,v=w*_,y=-m*v+2*m*w-m*_,E=(1+m)*v+(-1.5-2*m)*w+(-.5+m)*_+1,R=(-1-g)*v+(1.5+g)*w+.5*_,M=g*v-g*w;for(let I=0;I!==l;++I)r[I]=y*a[d+I]+E*a[u+I]+R*a[c+I]+M*a[f+I];return r}},g0=class extends Wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,u=c-l,d=(n-t)/(i-t),f=1-d;for(let m=0;m!==l;++m)r[m]=a[u+m]*f+a[c+m]*d;return r}},_0=class extends Wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},b0=class extends Wi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,u=c-l,d=this.inTangents,f=this.outTangents;if(!d||!f){let _=(n-t)/(i-t),w=1-_;for(let v=0;v!==l;++v)r[v]=a[u+v]*w+a[c+v]*_;return r}let m=l*2,g=e-1;for(let _=0;_!==l;++_){let w=a[u+_],v=a[c+_],y=g*m+_*2,E=f[y],R=f[y+1],M=e*m+_*2,I=d[M],C=d[M+1],S=d2(n,t,E,I,i);r[_]=bg(S,w,R,C,v)}return r}};function bg(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function u2(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function d2(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let l=bg(r,e,t,n,i)-s;if(Math.abs(l)<1e-10)break;let c=u2(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var zn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Ro(e.settings)&&(n.settings={inTangents:Gs(e.settings.inTangents,Array),outTangents:Gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new g0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new m0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new b0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case br:t=this.InterpolantFactoryMethodLinear;break;case Wc:t=this.InterpolantFactoryMethodSmooth;break;case Nu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return lt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return br;case this.InterpolantFactoryMethodSmooth:return Wc;case this.InterpolantFactoryMethodBezier:return Nu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Ro(this.settings)&&(ym(this.settings.inTangents,e),ym(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Ro(this.settings)&&(xm(this.settings.inTangents,e),xm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(gt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){gt("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){gt("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(i!==void 0&&Yy(i))for(let l=0,c=i.length;l!==c;++l){let u=i[l];if(isNaN(u)){gt("KeyframeTrack: Value is not a valid number.",this,l,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wc,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,u=e[l],d=e[l+1];if(u!==d&&(l!==1||u!==e[0]))if(i)c=!0;else{let f=l*n,m=f-n,g=f+n;for(let _=0;_!==n;++_){let w=t[f+_];if(w!==t[m+_]||w!==t[g+_]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let f=l*n,m=a*n;for(let g=0;g!==n;++g)t[m+g]=t[f+g]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,u=0;u!==n;++u)t[c+u]=t[l+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ro(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ym(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function xm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=br;var vs=class extends zn{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=_r;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};el.prototype.ValueTypeName="color";var ys=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};ys.prototype.ValueTypeName="number";var v0=class extends Wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(i-t),u=e*l;for(let d=u+l;u!==d;u+=4)Xn.slerpFlat(r,0,a,u-l,a,u,c);return r}},xs=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new v0(this.times,this.values,this.getValueSize(),e)}};xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends zn{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=_r;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};js.prototype.ValueTypeName="vector";var tl=class{constructor(e="",t=-1,n=[],i=Qm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(p2(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(zn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let l=0;l<r;l++){let c=[],u=[];c.push((l+r-1)%r,l,(l+1)%r),u.push(0,1,0);let d=c2(c);c=vm(c,1,d),u=vm(u,1,d),!i&&c[0]===0&&(c.push(r),u.push(u[0])),a.push(new ys(".morphTargetInfluences["+t[l].name+"]",c,u).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,c=e.length;l<c;l++){let u=e[l],d=u.name.match(r);if(d&&d.length>1){let f=d[1],m=i[f];m||(i[f]=m=[]),m.push(u)}}let a=[];for(let l in i)a.push(this.CreateFromMorphTargetSequence(l,i[l],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function f2(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ys;case"vector":case"vector2":case"vector3":case"vector4":return js;case"color":return el;case"quaternion":return xs;case"bool":case"boolean":return vs;case"string":return ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function p2(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=f2(s.type);if(s.times===void 0){let n=[],i=[];h2(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Ro(s.settings)&&(t.settings={inTangents:Gs(s.settings.inTangents,Float32Array),outTangents:Gs(s.settings.outTangents,Float32Array)}),t}var Ui={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(wm(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!wm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function wm(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var y0=class{constructor(e,t,n){let i=this,r=!1,a=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&i.onStart!==void 0&&i.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,i.onProgress!==void 0&&i.onProgress(d,a,l),a===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return u.push(d,f),this},this.removeHandler=function(d){let f=u.indexOf(d);return f!==-1&&u.splice(f,2),this},this.getHandler=function(d){for(let f=0,m=u.length;f<m;f+=2){let g=u[f],_=u[f+1];if(g.global&&(g.lastIndex=0),g.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vg=new y0,qi=class{constructor(e){this.manager=e!==void 0?e:vg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds={},Wu=class extends Error{constructor(e,t){super(e),this.response=t}},ka=class extends qi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ui.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ds[e]!==void 0){ds[e].push({onLoad:t,onProgress:n,onError:i});return}ds[e]=[],ds[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,c=this.responseType;fetch(a).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&lt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let d=ds[e],f=u.body.getReader(),m=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),g=m?parseInt(m):0,_=g!==0,w=0,v=new ReadableStream({start(y){E();function E(){f.read().then(({done:R,value:M})=>{if(R)y.close();else{w+=M.byteLength;let I=new ProgressEvent("progress",{lengthComputable:_,loaded:w,total:g});for(let C=0,S=d.length;C<S;C++){let T=d[C];T.onProgress&&T.onProgress(I)}y.enqueue(M),E()}},R=>{y.error(R)})}}});return new Response(v)}else throw new Wu(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(c){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(d=>new DOMParser().parseFromString(d,l));case"json":return u.json();default:if(l==="")return u.text();{let f=/charset="?([^;"\s]*)"?/i.exec(l),m=f&&f[1]?f[1].toLowerCase():void 0,g=new TextDecoder(m);return u.arrayBuffer().then(_=>g.decode(_))}}}).then(u=>{Ui.add(`file:${e}`,u);let d=ds[e];delete ds[e];for(let f=0,m=d.length;f<m;f++){let g=d[f];g.onLoad&&g.onLoad(u)}}).catch(u=>{let d=ds[e];if(d===void 0)throw this.manager.itemError(e),u;delete ds[e];for(let f=0,m=d.length;f<m;f++){let g=d[f];g.onError&&g.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pa=new WeakMap,x0=class extends qi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ui.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=pa.get(a);f===void 0&&(f=[],pa.set(a,f)),f.push({onLoad:t,onError:i})}return a}let l=xa("img");function c(){d(),t&&t(this);let f=pa.get(this)||[];for(let m=0;m<f.length;m++){let g=f[m];g.onLoad&&g.onLoad(this)}pa.delete(this),r.manager.itemEnd(e)}function u(f){d(),i&&i(f),Ui.remove(`image:${e}`);let m=pa.get(this)||[];for(let g=0;g<m.length;g++){let _=m[g];_.onError&&_.onError(f)}pa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Ui.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var nl=class extends qi{constructor(e){super(e)}load(e,t,n,i){let r=new _n,a=new x0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Rr=class extends un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},il=class extends Rr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Lu=new vt,Sm=new V,Mm=new V,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sm),Mm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Lu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,l=i?i.w/r.y:1,c=i?i.x/r.x:0,u=i?i.y/r.y:0;e.coordinateSystem===ya||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),t.multiply(Lu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gc=new V,Hc=new Xn,ki=new V,sl=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gc,Hc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gc,Hc,ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Gc,Hc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gc,Hc,ki.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},zs=new V,Em=new Ue,Tm=new Ue,rn=class extends sl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zs.x,zs.y).multiplyScalar(-e/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-e/zs.z)}getViewSize(e,t){return this.getViewBounds(e,Em,Tm),t.subVectors(Tm,Em)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Co*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/u,i*=a.width/c,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qu=class extends Oa{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},rl=class extends Rr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new qu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ju=class extends Oa{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},al=class extends Rr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ju}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Cr=class extends sl{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,l=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xu=class extends Oa{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends Rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Xu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ss=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Fu=new WeakMap,ol=class extends qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&lt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&lt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ui.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(u=>{Fu.has(a)===!0?(i&&i(Fu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(u),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,l).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(u){return Ui.add(`image-bitmap:${e}`,u),t&&t(u),r.manager.itemEnd(e),u}).catch(function(u){i&&i(u),Fu.set(c,u),Ui.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ui.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ma=-90,ga=1,Ua=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(ma,ga,e,t);i.layers=this.layers,this.add(i);let r=new rn(ma,ga,e,t);r.layers=this.layers,this.add(r);let a=new rn(ma,ga,e,t);a.layers=this.layers,this.add(a);let l=new rn(ma,ga,e,t);l.layers=this.layers,this.add(l);let c=new rn(ma,ga,e,t);c.layers=this.layers,this.add(c);let u=new rn(ma,ga,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,l,c]=t;for(let u of t)this.remove(u);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,u,d]=this.children,f=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=w,e.setRenderTarget(n,5,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,m,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},w0=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ad="\\[\\]\\.:\\/",m2=new RegExp("["+Ad+"]","g"),Rd="[^"+Ad+"]",g2="[^"+Ad.replace("\\.","")+"]",_2=/((?:WC+[\/:])*)/.source.replace("WC",Rd),b2=/(WCOD+)?/.source.replace("WCOD",g2),v2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rd),y2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rd),x2=new RegExp("^"+_2+b2+v2+y2+"$"),w2=["material","materials","bones","map"],Vc=["__proto__","constructor","prototype"],Ku=class{constructor(e,t,n){let i=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m2,"")}static parseTrackName(e){let t=x2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);w2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vc.includes(n)||Vc.includes(t.objectIndex)||Vc.includes(i)||Vc.includes(r)){gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===u){u=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[i];if(a===void 0){let u=t.nodeName;gt("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Ku;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xT=new Float32Array(1);var Am=new vt,Ms=class{constructor(e,t,n=0,i=1/0){this.ray=new Vs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Am.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Am),this}intersectObject(e,t=!0,n=[]){return $u(e,this,n,t),n.sort(Rm),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)$u(e[i],this,n,t);return n.sort(Rm),n}};function Rm(s,e){return s.distance-e.distance}function $u(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,l=r.length;a<l;a++)$u(r[a],e,t,!0)}}var Yu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function Cd(s,e,t,n){let i=S2(n);switch(t){case pd:return s*e;case A0:return s*e/i.components*i.byteLength;case R0:return s*e/i.components*i.byteLength;case Ks:return s*e*2/i.components*i.byteLength;case C0:return s*e*2/i.components*i.byteLength;case md:return s*e*3/i.components*i.byteLength;case li:return s*e*4/i.components*i.byteLength;case P0:return s*e*4/i.components*i.byteLength;case dl:case fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case pl:case ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case L0:case D0:return Math.max(s,16)*Math.max(e,8)/4;case I0:case F0:return Math.max(s,8)*Math.max(e,8)/2;case N0:case k0:case U0:case B0:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case O0:case gl:case z0:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case G0:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case H0:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case V0:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case W0:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case q0:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case j0:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case X0:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case K0:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case $0:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Y0:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case J0:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Z0:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Q0:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case eh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case th:case nh:case ih:return Math.ceil(s/4)*Math.ceil(e/4)*16;case sh:case rh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case _l:case ah:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function S2(s){switch(s){case Gn:case hd:return{byteLength:1,components:1};case Ha:case ud:case Si:return{byteLength:2,components:1};case E0:case T0:return{byteLength:2,components:4};case wi:case M0:case Rn:return{byteLength:4,components:1};case dd:case fd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gg(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function E2(s){let e=new WeakMap;function t(c,u){let d=c.array,f=c.usage,m=d.byteLength,g=s.createBuffer();s.bindBuffer(u,g),s.bufferData(u,d,f),c.onUploadCallback();let _;if(d instanceof Float32Array)_=s.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=s.HALF_FLOAT;else if(d instanceof Uint16Array)_=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=s.SHORT;else if(d instanceof Uint32Array)_=s.UNSIGNED_INT;else if(d instanceof Int32Array)_=s.INT;else if(d instanceof Int8Array)_=s.BYTE;else if(d instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function n(c,u,d){let f=u.array,m=u.updateRanges;if(s.bindBuffer(d,c),m.length===0)s.bufferSubData(d,0,f);else{m.sort(i);let g=0;for(let _=1;_<m.length;_++){let w=m[g],v=m[_];v.start<=w.start+w.count+1?w.count=Math.max(w.count,v.start+v.count-w.start):(++g,m[g]=v)}m.length=g+1;for(let _=0,w=m.length;_<w;_++){let v=m[_];s.bufferSubData(d,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}u.clearUpdateRanges()}u.onUploadCallback()}function i(c,u){return c.start-u.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=e.get(c);u&&(s.deleteBuffer(u.buffer),e.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=e.get(c);if(d===void 0)e.set(c,t(c,u));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,u),d.version=c.version}}return{get:r,remove:a,update:l}}var T2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,R2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,F2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,N2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,B2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,z2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,G2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,H2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,j2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,$2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Y2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,J2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ew=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tw="gl_FragColor = linearToOutputTexel( gl_FragColor );",nw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,sw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rw=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,aw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ow=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,_w=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,bw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ww=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sw=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Mw=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ew=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Aw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Rw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Nw=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ow=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bw=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Hw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ww=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kw=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$w=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,uS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_S=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,vS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,SS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,MS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ES=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,LS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,FS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,DS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,NS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,US=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,BS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,GS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,HS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,WS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,jS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,XS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,KS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$S=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,YS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ZS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,eM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ct={alphahash_fragment:T2,alphahash_pars_fragment:A2,alphamap_fragment:R2,alphamap_pars_fragment:C2,alphatest_fragment:P2,alphatest_pars_fragment:I2,aomap_fragment:L2,aomap_pars_fragment:F2,batching_pars_vertex:D2,batching_vertex:N2,begin_vertex:k2,beginnormal_vertex:O2,bsdfs:U2,iridescence_fragment:B2,bumpmap_pars_fragment:z2,clipping_planes_fragment:G2,clipping_planes_pars_fragment:H2,clipping_planes_pars_vertex:V2,clipping_planes_vertex:W2,color_fragment:q2,color_pars_fragment:j2,color_pars_vertex:X2,color_vertex:K2,common:$2,defaultnormal_vertex:Y2,displacementmap_pars_vertex:J2,displacementmap_vertex:Z2,emissivemap_fragment:Q2,emissivemap_pars_fragment:ew,colorspace_fragment:tw,colorspace_pars_fragment:nw,envmap_fragment:iw,envmap_common_pars_fragment:sw,envmap_pars_fragment:rw,envmap_pars_vertex:aw,envmap_physical_pars_fragment:_w,envmap_vertex:ow,fog_vertex:lw,fog_pars_vertex:cw,fog_fragment:hw,fog_pars_fragment:uw,gradientmap_pars_fragment:dw,lightmap_pars_fragment:fw,lights_lambert_fragment:pw,lights_lambert_pars_fragment:mw,lights_pars_begin:gw,lights_toon_fragment:bw,lights_toon_pars_fragment:vw,lights_phong_fragment:yw,lights_phong_pars_fragment:xw,lights_physical_fragment:ww,lights_physical_pars_fragment:Sw,lights_fragment_begin:Mw,lights_fragment_maps:Ew,lights_fragment_end:Tw,lightprobes_pars_fragment:Aw,logdepthbuf_fragment:Rw,logdepthbuf_pars_fragment:Cw,logdepthbuf_pars_vertex:Pw,logdepthbuf_vertex:Iw,map_fragment:Lw,map_pars_fragment:Fw,map_particle_fragment:Dw,map_particle_pars_fragment:Nw,metalnessmap_fragment:kw,metalnessmap_pars_fragment:Ow,morphinstance_vertex:Uw,morphcolor_vertex:Bw,morphnormal_vertex:zw,morphtarget_pars_vertex:Gw,morphtarget_vertex:Hw,normal_fragment_begin:Vw,normal_fragment_maps:Ww,normal_pars_fragment:qw,normal_pars_vertex:jw,normal_vertex:Xw,normalmap_pars_fragment:Kw,clearcoat_normal_fragment_begin:$w,clearcoat_normal_fragment_maps:Yw,clearcoat_pars_fragment:Jw,iridescence_pars_fragment:Zw,opaque_fragment:Qw,packing:eS,premultiplied_alpha_fragment:tS,project_vertex:nS,dithering_fragment:iS,dithering_pars_fragment:sS,roughnessmap_fragment:rS,roughnessmap_pars_fragment:aS,shadowmap_pars_fragment:oS,shadowmap_pars_vertex:lS,shadowmap_vertex:cS,shadowmask_pars_fragment:hS,skinbase_vertex:uS,skinning_pars_vertex:dS,skinning_vertex:fS,skinnormal_vertex:pS,specularmap_fragment:mS,specularmap_pars_fragment:gS,tonemapping_fragment:_S,tonemapping_pars_fragment:bS,transmission_fragment:vS,transmission_pars_fragment:yS,uv_pars_fragment:xS,uv_pars_vertex:wS,uv_vertex:SS,worldpos_vertex:MS,background_vert:ES,background_frag:TS,backgroundCube_vert:AS,backgroundCube_frag:RS,cube_vert:CS,cube_frag:PS,depth_vert:IS,depth_frag:LS,distance_vert:FS,distance_frag:DS,equirect_vert:NS,equirect_frag:kS,linedashed_vert:OS,linedashed_frag:US,meshbasic_vert:BS,meshbasic_frag:zS,meshlambert_vert:GS,meshlambert_frag:HS,meshmatcap_vert:VS,meshmatcap_frag:WS,meshnormal_vert:qS,meshnormal_frag:jS,meshphong_vert:XS,meshphong_frag:KS,meshphysical_vert:$S,meshphysical_frag:YS,meshtoon_vert:JS,meshtoon_frag:ZS,points_vert:QS,points_frag:eM,shadow_vert:tM,shadow_frag:nM,sprite_vert:iM,sprite_frag:sM},wl=class extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ho(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new oi(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Pr});r.uniforms.tEquirect.value=t;let a=new _t(i,r),l=t.minFilter;return t.minFilter===Ki&&(t.minFilter=gn),new Ua(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},uh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ua(1,10,null),this._boxMesh=new _t(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===As||e.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=xg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dh(s,e,t){return new wl(s,{minFilter:Ki,generateMipmaps:e,type:Si,colorSpace:Dn,depthBuffer:t})}function Xa(s,e,t){return new Jn({name:s,uniforms:e,vertexShader:Ct.cube_vert,fragmentShader:t,side:Mn,blending:Pr,depthTest:!1,depthWrite:!1})}function yg(s){return Xa(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xg(s){return Xa(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rM=256,wg=256,aM=512,Ld=class{constructor(e){this._cubeMapGenerator=new uh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(vl(6/r),16),rM),l=Math.min(2*a,wg),c=2/l,u=2/a,d=Math.max(Math.sqrt(Math.max(r*r-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dh(a,!1,!1),n.texture.minFilter=gn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=oM());let m=this._blurMaterial.uniforms;return m.envMap.value=f.texture,m.falloff.value=-.5/(d*d),m.level.value=Math.log2(f.width/l),m.sourceSize.value=l,m.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===As||e.mapping===Xs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(vl(i),wg),aM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function oM(){return Xa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ze={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Ji={basic:{uniforms:Cn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Cn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Cn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Cn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Cn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new ct(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Cn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Cn([Ze.points,Ze.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Cn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Cn([Ze.common,Ze.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Cn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Cn([Ze.sprite,Ze.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:Cn([Ze.common,Ze.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:Cn([Ze.lights,Ze.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Ji.physical={uniforms:Cn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var ch={r:0,b:0,g:0},lM=new vt,Hg=new xt;Hg.set(-1,0,0,0,1,0,0,0,1);function cM(s,e,t,n,i,r){let a=new ct(0),l=i===!0?0:1,c,u,d=null,f=0,m=null,g=new WeakMap,_=null;function w(I){let C=I.isScene===!0?I.background:null;if(C&&C.isTexture){let S=C.mapping;(S===As||S===Xs||S===cl||S===hl)&&I.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=v(I):C=e.get(C)}return C}function v(I){let C=I.background,S=g.get(I);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},g.set(I,S));let T=I.backgroundBlurriness;if(S.texture!==C||S.version!==C.pmremVersion||S.blurriness!==T){let z=C.image;if(!(z&&(C.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;_===null&&(_=new Ld(s)),S.renderTarget=_.fromTexture(C,T,S.renderTarget),S.texture!==C&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),C.addEventListener("dispose",S.onTextureDispose),S.texture=C),S.version=C.pmremVersion,S.blurriness=T}return S.renderTarget.texture}function y(I){let C=!1,S=w(I);S===null?R(a,l):S&&S.isColor&&(R(S,1),C=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function E(I,C){let S=w(C);S&&S.isCubeTexture?(u===void 0&&(u=new _t(new oi(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Fr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,z,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lM.makeRotationFromEuler(C.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Hg),u.material.toneMapped=Pt.getTransfer(S.colorSpace)!==qt,(d!==S||f!==S.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,d=S,f=S.version,m=s.toneMapping),u.layers.enableAll(),I.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new _t(new Bn(2,2),new Jn({name:"BackgroundMaterial",uniforms:Fr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=Pt.getTransfer(S.colorSpace)!==qt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||f!==S.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,d=S,f=S.version,m=s.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function R(I,C){I.getRGB(ch,Td(s)),t.buffers.color.setClear(ch.r,ch.g,ch.b,C,r)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(I,C=1){a.set(I),l=C,R(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,R(a,l)},render:y,addToRenderList:E,dispose:M}}function hM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=m(null),r=i,a=!1;function l(G,O,W,Q,ie){let X=!1,j=f(G,Q,W,O);r!==j&&(r=j,u(r.object)),X=g(G,Q,W,ie),X&&_(G,Q,W,ie),ie!==null&&e.update(ie,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(G,O,W,Q),ie!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function c(){return s.createVertexArray()}function u(G){return s.bindVertexArray(G)}function d(G){return s.deleteVertexArray(G)}function f(G,O,W,Q){let ie=Q.wireframe===!0,X=n[O.id];X===void 0&&(X={},n[O.id]=X);let j=G.isInstancedMesh===!0?G.id:0,ce=X[j];ce===void 0&&(ce={},X[j]=ce);let ae=ce[W.id];ae===void 0&&(ae={},ce[W.id]=ae);let fe=ae[ie];return fe===void 0&&(fe=m(c()),ae[ie]=fe),fe}function m(G){let O=[],W=[],Q=[];for(let ie=0;ie<t;ie++)O[ie]=0,W[ie]=0,Q[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:W,attributeDivisors:Q,object:G,attributes:{},index:null}}function g(G,O,W,Q){let ie=r.attributes,X=O.attributes,j=0,ce=W.getAttributes();for(let ae in ce)if(ce[ae].location>=0){let q=ie[ae],pe=X[ae];if(pe===void 0&&(ae==="instanceMatrix"&&G.instanceMatrix&&(pe=G.instanceMatrix),ae==="instanceColor"&&G.instanceColor&&(pe=G.instanceColor)),q===void 0||q.attribute!==pe||pe&&q.data!==pe.data)return!0;j++}return r.attributesNum!==j||r.index!==Q}function _(G,O,W,Q){let ie={},X=O.attributes,j=0,ce=W.getAttributes();for(let ae in ce)if(ce[ae].location>=0){let q=X[ae];q===void 0&&(ae==="instanceMatrix"&&G.instanceMatrix&&(q=G.instanceMatrix),ae==="instanceColor"&&G.instanceColor&&(q=G.instanceColor));let pe={};pe.attribute=q,q&&q.data&&(pe.data=q.data),ie[ae]=pe,j++}r.attributes=ie,r.attributesNum=j,r.index=Q}function w(){let G=r.newAttributes;for(let O=0,W=G.length;O<W;O++)G[O]=0}function v(G){y(G,0)}function y(G,O){let W=r.newAttributes,Q=r.enabledAttributes,ie=r.attributeDivisors;W[G]=1,Q[G]===0&&(s.enableVertexAttribArray(G),Q[G]=1),ie[G]!==O&&(s.vertexAttribDivisor(G,O),ie[G]=O)}function E(){let G=r.newAttributes,O=r.enabledAttributes;for(let W=0,Q=O.length;W<Q;W++)O[W]!==G[W]&&(s.disableVertexAttribArray(W),O[W]=0)}function R(G,O,W,Q,ie,X,j){j===!0?s.vertexAttribIPointer(G,O,W,ie,X):s.vertexAttribPointer(G,O,W,Q,ie,X)}function M(G,O,W,Q){w();let ie=Q.attributes,X=W.getAttributes(),j=O.defaultAttributeValues;for(let ce in X){let ae=X[ce];if(ae.location>=0){let fe=ie[ce];if(fe===void 0&&(ce==="instanceMatrix"&&G.instanceMatrix&&(fe=G.instanceMatrix),ce==="instanceColor"&&G.instanceColor&&(fe=G.instanceColor)),fe!==void 0){let q=fe.normalized,pe=fe.itemSize,Te=e.get(fe);if(Te===void 0)continue;let te=Te.buffer,xe=Te.type,Re=Te.bytesPerElement,We=xe===s.INT||xe===s.UNSIGNED_INT||fe.gpuType===M0;if(fe.isInterleavedBufferAttribute){let Ie=fe.data,Le=Ie.isInterleavedBuffer===!0?Ie.stride:Ie.itemSize,et=fe.offset;if(Ie.isInstancedInterleavedBuffer||Ie.isInstancedBufferAttribute){for(let he=0;he<ae.locationSize;he++)y(ae.location+he,Ie.meshPerAttribute);G.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let he=0;he<ae.locationSize;he++)v(ae.location+he);s.bindBuffer(s.ARRAY_BUFFER,te);for(let he=0;he<ae.locationSize;he++)R(ae.location+he,pe/ae.locationSize,xe,q,Le*Re,(et+pe/ae.locationSize*he)*Re,We)}else{if(fe.isInstancedBufferAttribute){for(let Ie=0;Ie<ae.locationSize;Ie++)y(ae.location+Ie,fe.meshPerAttribute);G.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ie=0;Ie<ae.locationSize;Ie++)v(ae.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,te);for(let Ie=0;Ie<ae.locationSize;Ie++)R(ae.location+Ie,pe/ae.locationSize,xe,q,pe*Re,pe/ae.locationSize*Ie*Re,We)}}else if(j!==void 0){let q=j[ce];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(ae.location,q);break;case 3:s.vertexAttrib3fv(ae.location,q);break;case 4:s.vertexAttrib4fv(ae.location,q);break;default:s.vertexAttrib1fv(ae.location,q)}}}}E()}function I(){z();for(let G in n){let O=n[G];for(let W in O){let Q=O[W];for(let ie in Q){let X=Q[ie];for(let j in X)d(X[j].object),delete X[j];delete Q[ie]}}delete n[G]}}function C(G){if(n[G.id]===void 0)return;let O=n[G.id];for(let W in O){let Q=O[W];for(let ie in Q){let X=Q[ie];for(let j in X)d(X[j].object),delete X[j];delete Q[ie]}}delete n[G.id]}function S(G){for(let O in n){let W=n[O];for(let Q in W){let ie=W[Q];if(ie[G.id]===void 0)continue;let X=ie[G.id];for(let j in X)d(X[j].object),delete X[j];delete ie[G.id]}}}function T(G){for(let O in n){let W=n[O],Q=G.isInstancedMesh===!0?G.id:0,ie=W[Q];if(ie!==void 0){for(let X in ie){let j=ie[X];for(let ce in j)d(j[ce].object),delete j[ce];delete ie[X]}delete W[Q],Object.keys(W).length===0&&delete n[O]}}}function z(){k(),a=!0,r!==i&&(r=i,u(r.object))}function k(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:z,resetDefaultState:k,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfObject:T,releaseStatesOfProgram:S,initAttributes:w,enableAttribute:v,disableUnusedAttributes:E}}function uM(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,d){d!==0&&(s.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function l(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];t.update(m,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function dM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(S){return!(S!==li&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(S){let T=S===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Gn&&S!==Rn&&!T&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",d=c(u);d!==u&&(lt("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:w,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:M,maxSamples:I,samples:C}}function fM(s){let e=this,t=null,n=0,i=!1,r=!1,a=new sn,l=new xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let g=f.length!==0||m||n!==0||i;return i=m,n=f.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){t=d(f,m,0)},this.setState=function(f,m,g){let _=f.clippingPlanes,w=f.clipIntersection,v=f.clipShadows,y=s.get(f);if(!i||_===null||_.length===0||r&&!v)r?d(null):u();else{let E=r?0:n,R=E*4,M=y.clippingState||null;c.value=M,M=d(_,m,R,g);for(let I=0;I!==R;++I)M[I]=t[I];y.clippingState=M,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=E}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(f,m,g,_){let w=f!==null?f.length:0,v=null;if(w!==0){if(v=c.value,_!==!0||v===null){let y=g+w*4,E=m.matrixWorldInverse;l.getNormalMatrix(E),(v===null||v.length<y)&&(v=new Float32Array(y));for(let R=0,M=g;R!==w;++R,M+=4)a.copy(f[R]).applyMatrix4(E,l),a.normal.toArray(v,M),v[M+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,v}}var Sg=256,pM=3,mM=20,Vg=256,Wg=16,gM=3,_M=new V,bM=new ct,ja=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:l=_M}=r,c=this._renderer;this._setSize(a);let u=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,m=c.autoClearColor,g=c.autoClearDepth,_=c.autoClearStencil,w=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,w===null&&(e.background=c.getClearColor(bM));let v=new Ua(n,i,d);return v.position.copy(l),v.update(c,e),c.autoClear=f,c.autoClearColor=m,c.autoClearDepth=g,c.autoClearStencil=_,e.background=w,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sg,vl(e))}_fromTexture(e,t){e.mapping===As||e.mapping===Xs?this._setSize(e.image.length===0?Sg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dh(e,!1,!1),n=Math.log2(e)-pM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vM(),this._integrationMaterial=yM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wg);for(let a=0;a<=n;a++){let l=s.lodToRoughness(a,n);if(a>n-gM)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(Vg*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function vM(){return Xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yM(){return Xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xM(){return Xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function wM(s){let e=new WeakMap,t=new WeakMap,n=null;function i(m,g=!1){return m==null?null:g?a(m):r(m)}function r(m){if(m&&m.isTexture){let g=m.mapping;if(g===cl||g===hl)if(e.has(m)){let _=e.get(m).texture;return l(_,m.mapping)}else{let _=m.image;if(_&&_.height>0){let w=new wl(_.height);return w.fromEquirectangularTexture(s,m),e.set(m,w),m.addEventListener("dispose",u),l(w.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let g=m.mapping,_=g===cl||g===hl,w=g===As||g===Xs;if(_||w){let v=t.get(m),y=v!==void 0?v.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==y)return n===null&&(n=new ja(s)),v=_?n.fromEquirectangular(m,v):n.fromCubemap(m,v),v.texture.pmremVersion=m.pmremVersion,t.set(m,v),v.texture;if(v!==void 0)return v.texture;{let E=m.image;return _&&E&&E.height>0||w&&E&&c(E)?(n===null&&(n=new ja(s)),v=_?n.fromEquirectangular(m):n.fromCubemap(m),v.texture.pmremVersion=m.pmremVersion,t.set(m,v),m.addEventListener("dispose",d),v.texture):null}}}return m}function l(m,g){return g===cl?m.mapping=As:g===hl&&(m.mapping=Xs),m}function c(m){let g=0,_=6;for(let w=0;w<_;w++)m[w]!==void 0&&g++;return g===_}function u(m){let g=m.target;g.removeEventListener("dispose",u);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function d(m){let g=m.target;g.removeEventListener("dispose",d);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function SM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ai("WebGLRenderer: "+n+" extension not supported."),i}}}function MM(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(_=>delete i[_]);function l(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(let v in _.attributes)e.remove(_.attributes[v]);_.removeEventListener("dispose",l),delete i[_.id],a.unregister(_);let w=r.get(_);w&&(e.remove(w),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function u(_,w){return i[w.id]!==void 0||(w.addEventListener("dispose",l),i[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function d(_){let w=_.attributes;for(let v in w)e.update(w[v],s.ARRAY_BUFFER)}function f(_){let w=_.index,v=_.attributes.position,y=0;if(v===void 0)return;let E=w!==null?w.count:v.count-1,R=v.count>=65535?Aa:Ta,M=new R(Math.ceil(E/3)*6,1),I=M.array;if(w!==null){let S=w.array;y=w.version;for(let T=0,z=0;T<E;T+=3){let k=S[T+0],G=S[T+1],O=S[T+2];I[z++]=k,I[z++]=G,I[z++]=G,I[z++]=O,I[z++]=O,I[z++]=k}}else{y=v.version;for(let S=0,T=0;S<E;S+=3){let z=S+0,k=S+1,G=S+2;I[T++]=z,I[T++]=k,I[T++]=k,I[T++]=G,I[T++]=G,I[T++]=z}}M.version=y;let C=r.get(_);C&&e.remove(C),r.set(_,M)}function m(_){let w=r.get(_);if(w){let v=_.index;v!==null&&w.version<v.version&&f(_)}else f(_);return r.get(_)}function g(){for(let _ in i){let w=i[_].deref();w!==void 0&&c(w)}}return{get:u,update:d,getWireframeAttribute:m,dispose:g}}function EM(s,e,t){let n;function i(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function c(f,m){s.drawElements(n,m,r,f*a),t.update(m,n,1)}function u(f,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,f*a,g),t.update(m,n,g))}function d(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let w=0;for(let v=0;v<g;v++)w+=m[v];t.update(w,n,1)}this.setMode=i,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=d}function TM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=l*(r/3);break;case s.LINES:t.lines+=l*(r/2);break;case s.LINE_STRIP:t.lines+=l*(r-1);break;case s.LINE_LOOP:t.lines+=l*r;break;case s.POINTS:t.points+=l*r;break;default:gt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function AM(s,e,t){let n=new WeakMap,i=new Ut;function r(a,l,c){let u=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=d!==void 0?d.length:0,m=n.get(l);if(m===void 0||m.count!==f){let z=function(){S.dispose(),n.delete(l),l.removeEventListener("dispose",z)};m!==void 0&&m.texture.dispose();let g=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,w=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],E=l.morphAttributes.color||[],R=0;g===!0&&(R=1),_===!0&&(R=2),w===!0&&(R=3);let M=l.attributes.position.count*R,I=1;M>e.maxTextureSize&&(I=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let C=new Float32Array(M*I*4*f),S=new No(C,M,I,f);S.type=Rn,S.needsUpdate=!0;let T=R*4;for(let k=0;k<f;k++){let G=v[k],O=y[k],W=E[k],Q=M*I*4*k;for(let ie=0;ie<G.count;ie++){let X=ie*T;g===!0&&(i.fromBufferAttribute(G,ie),C[Q+X+0]=i.x,C[Q+X+1]=i.y,C[Q+X+2]=i.z,C[Q+X+3]=0),_===!0&&(i.fromBufferAttribute(O,ie),C[Q+X+4]=i.x,C[Q+X+5]=i.y,C[Q+X+6]=i.z,C[Q+X+7]=0),w===!0&&(i.fromBufferAttribute(W,ie),C[Q+X+8]=i.x,C[Q+X+9]=i.y,C[Q+X+10]=i.z,C[Q+X+11]=W.itemSize===4?i.w:1)}}m={count:f,texture:S,size:new Ue(M,I)},n.set(l,m),l.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let w=0;w<u.length;w++)g+=u[w];let _=l.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",u)}c.getUniforms().setValue(s,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}return{update:r}}function RM(s,e,t,n,i){let r=new WeakMap;function a(u){let d=i.render.frame,f=u.geometry,m=e.get(u,f);if(r.get(m)!==d&&(e.update(m),r.set(m,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==d&&(t.update(u.instanceMatrix,s.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,s.ARRAY_BUFFER),r.set(u,d))),u.isSkinnedMesh){let g=u.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return m}function l(){r=new WeakMap}function c(u){let d=u.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:l}}var CM={[id]:"LINEAR_TONE_MAPPING",[sd]:"REINHARD_TONE_MAPPING",[rd]:"CINEON_TONE_MAPPING",[ad]:"ACES_FILMIC_TONE_MAPPING",[ld]:"AGX_TONE_MAPPING",[Ts]:"NEUTRAL_TONE_MAPPING",[od]:"CUSTOM_TONE_MAPPING"};function PM(s,e,t,n,i,r){let a=new Kn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,d=new Kt;d.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new At([0,2,0,0,2,0],2));let f=new d0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new _t(d,f),g=new Cr(-1,1,1,-1,0,1),_=null,w=null,v=!1,y,E=null,R=[],M=!1,I=performance.now();this.setSize=function(C,S){a.setSize(C,S),l!==null&&l.setSize(C,S),c!==null&&c.setSize(C,S);for(let T=0;T<R.length;T++){let z=R[T];z.setSize&&z.setSize(C,S)}},this.setEffects=function(C){R=C,M=R.length>0&&R[0].isRenderPass===!0;let S=a.width,T=a.height;R.length>0&&l===null&&(l=new Kn(S,T,{type:Si,depthBuffer:!1,stencilBuffer:!1}),c=new Kn(S,T,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let z=i===!0&&R.some(k=>k.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&u===null&&(u=new gs(S,T),r===!0&&(u.format=$i,u.type=Lr)),a.dispose(),a.depthTexture=z?u:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let k=0;k<R.length;k++){let G=R[k];G.setSize&&G.setSize(S,T),z&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(u)}},this.begin=function(C,S){if(v||C.toneMapping===Xi&&R.length===0)return!1;if(E=S,S!==null){let T=S.width,z=S.height;(a.width!==T||a.height!==z)&&this.setSize(T,z)}return M===!1&&C.setRenderTarget(a),y=C.toneMapping,C.toneMapping=Xi,!0},this.hasRenderPass=function(){return M},this.end=function(C){C.toneMapping=y,v=!0;let S=performance.now(),T=(S-I)/1e3;I=S;let z=a,k=l;for(let G=0;G<R.length;G++){let O=R[G];O.enabled!==!1&&(O.render(C,k,z,T),O.needsSwap!==!1&&(z=k,k=k===l?c:l))}if(_!==C.outputColorSpace||w!==C.toneMapping){_=C.outputColorSpace,w=C.toneMapping,f.defines={},Pt.getTransfer(_)===qt&&(f.defines.SRGB_TRANSFER="");let G=CM[w];G&&(f.defines[G]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=z.texture,C.setRenderTarget(E),C.render(m,g),E=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),d.dispose(),f.dispose()}}var qg=new _n,jg=new gs(1,1),Xg=new Vo(1),Kg=new No,$g=new t0,Yg=new Ho,Mg=[],Eg=[],Tg=new Float32Array(16),Ag=new Float32Array(9),Rg=new Float32Array(4);function Ka(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Mg[i];if(r===void 0&&(r=new Float32Array(i),Mg[i]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,s[a].toArray(r,l)}return r}function bn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function vn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function fh(s,e){let t=Eg[e];t===void 0&&(t=new Int32Array(e),Eg[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function IM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function LM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;s.uniform2fv(this.addr,e),vn(t,e)}}function FM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;s.uniform3fv(this.addr,e),vn(t,e)}}function DM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;s.uniform4fv(this.addr,e),vn(t,e)}}function NM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(bn(t,n))return;Rg.set(n),s.uniformMatrix2fv(this.addr,!1,Rg),vn(t,n)}}function kM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(bn(t,n))return;Ag.set(n),s.uniformMatrix3fv(this.addr,!1,Ag),vn(t,n)}}function OM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(bn(t,n))return;Tg.set(n),s.uniformMatrix4fv(this.addr,!1,Tg),vn(t,n)}}function UM(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function BM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;s.uniform2iv(this.addr,e),vn(t,e)}}function zM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;s.uniform3iv(this.addr,e),vn(t,e)}}function GM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;s.uniform4iv(this.addr,e),vn(t,e)}}function HM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function VM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;s.uniform2uiv(this.addr,e),vn(t,e)}}function WM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;s.uniform3uiv(this.addr,e),vn(t,e)}}function qM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;s.uniform4uiv(this.addr,e),vn(t,e)}}function ph(s){return s.version===0&&(s.compareFunction=vd,s.needsUpdate=!0),s}function jM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ph(jg):r=qg,t.setTexture2D(e||r,i)}function XM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$g,i)}function KM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ph(Xg):r=Yg,t.setTextureCube(e||r,i)}function $M(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Kg,i)}function YM(s){switch(s){case 5126:return IM;case 35664:return LM;case 35665:return FM;case 35666:return DM;case 35674:return NM;case 35675:return kM;case 35676:return OM;case 5124:case 35670:return UM;case 35667:case 35671:return BM;case 35668:case 35672:return zM;case 35669:case 35673:return GM;case 5125:return HM;case 36294:return VM;case 36295:return WM;case 36296:return qM;case 35678:case 36198:case 36298:case 36306:case 35682:return jM;case 35679:case 36299:case 36307:return XM;case 35680:case 36300:case 36308:case 36293:return KM;case 36289:case 36303:case 36311:case 36292:return $M}}function JM(s,e){s.uniform1fv(this.addr,e)}function ZM(s,e){let t=Ka(e,this.size,2);s.uniform2fv(this.addr,t)}function QM(s,e){let t=Ka(e,this.size,3);s.uniform3fv(this.addr,t)}function eE(s,e){let t=Ka(e,this.size,4);s.uniform4fv(this.addr,t)}function tE(s,e){let t=Ka(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function nE(s,e){let t=Ka(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function iE(s,e){let t=Ka(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function sE(s,e){s.uniform1iv(this.addr,e)}function rE(s,e){s.uniform2iv(this.addr,e)}function aE(s,e){s.uniform3iv(this.addr,e)}function oE(s,e){s.uniform4iv(this.addr,e)}function lE(s,e){s.uniform1uiv(this.addr,e)}function cE(s,e){s.uniform2uiv(this.addr,e)}function hE(s,e){s.uniform3uiv(this.addr,e)}function uE(s,e){s.uniform4uiv(this.addr,e)}function dE(s,e,t){let n=this.cache,i=e.length,r=fh(t,i);bn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ph(jg):a=qg;for(let l=0;l!==i;++l)t.setTexture2D(e[l]||a,r[l])}function fE(s,e,t){let n=this.cache,i=e.length,r=fh(t,i);bn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||$g,r[a])}function pE(s,e,t){let n=this.cache,i=e.length,r=fh(t,i);bn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ph(Xg):a=Yg;for(let l=0;l!==i;++l)t.setTextureCube(e[l]||a,r[l])}function mE(s,e,t){let n=this.cache,i=e.length,r=fh(t,i);bn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Kg,r[a])}function gE(s){switch(s){case 5126:return JM;case 35664:return ZM;case 35665:return QM;case 35666:return eE;case 35674:return tE;case 35675:return nE;case 35676:return iE;case 5124:case 35670:return sE;case 35667:case 35671:return rE;case 35668:case 35672:return aE;case 35669:case 35673:return oE;case 5125:return lE;case 36294:return cE;case 36295:return hE;case 36296:return uE;case 35678:case 36198:case 36298:case 36306:case 35682:return dE;case 35679:case 36299:case 36307:return fE;case 35680:case 36300:case 36308:case 36293:return pE;case 36289:case 36303:case 36311:case 36292:return mE}}var Fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=YM(t.type)}},Dd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gE(t.type)}},Nd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let l=i[r];l.setValue(e,t[l.id],n)}}},Pd=/(\w+)(\])?(\[|\.)?/g;function Cg(s,e){s.seq.push(e),s.map[e.id]=e}function _E(s,e,t){let n=s.name,i=n.length;for(Pd.lastIndex=0;;){let r=Pd.exec(n),a=Pd.lastIndex,l=r[1],c=r[2]==="]",u=r[3];if(c&&(l=l|0),u===void 0||u==="["&&a+2===i){Cg(t,u===void 0?new Fd(l,s,e):new Dd(l,s,e));break}else{let f=t.map[l];f===void 0&&(f=new Nd(l),Cg(t,f)),t=f}}}var qa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);_E(l,c,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Pg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var bE=37297,vE=0;function yE(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Ig=new xt;function xE(s){Pt._getMatrix(Ig,Pt.workingColorSpace,s);let e=`mat3( ${Ig.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(s)){case Fo:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Lg(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+yE(s.getShaderSource(e),l)}else return r}function wE(s,e){let t=xE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var SE={[id]:"Linear",[sd]:"Reinhard",[rd]:"Cineon",[ad]:"ACESFilmic",[ld]:"AgX",[Ts]:"Neutral",[od]:"Custom"};function ME(s,e){let t=SE[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hh=new V;function EE(){Pt.getLuminanceCoefficients(hh);let s=hh.x.toFixed(4),e=hh.y.toFixed(4),t=hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function AE(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function RE(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:l}}return t}function xl(s){return s!==""}function Fg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var CE=/^[ \t]*#include +<([\w\d./]+)>/gm;function kd(s){return s.replace(CE,PE)}function PE(s,e){let t=Ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kd(t)}var IE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ng(s){return s.replace(IE,LE)}function LE(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function kg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var FE={[Es]:"SHADOWMAP_TYPE_PCF",[Ba]:"SHADOWMAP_TYPE_VSM"};function DE(s){return FE[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var NE={[Xs]:"ENVMAP_MODE_REFRACTION"};function kE(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":NE[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var OE={[nd]:"ENVMAP_BLENDING_MULTIPLY",[Ym]:"ENVMAP_BLENDING_MIX",[Jm]:"ENVMAP_BLENDING_ADD"};function UE(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":OE[s.combine]||"ENVMAP_BLENDING_NONE"}function BE(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=DE(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=kE(t),f=UE(t),m=TE(t),g=AE(r),_=i.createProgram(),w,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xl).join(`
`),w.length>0&&(w+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xl).join(`
`),v.length>0&&(v+=`
`)):(w=[kg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),v=[kg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?Ct.tonemapping_pars_fragment:"",t.toneMapping!==Xi?ME("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,wE("linearToOutputTexel",t.outputColorSpace),EE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xl).join(`
`)),a=kd(a),a=Fg(a,t),a=Dg(a,t),l=kd(l),l=Fg(l,t),l=Dg(l,t),a=Ng(a),l=Ng(l),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,w=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,v=["#define varying in",t.glslVersion===xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=y+w+a,R=y+v+l,M=Pg(i,i.VERTEX_SHADER,E),I=Pg(i,i.FRAGMENT_SHADER,R);i.attachShader(_,M),i.attachShader(_,I),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(k){if(s.debug.checkShaderErrors){let G=i.getProgramInfoLog(_)||"",O=i.getShaderInfoLog(M)||"",W=i.getShaderInfoLog(I)||"",Q=G.trim(),ie=O.trim(),X=W.trim(),j=!0,ce=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,M,I);else{let ae=Lg(i,M,"vertex"),fe=Lg(i,I,"fragment");gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+Q+`
`+ae+`
`+fe)}else Q!==""?lt("WebGLProgram: Program Info Log:",Q):(ie===""||X==="")&&(ce=!1);ce&&(k.diagnostics={runnable:j,programLog:Q,vertexShader:{log:ie,prefix:w},fragmentShader:{log:X,prefix:v}})}i.deleteShader(M),i.deleteShader(I),S=new qa(i,_),T=RE(i,_)}let S;this.getUniforms=function(){return S===void 0&&C(this),S};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(_,bE)),z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vE++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=I,this}var zE=0,Od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ud(e),t.set(e,n)),n}},Ud=class{constructor(e){this.id=zE++,this.code=e,this.usedTimes=0}};function GE(s){return s===Ks||s===gl||s===_l}function HE(s,e,t,n,i,r){let a=new Ma,l=new Od,c=new Set,u=[],d=new Map,f=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function _(S,T,z,k,G,O){let W=k.fog,Q=G.geometry,ie=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?k.environment:null,X=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,j=e.get(S.envMap||ie,X),ce=m[S.type],ae=n.precision;S.precision!==null&&(ae=n.getMaxPrecision(S.precision),ae!==S.precision&&lt("WebGLProgram.getParameters:",S.precision,"not supported, using",ae,"instead."));let fe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,q=fe!==void 0?fe.length:0,pe=0;Q.morphAttributes.position!==void 0&&(pe=1),Q.morphAttributes.normal!==void 0&&(pe=2),Q.morphAttributes.color!==void 0&&(pe=3);let Te,te,xe,Re;if(ce){let qe=Ji[ce];Te=qe.vertexShader,te=qe.fragmentShader}else{Te=S.vertexShader,te=S.fragmentShader;let qe=l.getVertexShaderStage(S),wt=l.getFragmentShaderStage(S);l.update(S,qe,wt),xe=qe.id,Re=wt.id}let We=s.getRenderTarget(),Ie=s.state.buffers.depth.getReversed(),Le=G.isInstancedMesh===!0,et=G.isBatchedMesh===!0,he=!!S.map,Pe=!!S.matcap,dt=!!j,de=dt&&j.isPMREMTexture===!0,ne=!!S.aoMap,ge=!!S.lightMap,Ae=!!S.bumpMap&&S.wireframe===!1,Fe=!!S.normalMap,$e=!!S.displacementMap,Qe=!!S.emissiveMap,yt=!!S.metalnessMap,bt=!!S.roughnessMap,Mt=S.anisotropy>0,K=S.clearcoat>0,zt=S.diffuseRoughness>0,Ee=S.dispersion>0,Ke=S.retroreflectivity>0,Se=S.iridescence>0,at=S.sheen>0,Ye=S.transmission>0,tt=Mt&&!!S.anisotropyMap,U=K&&!!S.clearcoatMap,F=K&&!!S.clearcoatNormalMap,oe=K&&!!S.clearcoatRoughnessMap,Ne=zt&&!!S.diffuseRoughnessMap,we=Se&&!!S.iridescenceMap,Ve=Se&&!!S.iridescenceThicknessMap,Be=at&&!!S.sheenColorMap,_e=at&&!!S.sheenRoughnessMap,be=!!S.specularMap,He=!!S.specularColorMap,ze=!!S.specularIntensityMap,H=Ye&&!!S.transmissionMap,se=Ye&&!!S.thicknessMap,Me=!!S.gradientMap,$=!!S.alphaMap,ee=S.alphaTest>0,Ge=!!S.alphaHash,it=!!S.extensions,Ce=Xi;S.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(Ce=s.toneMapping);let ft=de?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,ot={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:Te,fragmentShader:te,defines:S.defines,customVertexShaderID:xe,customFragmentShaderID:Re,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:ae,batching:et,batchingColor:et&&G._colorsTexture!==null,instancing:Le,instancingColor:Le&&G.instanceColor!==null,instancingMorph:Le&&G.morphTexture!==null,outputColorSpace:We===null?s.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:he,matcap:Pe,envMap:dt,envMapMode:dt&&j.mapping,envMapPMREM:de,envMapMaxLod:de?ft.length-1:null,envMapSize:de?ft[0].width:null,aoMap:ne,lightMap:ge,bumpMap:Ae,normalMap:Fe,displacementMap:$e,emissiveMap:Qe,normalMapObjectSpace:Fe&&S.normalMapType===tg,normalMapTangentSpace:Fe&&S.normalMapType===oh,packedNormalMap:Fe&&S.normalMapType===oh&&GE(S.normalMap.format),metalnessMap:yt,roughnessMap:bt,anisotropy:Mt,anisotropyMap:tt,clearcoat:K,clearcoatMap:U,clearcoatNormalMap:F,clearcoatRoughnessMap:oe,diffuseRoughness:zt,diffuseRoughnessMap:Ne,dispersion:Ee,retroreflection:Ke,iridescence:Se,iridescenceMap:we,iridescenceThicknessMap:Ve,sheen:at,sheenColorMap:Be,sheenRoughnessMap:_e,specularMap:be,specularColorMap:He,specularIntensityMap:ze,transmission:Ye,transmissionMap:H,thicknessMap:se,gradientMap:Me,opaque:S.transparent===!1&&S.blending===za&&S.alphaToCoverage===!1,alphaMap:$,alphaTest:ee,alphaHash:Ge,combine:S.combine,mapUv:he&&g(S.map.channel),aoMapUv:ne&&g(S.aoMap.channel),lightMapUv:ge&&g(S.lightMap.channel),bumpMapUv:Ae&&g(S.bumpMap.channel),normalMapUv:Fe&&g(S.normalMap.channel),displacementMapUv:$e&&g(S.displacementMap.channel),emissiveMapUv:Qe&&g(S.emissiveMap.channel),metalnessMapUv:yt&&g(S.metalnessMap.channel),roughnessMapUv:bt&&g(S.roughnessMap.channel),anisotropyMapUv:tt&&g(S.anisotropyMap.channel),clearcoatMapUv:U&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:F&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&g(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ne&&g(S.diffuseRoughnessMap.channel),iridescenceMapUv:we&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:_e&&g(S.sheenRoughnessMap.channel),specularMapUv:be&&g(S.specularMap.channel),specularColorMapUv:He&&g(S.specularColorMap.channel),specularIntensityMapUv:ze&&g(S.specularIntensityMap.channel),transmissionMapUv:H&&g(S.transmissionMap.channel),thicknessMapUv:se&&g(S.thicknessMap.channel),alphaMapUv:$&&g(S.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Fe||Mt),vertexNormals:!!Q.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Q.attributes.uv&&(he||$),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||Q.attributes.normal===void 0&&Fe===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ie,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:pe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(qe=>qe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ce,decodeVideoTexture:he&&S.map.isVideoTexture===!0&&Pt.getTransfer(S.map.colorSpace)===qt,decodeVideoTextureEmissive:Qe&&S.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(S.emissiveMap.colorSpace)===qt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===An,flipSided:S.side===Mn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:it&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&S.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function w(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let z in S.defines)T.push(z),T.push(S.defines[z]);return S.isRawShaderMaterial===!1&&(v(T,S),y(T,S)),T.push(S.customProgramCacheKey),T.join()}function v(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapPMREM),S.push(T.envMapMaxLod),S.push(T.envMapSize),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.diffuseRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.numSunLights),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numSunLightShadows),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbeGrids),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function y(S,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function E(S){let T=m[S.type],z;if(T){let k=Ji[T];z=_g.clone(k.uniforms)}else z=S.uniforms;return z}function R(S,T){let z=d.get(T);return z!==void 0?++z.usedTimes:(z=new BE(s,T,S,i),u.push(z),d.set(T,z)),z}function M(S){if(--S.usedTimes===0){let T=u.indexOf(S);u[T]=u[u.length-1],u.pop(),d.delete(S.cacheKey),S.destroy()}}function I(S){l.remove(S)}function C(){l.dispose()}return{getParameters:_,getProgramCacheKey:w,getUniforms:E,acquireProgram:R,releaseProgram:M,releaseShaderCache:I,programs:u,dispose:C}}function VE(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function n(a){s.delete(a)}function i(a,l,c){s.get(a)[l]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function WE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Og(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ug(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(m){let g=0;return m.isInstancedMesh&&(g+=2),m.isSkinnedMesh&&(g+=1),g}function l(m,g,_,w,v,y){let E=s[e];return E===void 0?(E={id:m.id,object:m,geometry:g,material:_,materialVariant:a(m),groupOrder:w,renderOrder:m.renderOrder,z:v,group:y},s[e]=E):(E.id=m.id,E.object=m,E.geometry=g,E.material=_,E.materialVariant=a(m),E.groupOrder=w,E.renderOrder=m.renderOrder,E.z=v,E.group=y),e++,E}function c(m,g,_,w,v,y,E){E.reversedDepth===!0&&(v=-v);let R=l(m,g,_,w,v,y);_.transmission>0?n.push(R):_.transparent===!0?i.push(R):t.push(R)}function u(m,g,_,w,v,y){let E=l(m,g,_,w,v,y);_.transmission>0?n.unshift(E):_.transparent===!0?i.unshift(E):t.unshift(E)}function d(m,g){t.length>1&&t.sort(m||WE),n.length>1&&n.sort(g||Og),i.length>1&&i.sort(g||Og)}function f(){for(let m=e,g=s.length;m<g;m++){let _=s[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:u,finish:f,sort:d}}function qE(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Ug,s.set(n,[a])):i>=r.length?(a=new Ug,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function jE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new ct};break;case"SpotLight":t={position:new V,direction:new V,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function XE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var KE=0;function $E(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function YE(s){let e=new jE,t=XE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,r=new vt,a=new vt;function l(u){let d=0,f=0,m=0,g=0,_=0,w=0,v=0,y=0,E=0,R=0,M=0,I=0,C=0,S=0,T=0,z=0;u.sort($E);for(let G=0,O=u.length;G<O;G++){let W=u[G],Q=W.color,ie=W.intensity,X=W.distance,j=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===Ks?j=W.shadow.map.texture:j=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)d+=Q.r*ie,f+=Q.g*ie,m+=Q.b*ie;else if(W.isSunLight){let ce=e.get(W);if(ce.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let ae=W.shadow,fe=t.get(W);fe.shadowIntensity=ae.intensity,fe.shadowBias=ae.bias,fe.shadowNormalBias=ae.normalBias,fe.shadowRadius=ae.radius,fe.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),n.sunShadow[_]=fe,n.sunShadowMap[_]=j;let q=ae.getViewportCount();for(let pe=0;pe<q;pe++)n.sunShadowMatrix[w+pe]=ae.getMatrix(pe),n.sunShadowCascade[w+pe]=ae._cascadeData[pe];w+=q,_++}n.sun[g]=ce,g++}else if(W.isDirectionalLight){let ce=e.get(W);if(ce.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let ae=W.shadow,fe=t.get(W);fe.shadowIntensity=ae.intensity,fe.shadowBias=ae.bias,fe.shadowNormalBias=ae.normalBias,fe.shadowRadius=ae.radius,fe.shadowMapSize=ae.mapSize,n.directionalShadow[v]=fe,n.directionalShadowMap[v]=j,n.directionalShadowMatrix[v]=W.shadow.matrix,I++}n.directional[v]=ce,v++}else if(W.isSpotLight){let ce=e.get(W);ce.position.setFromMatrixPosition(W.matrixWorld),ce.color.copy(Q).multiplyScalar(ie),ce.distance=X,ce.coneCos=Math.cos(W.angle),ce.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),ce.decay=W.decay,n.spot[E]=ce;let ae=W.shadow;if(W.map&&(n.spotLightMap[T]=W.map,T++,ae.updateMatrices(W),W.castShadow&&z++),n.spotLightMatrix[E]=ae.matrix,W.castShadow){let fe=t.get(W);fe.shadowIntensity=ae.intensity,fe.shadowBias=ae.bias,fe.shadowNormalBias=ae.normalBias,fe.shadowRadius=ae.radius,fe.shadowMapSize=ae.mapSize,n.spotShadow[E]=fe,n.spotShadowMap[E]=j,S++}E++}else if(W.isRectAreaLight){let ce=e.get(W);ce.color.copy(Q).multiplyScalar(ie),ce.halfWidth.set(W.width*.5,0,0),ce.halfHeight.set(0,W.height*.5,0),n.rectArea[R]=ce,R++}else if(W.isPointLight){let ce=e.get(W);if(ce.color.copy(W.color).multiplyScalar(W.intensity),ce.distance=W.distance,ce.decay=W.decay,W.castShadow){let ae=W.shadow,fe=t.get(W);fe.shadowIntensity=ae.intensity,fe.shadowBias=ae.bias,fe.shadowNormalBias=ae.normalBias,fe.shadowRadius=ae.radius,fe.shadowMapSize=ae.mapSize,fe.shadowCameraNear=ae.camera.near,fe.shadowCameraFar=ae.camera.far,n.pointShadow[y]=fe,n.pointShadowMap[y]=j,n.pointShadowMatrix[y]=W.shadow.matrix,C++}n.point[y]=ce,y++}else if(W.isHemisphereLight){let ce=e.get(W);ce.skyColor.copy(W.color).multiplyScalar(ie),ce.groundColor.copy(W.groundColor).multiplyScalar(ie),n.hemi[M]=ce,M++}}R>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=m;let k=n.hash;(k.sunLength!==g||k.directionalLength!==v||k.pointLength!==y||k.spotLength!==E||k.rectAreaLength!==R||k.hemiLength!==M||k.numSunShadows!==_||k.numDirectionalShadows!==I||k.numPointShadows!==C||k.numSpotShadows!==S||k.numSpotMaps!==T)&&(n.sun.length=g,n.directional.length=v,n.spot.length=E,n.rectArea.length=R,n.point.length=y,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+T-z,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=z,k.sunLength=g,k.directionalLength=v,k.pointLength=y,k.spotLength=E,k.rectAreaLength=R,k.hemiLength=M,k.numSunShadows=_,k.numDirectionalShadows=I,k.numPointShadows=C,k.numSpotShadows=S,k.numSpotMaps=T,n.version=KE++)}function c(u,d){let f=0,m=0,g=0,_=0,w=0,v=0,y=d.matrixWorldInverse;for(let E=0,R=u.length;E<R;E++){let M=u[E];if(M.isSunLight){let I=n.sun[f];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(y),f++}else if(M.isDirectionalLight){let I=n.directional[m];I.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(i),I.direction.transformDirection(y),m++}else if(M.isSpotLight){let I=n.spot[_];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(y),I.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(i),I.direction.transformDirection(y),_++}else if(M.isRectAreaLight){let I=n.rectArea[w];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(y),a.identity(),r.copy(M.matrixWorld),r.premultiply(y),a.extractRotation(r),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),w++}else if(M.isPointLight){let I=n.point[g];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(y),g++}else if(M.isHemisphereLight){let I=n.hemi[v];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(y),v++}}}return{setup:l,setupView:c,state:n}}function Bg(s){let e=new YE(s),t=[],n=[],i=[];function r(f){d.camera=f,t.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):t.push(f)}function l(f){n.push(f)}function c(){e.setup(t),i.sort((f,m)=>f.priority-m.priority||f.id-m.id)}function u(f){e.setupView(t,f)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:l}}function JE(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),l;return a===void 0?(l=new Bg(s),e.set(i,[l])):r>=a.length?(l=new Bg(s),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var ZE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,e3=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],t3=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],zg=new vt,yl=new V,Id=new V;function n3(s,e,t){let n=new Ws,i=new Ue,r=new Ue,a=new Ut,l=new f0,c=new p0,u={},d=t.maxTextureSize,f={[ji]:Mn,[Mn]:ji,[An]:An},m=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:ZE,fragmentShader:QE}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let _=new Kt;_.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new _t(_,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let y=this.type;this.render=function(C,S,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||C.length===0)return;this.type===Im&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let z=s.getRenderTarget(),k=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Pr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let W=y!==this.type;W&&S.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(ie=>ie.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,ie=C.length;Q<ie;Q++){let X=C[Q],j=X.shadow;if(j===void 0){lt("WebGLShadowMap:",X,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);let ce=j.getFrameExtents();i.multiply(ce),r.copy(j.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/ce.x),i.x=r.x*ce.x,j.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/ce.y),i.y=r.y*ce.y,j.mapSize.y=r.y));let ae=s.state.buffers.depth.getReversed();if(j.camera._reversedDepth=ae,j.map===null||W===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Ba){if(X.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Kn(i.x,i.y,{format:Ks,type:Si,minFilter:gn,magFilter:gn,generateMipmaps:!1}),j.map.texture.name=X.name+".shadowMap",j.map.depthTexture=new gs(i.x,i.y,Rn),j.map.depthTexture.name=X.name+".shadowMapDepth",j.map.depthTexture.format=Bi,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Jt,j.map.depthTexture.magFilter=Jt}else X.isPointLight?(j.map=new wl(i.x),j.map.depthTexture=new Vo(i.x,wi)):(j.map=new Kn(i.x,i.y),j.map.depthTexture=new gs(i.x,i.y,wi)),j.map.depthTexture.name=X.name+".shadowMap",j.map.depthTexture.format=Bi,this.type===Es?(j.map.depthTexture.compareFunction=ae?bd:_d,j.map.depthTexture.minFilter=gn,j.map.depthTexture.magFilter=gn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Jt,j.map.depthTexture.magFilter=Jt);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==i.x||j.map.height!==i.y)&&j.map.setSize(i.x,i.y);let fe=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();X.isPointLight!==!0&&j.updateMatrices(X,T);let q=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:T.layers;for(let pe=0;pe<fe;pe++){let Te=j.getCamera(pe);if(X.isPointLight){let te=j.camera,xe=j.matrix,Re=X.distance||te.far;Re!==te.far&&(te.far=Re,te.updateProjectionMatrix()),yl.setFromMatrixPosition(X.matrixWorld),te.position.copy(yl),Id.copy(te.position),Id.add(e3[pe]),te.up.copy(t3[pe]),te.lookAt(Id),te.updateMatrixWorld(),xe.makeTranslation(-yl.x,-yl.y,-yl.z),zg.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),j._frustum.setFromProjectionMatrix(zg,te.coordinateSystem,te.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)s.setRenderTarget(j.map,pe),s.clear();else{pe===0&&(s.setRenderTarget(j.map),s.clear());let te=j.getViewport(pe);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),O.viewport(a)}n=j.getFrustum(pe),M(S,T,Te,X,q,this.type)}j.isPointLightShadow!==!0&&this.type===Ba&&E(j,T),j.needsUpdate=!1}y=this.type,v.needsUpdate=!1,s.setRenderTarget(z,k,G)};function E(C,S){let T=e.update(w);m.defines.VSM_SAMPLES!==C.blurSamples&&(m.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null?C.mapPass=new Kn(i.x,i.y,{format:Ks,type:Si}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),m.uniforms.shadow_pass.value=C.map.depthTexture,m.uniforms.resolution.value.set(C.map.width,C.map.height),m.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(S,null,T,m,w,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value.set(C.map.width,C.map.height),g.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(S,null,T,g,w,null)}function R(C,S,T,z){let k=null,G=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(G!==void 0)k=G;else if(k=T.isPointLight===!0?c:l,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let O=k.uuid,W=S.uuid,Q=u[O];Q===void 0&&(Q={},u[O]=Q);let ie=Q[W];ie===void 0&&(ie=k.clone(),Q[W]=ie,S.addEventListener("dispose",I)),k=ie}if(k.visible=S.visible,k.wireframe=S.wireframe,z===Ba?k.side=S.shadowSide!==null?S.shadowSide:S.side:k.side=S.shadowSide!==null?S.shadowSide:f[S.side],k.alphaMap=S.alphaMap,k.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,k.map=S.map,k.clipShadows=S.clipShadows,k.clippingPlanes=S.clippingPlanes,k.clipIntersection=S.clipIntersection,k.displacementMap=S.displacementMap,k.displacementScale=S.displacementScale,k.displacementBias=S.displacementBias,k.wireframeLinewidth=S.wireframeLinewidth,k.linewidth=S.linewidth,T.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let O=s.properties.get(k);O.light=T}return k}function M(C,S,T,z,k,G){if(C.visible===!1)return;if(C.layers.test(k)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&G===Ba)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let Q=e.update(C),ie=C.material;if(Array.isArray(ie)){let X=Q.groups;for(let j=0,ce=X.length;j<ce;j++){let ae=X[j],fe=ie[ae.materialIndex];if(fe&&fe.visible){let q=R(C,fe,z,G);C.onBeforeShadow(s,C,S,T,Q,q,ae),s.renderBufferDirect(T,null,Q,q,C,ae),C.onAfterShadow(s,C,S,T,Q,q,ae)}}}else if(ie.visible){let X=R(C,ie,z,G);C.onBeforeShadow(s,C,S,T,Q,X,null),s.renderBufferDirect(T,null,Q,X,C,null),C.onAfterShadow(s,C,S,T,Q,X,null)}}let W=C.children;for(let Q=0,ie=W.length;Q<ie;Q++)M(W[Q],S,T,z,k,G)}function I(C){C.target.removeEventListener("dispose",I);for(let T in u){let z=u[T],k=C.target.uuid;k in z&&(z[k].dispose(),delete z[k])}}}function i3(s,e){function t(){let H=!1,se=new Ut,Me=null,$=new Ut(0,0,0,0);return{setMask:function(ee){Me!==ee&&!H&&(s.colorMask(ee,ee,ee,ee),Me=ee)},setLocked:function(ee){H=ee},setClear:function(ee,Ge,it,Ce,ft){ft===!0&&(ee*=Ce,Ge*=Ce,it*=Ce),se.set(ee,Ge,it,Ce),$.equals(se)===!1&&(s.clearColor(ee,Ge,it,Ce),$.copy(se))},reset:function(){H=!1,Me=null,$.set(-1,0,0,0)}}}function n(){let H=!1,se=!1,Me=null,$=null,ee=null;return{setReversed:function(Ge){if(se!==Ge){let it=e.get("EXT_clip_control");Ge?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT),se=Ge;let Ce=ee;ee=null,this.setClear(Ce)}},getReversed:function(){return se},setTest:function(Ge){Ge?Ie(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(Ge){Me!==Ge&&!H&&(s.depthMask(Ge),Me=Ge)},setFunc:function(Ge){if(se&&(Ge=ug[Ge]),$!==Ge){switch(Ge){case jc:s.depthFunc(s.NEVER);break;case Xc:s.depthFunc(s.ALWAYS);break;case Kc:s.depthFunc(s.LESS);break;case ba:s.depthFunc(s.LEQUAL);break;case $c:s.depthFunc(s.EQUAL);break;case Yc:s.depthFunc(s.GEQUAL);break;case Jc:s.depthFunc(s.GREATER);break;case Zc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}$=Ge}},setLocked:function(Ge){H=Ge},setClear:function(Ge){ee!==Ge&&(ee=Ge,se&&(Ge=1-Ge),s.clearDepth(Ge))},reset:function(){H=!1,Me=null,$=null,ee=null,se=!1}}}function i(){let H=!1,se=null,Me=null,$=null,ee=null,Ge=null,it=null,Ce=null,ft=null;return{setTest:function(ot){H||(ot?Ie(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(ot){se!==ot&&!H&&(s.stencilMask(ot),se=ot)},setFunc:function(ot,qe,wt){(Me!==ot||$!==qe||ee!==wt)&&(s.stencilFunc(ot,qe,wt),Me=ot,$=qe,ee=wt)},setOp:function(ot,qe,wt){(Ge!==ot||it!==qe||Ce!==wt)&&(s.stencilOp(ot,qe,wt),Ge=ot,it=qe,Ce=wt)},setLocked:function(ot){H=ot},setClear:function(ot){ft!==ot&&(s.clearStencil(ot),ft=ot)},reset:function(){H=!1,se=null,Me=null,$=null,ee=null,Ge=null,it=null,Ce=null,ft=null}}}let r=new t,a=new n,l=new i,c={},u=new WeakMap,d={},f={},m={},g=new WeakMap,_=[],w=null,v=!1,y=null,E=null,R=null,M=null,I=null,C=null,S=null,T=new ct(0,0,0),z=0,k=!1,G=null,O=null,W=null,Q=null,ie=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ce=0,ae=s.getParameter(s.VERSION);ae.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(ae)[1]),j=ce>=1):ae.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),j=ce>=2);let fe=null,q={},pe=s.getParameter(s.SCISSOR_BOX),Te=s.getParameter(s.VIEWPORT),te=new Ut().fromArray(pe),xe=new Ut().fromArray(Te);function Re(H,se,Me,$){let ee=new Uint8Array(4),Ge=s.createTexture();s.bindTexture(H,Ge),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let it=0;it<Me;it++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(se,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,ee):s.texImage2D(se+it,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ee);return Ge}let We={};We[s.TEXTURE_2D]=Re(s.TEXTURE_2D,s.TEXTURE_2D,1),We[s.TEXTURE_CUBE_MAP]=Re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[s.TEXTURE_2D_ARRAY]=Re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),We[s.TEXTURE_3D]=Re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Ie(s.DEPTH_TEST),a.setFunc(ba),Fe(!1),$e(Ju),Ie(s.CULL_FACE),ge(Pr);function Ie(H){d[H]!==!0&&(s.enable(H),d[H]=!0)}function Le(H){d[H]!==!1&&(s.disable(H),d[H]=!1)}function et(H,se){return H===s.FRAMEBUFFER?m[s.DRAW_FRAMEBUFFER]===se&&m[s.READ_FRAMEBUFFER]===se?!1:(s.bindFramebuffer(s.FRAMEBUFFER,se),m[s.DRAW_FRAMEBUFFER]=se,m[s.READ_FRAMEBUFFER]=se,!0):m[H]===se?!1:(s.bindFramebuffer(H,se),m[H]=se,!0)}function he(H){return H===s.FRAMEBUFFER&&(H=s.DRAW_FRAMEBUFFER),m[H]||null}function Pe(H,se){let Me=_,$=!1;if(H){Me=g.get(se),Me===void 0&&(Me=[],g.set(se,Me));let ee=H.textures;if(Me.length!==ee.length||Me[0]!==s.COLOR_ATTACHMENT0){for(let Ge=0,it=ee.length;Ge<it;Ge++)Me[Ge]=s.COLOR_ATTACHMENT0+Ge;Me.length=ee.length,$=!0}}else Me[0]!==s.BACK&&(Me[0]=s.BACK,$=!0);$&&s.drawBuffers(Me)}function dt(H){return w!==H?(s.useProgram(H),w=H,!0):!1}let de={[Ir]:s.FUNC_ADD,[Fm]:s.FUNC_SUBTRACT,[Dm]:s.FUNC_REVERSE_SUBTRACT};de[Nm]=s.MIN,de[km]=s.MAX;let ne={[Om]:s.ZERO,[Um]:s.ONE,[Bm]:s.SRC_COLOR,[ed]:s.SRC_ALPHA,[qm]:s.SRC_ALPHA_SATURATE,[Vm]:s.DST_COLOR,[Gm]:s.DST_ALPHA,[zm]:s.ONE_MINUS_SRC_COLOR,[td]:s.ONE_MINUS_SRC_ALPHA,[Wm]:s.ONE_MINUS_DST_COLOR,[Hm]:s.ONE_MINUS_DST_ALPHA,[jm]:s.CONSTANT_COLOR,[Xm]:s.ONE_MINUS_CONSTANT_COLOR,[Km]:s.CONSTANT_ALPHA,[$m]:s.ONE_MINUS_CONSTANT_ALPHA};function ge(H,se,Me,$,ee,Ge,it,Ce,ft,ot){if(H===Pr){v===!0&&(Le(s.BLEND),v=!1);return}if(v===!1&&(Ie(s.BLEND),v=!0),H!==Lm){if(H!==y||ot!==k){if((E!==Ir||I!==Ir)&&(s.blendEquation(s.FUNC_ADD),E=Ir,I=Ir),ot)switch(H){case za:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ll:s.blendFunc(s.ONE,s.ONE);break;case Zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:gt("WebGLState: Invalid blending: ",H);break}else switch(H){case za:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ll:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Zu:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qu:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",H);break}R=null,M=null,C=null,S=null,T.set(0,0,0),z=0,y=H,k=ot}return}ee=ee||se,Ge=Ge||Me,it=it||$,(se!==E||ee!==I)&&(s.blendEquationSeparate(de[se],de[ee]),E=se,I=ee),(Me!==R||$!==M||Ge!==C||it!==S)&&(s.blendFuncSeparate(ne[Me],ne[$],ne[Ge],ne[it]),R=Me,M=$,C=Ge,S=it),(Ce.equals(T)===!1||ft!==z)&&(s.blendColor(Ce.r,Ce.g,Ce.b,ft),T.copy(Ce),z=ft),y=H,k=!1}function Ae(H,se){H.side===An?Le(s.CULL_FACE):Ie(s.CULL_FACE);let Me=H.side===Mn;se&&(Me=!Me),Fe(Me),H.blending===za&&H.transparent===!1?ge(Pr):ge(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let $=H.stencilWrite;l.setTest($),$&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),yt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Ie(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(H){G!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),G=H)}function $e(H){H!==Cm?(Ie(s.CULL_FACE),H!==O&&(H===Ju?s.cullFace(s.BACK):H===Pm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),O=H}function Qe(H){H!==W&&(j&&s.lineWidth(H),W=H)}function yt(H,se,Me){H?(Ie(s.POLYGON_OFFSET_FILL),(Q!==se||ie!==Me)&&(Q=se,ie=Me,a.getReversed()&&(se=-se,Me=-Me),s.polygonOffset(se,Me))):Le(s.POLYGON_OFFSET_FILL)}function bt(H){H?Ie(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function Mt(H){H===void 0&&(H=s.TEXTURE0+X-1),fe!==H&&(s.activeTexture(H),fe=H)}function K(H,se,Me){Me===void 0&&(fe===null?Me=s.TEXTURE0+X-1:Me=fe);let $=q[Me];$===void 0&&($={type:void 0,texture:void 0},q[Me]=$),($.type!==H||$.texture!==se)&&(fe!==Me&&(s.activeTexture(Me),fe=Me),s.bindTexture(H,se||We[H]),$.type=H,$.texture=se)}function zt(){let H=q[fe];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ee(){try{s.compressedTexImage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function Ke(){try{s.compressedTexImage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function Se(){try{s.texSubImage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function at(){try{s.texSubImage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function Ye(){try{s.compressedTexSubImage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function tt(){try{s.compressedTexSubImage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function U(){try{s.texStorage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function F(){try{s.texStorage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function oe(){try{s.texImage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function Ne(){try{s.texImage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function we(H){return f[H]!==void 0?f[H]:s.getParameter(H)}function Ve(H,se){f[H]!==se&&(s.pixelStorei(H,se),f[H]=se)}function Be(H){te.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),te.copy(H))}function _e(H){xe.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),xe.copy(H))}function be(H,se){let Me=u.get(se);Me===void 0&&(Me=new WeakMap,u.set(se,Me));let $=Me.get(H);$===void 0&&($=s.getUniformBlockIndex(se,H.name),s.uniformBlockBinding(se,$,$),Me.set(H,$))}function He(H,se,Me){let ee=u.get(se).get(H);c[ee]!==Me&&(s.bindBufferBase(s.UNIFORM_BUFFER,ee,Me),c[ee]=Me)}function ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),d={},f={},fe=null,q={},m={},c={},g=new WeakMap,_=[],w=null,v=!1,y=null,E=null,R=null,M=null,I=null,C=null,S=null,T=new ct(0,0,0),z=0,k=!1,G=null,O=null,W=null,Q=null,ie=null,te.set(0,0,s.canvas.width,s.canvas.height),xe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Ie,disable:Le,bindFramebuffer:et,getBoundFramebuffer:he,drawBuffers:Pe,useProgram:dt,setBlending:ge,setMaterial:Ae,setFlipSided:Fe,setCullFace:$e,setLineWidth:Qe,setPolygonOffset:yt,setScissorTest:bt,activeTexture:Mt,bindTexture:K,unbindTexture:zt,compressedTexImage2D:Ee,compressedTexImage3D:Ke,texImage2D:oe,texImage3D:Ne,pixelStorei:Ve,getParameter:we,updateUBOMapping:be,uniformBlockBinding:He,texStorage2D:U,texStorage3D:F,texSubImage2D:Se,texSubImage3D:at,compressedTexSubImage2D:Ye,compressedTexSubImage3D:tt,scissor:Be,viewport:_e,reset:ze}}function s3(s,e,t,n,i,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ue,d=new WeakMap,f=new Set,m,g=new WeakMap,_=new Set,w=new FinalizationRegistry(U=>_.delete(U)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,F){return v?new OffscreenCanvas(U,F):xa("canvas")}function E(U,F,oe){let Ne=1,we=tt(U);if((we.width>oe||we.height>oe)&&(Ne=oe/Math.max(we.width,we.height)),Ne<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Ve=Math.floor(Ne*we.width),Be=Math.floor(Ne*we.height);m===void 0&&(m=y(Ve,Be));let _e=F?y(Ve,Be):m;return _e.width=Ve,_e.height=Be,_e.getContext("2d").drawImage(U,0,0,Ve,Be),lt("WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+Ve+"x"+Be+")."),_e}else return"data"in U&&lt("WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),U;return U}function R(U){return U.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function M(U){s.generateMipmap(U)}function I(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(U,F,oe,Ne,we,Ve=!1){if(U!==null){if(s[U]!==void 0)return s[U];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Be;Ne&&(Be=e.get("EXT_texture_norm16"),Be||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _e=F;if(F===s.RED&&(oe===s.FLOAT&&(_e=s.R32F),oe===s.HALF_FLOAT&&(_e=s.R16F),oe===s.UNSIGNED_BYTE&&(_e=s.R8),oe===s.UNSIGNED_SHORT&&Be&&(_e=Be.R16_EXT),oe===s.SHORT&&Be&&(_e=Be.R16_SNORM_EXT)),F===s.RED_INTEGER&&(oe===s.UNSIGNED_BYTE&&(_e=s.R8UI),oe===s.UNSIGNED_SHORT&&(_e=s.R16UI),oe===s.UNSIGNED_INT&&(_e=s.R32UI),oe===s.BYTE&&(_e=s.R8I),oe===s.SHORT&&(_e=s.R16I),oe===s.INT&&(_e=s.R32I)),F===s.RG&&(oe===s.FLOAT&&(_e=s.RG32F),oe===s.HALF_FLOAT&&(_e=s.RG16F),oe===s.UNSIGNED_BYTE&&(_e=s.RG8),oe===s.UNSIGNED_SHORT&&Be&&(_e=Be.RG16_EXT),oe===s.SHORT&&Be&&(_e=Be.RG16_SNORM_EXT)),F===s.RG_INTEGER&&(oe===s.UNSIGNED_BYTE&&(_e=s.RG8UI),oe===s.UNSIGNED_SHORT&&(_e=s.RG16UI),oe===s.UNSIGNED_INT&&(_e=s.RG32UI),oe===s.BYTE&&(_e=s.RG8I),oe===s.SHORT&&(_e=s.RG16I),oe===s.INT&&(_e=s.RG32I)),F===s.RGB_INTEGER&&(oe===s.UNSIGNED_BYTE&&(_e=s.RGB8UI),oe===s.UNSIGNED_SHORT&&(_e=s.RGB16UI),oe===s.UNSIGNED_INT&&(_e=s.RGB32UI),oe===s.BYTE&&(_e=s.RGB8I),oe===s.SHORT&&(_e=s.RGB16I),oe===s.INT&&(_e=s.RGB32I)),F===s.RGBA_INTEGER&&(oe===s.UNSIGNED_BYTE&&(_e=s.RGBA8UI),oe===s.UNSIGNED_SHORT&&(_e=s.RGBA16UI),oe===s.UNSIGNED_INT&&(_e=s.RGBA32UI),oe===s.BYTE&&(_e=s.RGBA8I),oe===s.SHORT&&(_e=s.RGBA16I),oe===s.INT&&(_e=s.RGBA32I)),F===s.RGB&&(oe===s.UNSIGNED_SHORT&&Be&&(_e=Be.RGB16_EXT),oe===s.SHORT&&Be&&(_e=Be.RGB16_SNORM_EXT),oe===s.UNSIGNED_INT_5_9_9_9_REV&&(_e=s.RGB9_E5),oe===s.UNSIGNED_INT_10F_11F_11F_REV&&(_e=s.R11F_G11F_B10F)),F===s.RGBA){let be=Ve?Fo:Pt.getTransfer(we);oe===s.FLOAT&&(_e=s.RGBA32F),oe===s.HALF_FLOAT&&(_e=s.RGBA16F),oe===s.UNSIGNED_BYTE&&(_e=be===qt?s.SRGB8_ALPHA8:s.RGBA8),oe===s.UNSIGNED_SHORT&&Be&&(_e=Be.RGBA16_EXT),oe===s.SHORT&&Be&&(_e=Be.RGBA16_SNORM_EXT),oe===s.UNSIGNED_SHORT_4_4_4_4&&(_e=s.RGBA4),oe===s.UNSIGNED_SHORT_5_5_5_1&&(_e=s.RGB5_A1)}return(_e===s.R16F||_e===s.R32F||_e===s.RG16F||_e===s.RG32F||_e===s.RGBA16F||_e===s.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function S(U,F){let oe;return U?F===null||F===wi||F===Lr?oe=s.DEPTH24_STENCIL8:F===Rn?oe=s.DEPTH32F_STENCIL8:F===Ha&&(oe=s.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===wi||F===Lr?oe=s.DEPTH_COMPONENT24:F===Rn?oe=s.DEPTH_COMPONENT32F:F===Ha&&(oe=s.DEPTH_COMPONENT16),oe}function T(U,F){return R(U)===!0||U.isFramebufferTexture&&U.minFilter!==Jt&&U.minFilter!==gn?Math.log2(Math.max(F.width,F.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?F.mipmaps.length:1}function z(U){let F=new WeakRef(U);n.get(U).__ref=F,_.add(F),w.register(U,F,F)}function k(U){let F=n.get(U).__ref;F!==void 0&&(_.delete(F),w.unregister(F))}function G(U){W(U.target)}function O(U){Q(U.target)}function W(U){U.removeEventListener("dispose",G),k(U),X(U),U.isVideoTexture&&d.delete(U),U.isHTMLTexture&&f.delete(U)}function Q(U){U.removeEventListener("dispose",O),k(U),ce(U)}function ie(){for(let U of _){let F=U.deref();F!==void 0&&(F.isRenderTarget===!0?Q(F):W(F))}_.clear(),f.clear()}function X(U){let F=n.get(U);if(F.__webglInit===void 0)return;let oe=U.source,Ne=g.get(oe);if(Ne){let we=Ne[F.__cacheKey];we.usedTimes--,we.usedTimes===0&&j(U),Object.keys(Ne).length===0&&g.delete(oe)}n.remove(U)}function j(U){let F=n.get(U);s.deleteTexture(F.__webglTexture);let oe=U.source,Ne=g.get(oe);delete Ne[F.__cacheKey],a.memory.textures--}function ce(U){let F=n.get(U);F.__depthDisposeCallback&&F.__depthDisposeCallback();let oe=U.depthTexture;if(oe&&oe.renderTarget===U&&W(oe),U.isWebGLCubeRenderTarget)for(let we=0;we<6;we++){if(Array.isArray(F.__webglFramebuffer[we]))for(let Ve=0;Ve<F.__webglFramebuffer[we].length;Ve++)s.deleteFramebuffer(F.__webglFramebuffer[we][Ve]);else s.deleteFramebuffer(F.__webglFramebuffer[we]);F.__webglDepthbuffer&&s.deleteRenderbuffer(F.__webglDepthbuffer[we])}else{if(Array.isArray(F.__webglFramebuffer))for(let we=0;we<F.__webglFramebuffer.length;we++)s.deleteFramebuffer(F.__webglFramebuffer[we]);else s.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&s.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&s.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let we=0;we<F.__webglColorRenderbuffer.length;we++)F.__webglColorRenderbuffer[we]&&s.deleteRenderbuffer(F.__webglColorRenderbuffer[we]);F.__webglDepthRenderbuffer&&s.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let Ne=U.textures;for(let we=0,Ve=Ne.length;we<Ve;we++){let Be=n.get(Ne[we]);Be.__webglTexture&&(s.deleteTexture(Be.__webglTexture),a.memory.textures--),n.remove(Ne[we])}n.remove(U)}let ae=0;function fe(){ae=0}function q(){return ae}function pe(U){ae=U}function Te(){let U=ae;return U>=i.maxTextures&&lt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+i.maxTextures),ae+=1,U}function te(U){let F=[];return F.push(U.wrapS),F.push(U.wrapT),F.push(U.wrapR||0),F.push(U.magFilter),F.push(U.minFilter),F.push(U.anisotropy),F.push(U.internalFormat),F.push(U.format),F.push(U.type),F.push(U.generateMipmaps),F.push(U.mipmapsAutoUpdate),F.push(U.premultiplyAlpha),F.push(U.flipY),F.push(U.unpackAlignment),F.push(U.colorSpace),F.join()}function xe(U,F){let oe=n.get(U);if(U.isVideoTexture&&at(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&oe.__version!==U.version){let Ne=U.image;if(Ne===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ne.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(oe,U,F);return}}else U.isExternalTexture&&(oe.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,oe.__webglTexture,s.TEXTURE0+F)}function Re(U,F){let oe=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&oe.__version!==U.version){ge(oe,U,F);return}else U.isExternalTexture&&(oe.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,oe.__webglTexture,s.TEXTURE0+F)}function We(U,F){let oe=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&oe.__version!==U.version){ge(oe,U,F);return}t.bindTexture(s.TEXTURE_3D,oe.__webglTexture,s.TEXTURE0+F)}function Ie(U,F){let oe=n.get(U);if(U.version>0&&oe.__version!==U.version){Ae(oe,U,F);return}t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture,s.TEXTURE0+F)}let Le={[Hs]:s.REPEAT,[si]:s.CLAMP_TO_EDGE,[va]:s.MIRRORED_REPEAT},et={[Jt]:s.NEAREST,[Ga]:s.NEAREST_MIPMAP_NEAREST,[ul]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[S0]:s.LINEAR_MIPMAP_NEAREST,[Ki]:s.LINEAR_MIPMAP_LINEAR},he={[ig]:s.NEVER,[vd]:s.ALWAYS,[sg]:s.LESS,[_d]:s.LEQUAL,[rg]:s.EQUAL,[bd]:s.GEQUAL,[ag]:s.GREATER,[og]:s.NOTEQUAL};function Pe(U,F){let oe=F.magFilter,Ne=F.minFilter;if(F.type===Rn&&F.format!==Bi&&F.format!==$i&&e.has("OES_texture_float_linear")===!1&&((oe!==Jt||Ne!==Jt&&Ne!==Ga)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),oe=Jt,Ne=Ne!==Jt&&Ne!==gn&&F.mipmaps.length>0?Ga:Jt),s.texParameteri(U,s.TEXTURE_WRAP_S,Le[F.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,Le[F.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,Le[F.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,et[oe]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,et[Ne]),F.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,he[F.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===Jt||F.minFilter!==ul&&F.minFilter!==Ki||F.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||n.get(F).__currentAnisotropy){let we=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,we.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,i.getMaxAnisotropy())),n.get(F).__currentAnisotropy=F.anisotropy}}}function dt(U,F){let oe=!1;U.__webglInit===void 0&&(U.__webglInit=!0,F.addEventListener("dispose",G),z(F));let Ne=F.source,we=g.get(Ne);we===void 0&&(we={},g.set(Ne,we));let Ve=te(F);if(Ve!==U.__cacheKey){we[Ve]===void 0&&(we[Ve]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,oe=!0),we[Ve].usedTimes++;let Be=we[U.__cacheKey];Be!==void 0&&(we[U.__cacheKey].usedTimes--,Be.usedTimes===0&&j(F)),U.__cacheKey=Ve,U.__webglTexture=we[Ve].texture}return oe}function de(U,F,oe){return Math.floor(Math.floor(U/oe)/F)}function ne(U,F,oe,Ne){let Ve=U.updateRanges;if(Ve.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,F.width,F.height,oe,Ne,F.data);else{Ve.sort((ze,H)=>ze.start-H.start);let Be=0;for(let ze=1;ze<Ve.length;ze++){let H=Ve[Be],se=Ve[ze],Me=H.start+H.count,$=de(se.start,F.width,4),ee=de(H.start,F.width,4);se.start<=Me+1&&$===ee&&de(se.start+se.count-1,F.width,4)===$?H.count=Math.max(H.count,se.start+se.count-H.start):(++Be,Ve[Be]=se)}Ve.length=Be+1;let _e=t.getParameter(s.UNPACK_ROW_LENGTH),be=t.getParameter(s.UNPACK_SKIP_PIXELS),He=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,F.width);for(let ze=0,H=Ve.length;ze<H;ze++){let se=Ve[ze],Me=Math.floor(se.start/4),$=Math.ceil(se.count/4),ee=Me%F.width,Ge=Math.floor(Me/F.width),it=$,Ce=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(s.TEXTURE_2D,0,ee,Ge,it,Ce,oe,Ne,F.data)}U.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,_e),t.pixelStorei(s.UNPACK_SKIP_PIXELS,be),t.pixelStorei(s.UNPACK_SKIP_ROWS,He)}}function ge(U,F,oe){let Ne=s.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(Ne=s.TEXTURE_2D_ARRAY),F.isData3DTexture&&(Ne=s.TEXTURE_3D);let we=dt(U,F),Ve=F.source;t.bindTexture(Ne,U.__webglTexture,s.TEXTURE0+oe);let Be=n.get(Ve);if(Ve.version!==Be.__version||we===!0){if(t.activeTexture(s.TEXTURE0+oe),(typeof ImageBitmap<"u"&&F.image instanceof ImageBitmap)===!1){let Ce=Pt.getPrimaries(Pt.workingColorSpace),ft=F.colorSpace===Rs?null:Pt.getPrimaries(F.colorSpace),ot=F.colorSpace===Rs||Ce===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,F.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(s.UNPACK_ALIGNMENT,F.unpackAlignment);let be=E(F.image,!1,i.maxTextureSize);be=Ye(F,be);let He=r.convert(F.format,F.colorSpace),ze=r.convert(F.type),H=C(F.internalFormat,He,ze,F.normalized,F.colorSpace,F.isVideoTexture);Pe(Ne,F);let se,Me=F.mipmaps,$=F.isVideoTexture!==!0,ee=Be.__version===void 0||we===!0,Ge=Ve.dataReady,it=T(F,be);if(F.isDepthTexture)H=S(F.format===$i,F.type),ee&&($?t.texStorage2D(s.TEXTURE_2D,1,H,be.width,be.height):t.texImage2D(s.TEXTURE_2D,0,H,be.width,be.height,0,He,ze,null));else if(F.isDataTexture)if(Me.length>0){$&&ee&&t.texStorage2D(s.TEXTURE_2D,it,H,Me[0].width,Me[0].height);for(let Ce=0,ft=Me.length;Ce<ft;Ce++)se=Me[Ce],$?Ge&&t.texSubImage2D(s.TEXTURE_2D,Ce,0,0,se.width,se.height,He,ze,se.data):t.texImage2D(s.TEXTURE_2D,Ce,H,se.width,se.height,0,He,ze,se.data);F.generateMipmaps=!1}else $?(ee&&t.texStorage2D(s.TEXTURE_2D,it,H,be.width,be.height),Ge&&ne(F,be,He,ze)):t.texImage2D(s.TEXTURE_2D,0,H,be.width,be.height,0,He,ze,be.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){$&&ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,it,H,Me[0].width,Me[0].height,be.depth);for(let Ce=0,ft=Me.length;Ce<ft;Ce++)if(se=Me[Ce],F.format!==li)if(He!==null)if($){if(Ge)if(F.layerUpdates.size>0){let ot=Cd(se.width,se.height,F.format,F.type);for(let qe of F.layerUpdates){let wt=se.data.subarray(qe*ot/se.data.BYTES_PER_ELEMENT,(qe+1)*ot/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ce,0,0,qe,se.width,se.height,1,He,wt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ce,0,0,0,se.width,se.height,be.depth,He,se.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ce,H,se.width,se.height,be.depth,0,se.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Ge&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ce,0,0,0,se.width,se.height,be.depth,He,ze,se.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ce,H,se.width,se.height,be.depth,0,He,ze,se.data);F.layerUpdates.size>0&&F.clearLayerUpdates()}else{$&&ee&&t.texStorage2D(s.TEXTURE_2D,it,H,Me[0].width,Me[0].height);for(let Ce=0,ft=Me.length;Ce<ft;Ce++)se=Me[Ce],F.format!==li?He!==null?$?Ge&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ce,0,0,se.width,se.height,He,se.data):t.compressedTexImage2D(s.TEXTURE_2D,Ce,H,se.width,se.height,0,se.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Ge&&t.texSubImage2D(s.TEXTURE_2D,Ce,0,0,se.width,se.height,He,ze,se.data):t.texImage2D(s.TEXTURE_2D,Ce,H,se.width,se.height,0,He,ze,se.data)}else if(F.isDataArrayTexture)if($){if(ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,it,H,be.width,be.height,be.depth),Ge)if(F.layerUpdates.size>0){let Ce=Cd(be.width,be.height,F.format,F.type);for(let ft of F.layerUpdates){let ot=be.data.subarray(ft*Ce/be.data.BYTES_PER_ELEMENT,(ft+1)*Ce/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ft,be.width,be.height,1,He,ze,ot)}F.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,He,ze,be.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,H,be.width,be.height,be.depth,0,He,ze,be.data);else if(F.isData3DTexture)$?(ee&&t.texStorage3D(s.TEXTURE_3D,it,H,be.width,be.height,be.depth),Ge&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,He,ze,be.data)):t.texImage3D(s.TEXTURE_3D,0,H,be.width,be.height,be.depth,0,He,ze,be.data);else if(F.isFramebufferTexture){if(ee)if($)t.texStorage2D(s.TEXTURE_2D,it,H,be.width,be.height);else{let Ce=be.width,ft=be.height;for(let ot=0;ot<it;ot++)t.texImage2D(s.TEXTURE_2D,ot,H,Ce,ft,0,He,ze,null),Ce>>=1,ft>>=1}}else if(F.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let Ce=s.canvas;if(Ce.getAttribute("content")!=="drawable"&&Ce.setAttribute("content","drawable"),be.hasAttribute("drawable")||be.setAttribute("drawable",""),be.parentNode!==Ce){Ce.appendChild(be),f.add(F),Ce.onpaint=wt=>{let cn=wt.changedElements;for(let Wn of f)cn.includes(Wn.image)&&(Wn.needsUpdate=!0)},Ce.requestPaint();return}let ft;try{ft=Ce.getElementImageDefaultSize(be)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;Ce.requestPaint();return}let ot=Math.ceil(ft.width),qe=Math.ceil(ft.height);if(ot===0||qe===0)return;(ee||U.__width!==ot||U.__height!==qe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,ot,qe,0,s.RGBA,s.UNSIGNED_BYTE,null),U.__width=ot,U.__height=qe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,be,{width:ot,height:qe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Me.length>0){if($&&ee){let Ce=tt(Me[0]);t.texStorage2D(s.TEXTURE_2D,it,H,Ce.width,Ce.height)}for(let Ce=0,ft=Me.length;Ce<ft;Ce++)se=Me[Ce],$?Ge&&t.texSubImage2D(s.TEXTURE_2D,Ce,0,0,He,ze,se):t.texImage2D(s.TEXTURE_2D,Ce,H,He,ze,se);F.generateMipmaps=!1}else if($){if(ee){let Ce=tt(be);t.texStorage2D(s.TEXTURE_2D,it,H,Ce.width,Ce.height)}Ge&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,He,ze,be)}else t.texImage2D(s.TEXTURE_2D,0,H,He,ze,be);R(F)&&F.mipmapsAutoUpdate===!0&&M(Ne),Be.__version=Ve.version,F.onUpdate&&F.onUpdate(F)}U.__version=F.version}function Ae(U,F,oe){if(F.image.length!==6)return;let Ne=dt(U,F),we=F.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+oe);let Ve=n.get(we);if(we.version!==Ve.__version||Ne===!0){t.activeTexture(s.TEXTURE0+oe);let Be=Pt.getPrimaries(Pt.workingColorSpace),_e=F.colorSpace===Rs?null:Pt.getPrimaries(F.colorSpace),be=F.colorSpace===Rs||Be===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,F.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,F.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let He=F.isCompressedTexture||F.image[0].isCompressedTexture,ze=F.image[0]&&F.image[0].isDataTexture,H=[];for(let qe=0;qe<6;qe++)!He&&!ze?H[qe]=E(F.image[qe],!0,i.maxCubemapSize):H[qe]=ze?F.image[qe].image:F.image[qe],H[qe]=Ye(F,H[qe]);let se=H[0],Me=r.convert(F.format,F.colorSpace),$=r.convert(F.type),ee=C(F.internalFormat,Me,$,F.normalized,F.colorSpace),Ge=F.isVideoTexture!==!0,it=Ve.__version===void 0||Ne===!0,Ce=we.dataReady,ft=T(F,se);Pe(s.TEXTURE_CUBE_MAP,F);let ot;if(F.isDepthTexture){if(ee=S(F.format===$i,F.type),it)if(Ge)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ee,se.width,se.height);else for(let qe=0;qe<6;qe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,ee,se.width,se.height,0,Me,$,null)}else if(He){Ge&&it&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ft,ee,se.width,se.height);for(let qe=0;qe<6;qe++){ot=H[qe].mipmaps;for(let wt=0;wt<ot.length;wt++){let cn=ot[wt];F.format!==li?Me!==null?Ge?Ce&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,wt,0,0,cn.width,cn.height,Me,cn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,wt,ee,cn.width,cn.height,0,cn.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,wt,0,0,cn.width,cn.height,Me,$,cn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,wt,ee,cn.width,cn.height,0,Me,$,cn.data)}}}else{if(ot=F.mipmaps,Ge&&it){ot.length>0&&ft++;let qe=tt(H[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ft,ee,qe.width,qe.height)}for(let qe=0;qe<6;qe++)if(ze){Ge?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,H[qe].width,H[qe].height,Me,$,H[qe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,ee,H[qe].width,H[qe].height,0,Me,$,H[qe].data);for(let wt=0;wt<ot.length;wt++){let Wn=ot[wt].image[qe].image;Ge?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,wt+1,0,0,Wn.width,Wn.height,Me,$,Wn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,wt+1,ee,Wn.width,Wn.height,0,Me,$,Wn.data)}}else{Ge?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,Me,$,H[qe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,ee,Me,$,H[qe]);for(let wt=0;wt<ot.length;wt++){let cn=ot[wt];Ge?Ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,wt+1,0,0,Me,$,cn.image[qe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,wt+1,ee,Me,$,cn.image[qe])}}}R(F)&&F.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),Ve.__version=we.version,F.onUpdate&&F.onUpdate(F)}U.__version=F.version}function Fe(U,F,oe,Ne,we,Ve){let Be=r.convert(oe.format,oe.colorSpace),_e=r.convert(oe.type),be=C(oe.internalFormat,Be,_e,oe.normalized,oe.colorSpace),He=n.get(F),ze=n.get(oe);if(ze.__renderTarget=F,!He.__hasExternalTextures){let H=Math.max(1,F.width>>Ve),se=Math.max(1,F.height>>Ve);we===s.TEXTURE_3D||we===s.TEXTURE_2D_ARRAY?t.texImage3D(we,Ve,be,H,se,F.depth,0,Be,_e,null):t.texImage2D(we,Ve,be,H,se,0,Be,_e,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),Se(F)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,we,ze.__webglTexture,0,Ke(F)):(we===s.TEXTURE_2D||we>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Ne,we,ze.__webglTexture,Ve),t.bindFramebuffer(s.FRAMEBUFFER,null)}function $e(U,F,oe){if(s.bindRenderbuffer(s.RENDERBUFFER,U),F.depthBuffer){let Ne=F.depthTexture,we=Ne&&Ne.isDepthTexture?Ne.type:null,Ve=S(F.stencilBuffer,we),Be=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Se(F)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ke(F),Ve,F.width,F.height):oe?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke(F),Ve,F.width,F.height):s.renderbufferStorage(s.RENDERBUFFER,Ve,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Be,s.RENDERBUFFER,U)}else{let Ne=F.textures;for(let we=0;we<Ne.length;we++){let Ve=Ne[we],Be=r.convert(Ve.format,Ve.colorSpace),_e=r.convert(Ve.type),be=C(Ve.internalFormat,Be,_e,Ve.normalized,Ve.colorSpace);Se(F)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ke(F),be,F.width,F.height):oe?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke(F),be,F.width,F.height):s.renderbufferStorage(s.RENDERBUFFER,be,F.width,F.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Qe(U,F,oe){let Ne=F.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let we=n.get(F.depthTexture);we.__renderTarget=F;let Ve=Ne?F.depthTexture.image[0]:F.depthTexture.image;(!we.__webglTexture||Ve.width!==F.width||Ve.height!==F.height)&&(Ve.width=F.width,Ve.height=F.height,F.depthTexture.needsUpdate=!0),Ne?Ie(F.depthTexture,0):xe(F.depthTexture,0);let Be=we.__webglTexture,_e=Ke(F),be=Ne?s.TEXTURE_CUBE_MAP_POSITIVE_X+oe:s.TEXTURE_2D,He=F.depthTexture.format===$i?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(F.depthTexture.format===Bi)Se(F)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,He,be,Be,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,He,be,Be,0);else if(F.depthTexture.format===$i)Se(F)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,He,be,Be,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,He,be,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(U){let F=n.get(U),oe=U.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==U.depthTexture){let Ne=U.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),Ne){let we=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,Ne.removeEventListener("dispose",we)};Ne.addEventListener("dispose",we),F.__depthDisposeCallback=we}F.__boundDepthTexture=Ne}if(U.depthTexture&&!F.__autoAllocateDepthBuffer)if(oe)for(let Ne=0;Ne<6;Ne++)Qe(F.__webglFramebuffer[Ne],U,Ne);else U.texture.mipmaps.length>0?Qe(F.__webglFramebuffer[0],U,0):Qe(F.__webglFramebuffer,U,0);else if(oe){F.__webglDepthbuffer=[];for(let Ne=0;Ne<6;Ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,F.__webglFramebuffer[Ne]),F.__webglDepthbuffer[Ne]===void 0)F.__webglDepthbuffer[Ne]=s.createRenderbuffer(),$e(F.__webglDepthbuffer[Ne],U,!1);else{let we=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ve=F.__webglDepthbuffer[Ne];s.bindRenderbuffer(s.RENDERBUFFER,Ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,Ve)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=s.createRenderbuffer(),$e(F.__webglDepthbuffer,U,!1);else{let we=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ve=F.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,Ve)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(U,F,oe){let Ne=n.get(U);F!==void 0&&Fe(Ne.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),oe!==void 0&&yt(U)}function Mt(U){let F=U.texture,oe=n.get(U),Ne=n.get(F);U.addEventListener("dispose",O),z(U);let we=U.textures,Ve=U.isWebGLCubeRenderTarget===!0,Be=we.length>1;if(Be||(Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture()),Ne.__version=F.version,a.memory.textures++),Ve){oe.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(F.mipmaps.length>0){oe.__webglFramebuffer[_e]=[];for(let be=0;be<F.mipmaps.length;be++)oe.__webglFramebuffer[_e][be]=s.createFramebuffer()}else oe.__webglFramebuffer[_e]=s.createFramebuffer()}else{if(F.mipmaps.length>0){oe.__webglFramebuffer=[];for(let _e=0;_e<F.mipmaps.length;_e++)oe.__webglFramebuffer[_e]=s.createFramebuffer()}else oe.__webglFramebuffer=s.createFramebuffer();if(Be)for(let _e=0,be=we.length;_e<be;_e++){let He=n.get(we[_e]);He.__webglTexture===void 0&&(He.__webglTexture=s.createTexture(),a.memory.textures++)}if(U.samples>0&&Se(U)===!1){oe.__webglMultisampledFramebuffer=s.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let _e=0;_e<we.length;_e++){let be=we[_e];oe.__webglColorRenderbuffer[_e]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,oe.__webglColorRenderbuffer[_e]);let He=r.convert(be.format,be.colorSpace),ze=r.convert(be.type),H=C(be.internalFormat,He,ze,be.normalized,be.colorSpace,U.isXRRenderTarget===!0),se=Ke(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,se,H,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,oe.__webglColorRenderbuffer[_e])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(oe.__webglDepthRenderbuffer=s.createRenderbuffer(),$e(oe.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ve){t.bindTexture(s.TEXTURE_CUBE_MAP,Ne.__webglTexture),Pe(s.TEXTURE_CUBE_MAP,F);for(let _e=0;_e<6;_e++)if(F.mipmaps.length>0)for(let be=0;be<F.mipmaps.length;be++)Fe(oe.__webglFramebuffer[_e][be],U,F,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,be);else Fe(oe.__webglFramebuffer[_e],U,F,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);R(F)?M(s.TEXTURE_CUBE_MAP):F.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),t.unbindTexture()}else if(Be){for(let _e=0,be=we.length;_e<be;_e++){let He=we[_e],ze=n.get(He),H=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(H=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(H,ze.__webglTexture),Pe(H,He),Fe(oe.__webglFramebuffer,U,He,s.COLOR_ATTACHMENT0+_e,H,0),R(He)&&M(H)}t.unbindTexture()}else{let _e=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(_e=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(_e,Ne.__webglTexture),Pe(_e,F),F.mipmaps.length>0)for(let be=0;be<F.mipmaps.length;be++)Fe(oe.__webglFramebuffer[be],U,F,s.COLOR_ATTACHMENT0,_e,be);else Fe(oe.__webglFramebuffer,U,F,s.COLOR_ATTACHMENT0,_e,0);R(F)?M(_e):F.mipmaps.length>0&&s.texParameteri(_e,s.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&yt(U)}function K(U){let F=U.textures;for(let oe=0,Ne=F.length;oe<Ne;oe++){let we=F[oe];if(R(we)&&we.mipmapsAutoUpdate===!0){let Ve=I(U),Be=n.get(we).__webglTexture;t.bindTexture(Ve,Be),M(Ve),t.unbindTexture()}}}let zt=[];function Ee(U){if(U.samples>0){if(Se(U)===!1){let F=U.textures,oe=U.width,Ne=U.height,we=s.COLOR_BUFFER_BIT,Ve=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Be=n.get(U),_e=F.length>1;if(_e)for(let He=0;He<F.length;He++)t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let He=0;He<F.length;He++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(we|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(we|=s.STENCIL_BUFFER_BIT)),_e){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Be.__webglColorRenderbuffer[He]);let ze=n.get(F[He]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ze,0)}s.blitFramebuffer(0,0,oe,Ne,0,0,oe,Ne,we,s.NEAREST),c===!0&&(zt.length=0,zt.push(s.COLOR_ATTACHMENT0+He),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&zt.push(Ve),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_e)for(let He=0;He<F.length;He++){t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.RENDERBUFFER,Be.__webglColorRenderbuffer[He]);let ze=n.get(F[He]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.TEXTURE_2D,ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let F=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[F])}}}function Ke(U){return Math.min(i.maxSamples,U.samples)}function Se(U){let F=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function at(U){let F=a.render.frame;d.get(U)!==F&&(d.set(U,F),U.update())}function Ye(U,F){let oe=U.colorSpace,Ne=U.format,we=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||oe!==Dn&&oe!==Rs&&(Pt.getTransfer(oe)===qt?(Ne!==li||we!==Gn)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",oe)),F}function tt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(u.width=U.naturalWidth||U.width,u.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(u.width=U.displayWidth,u.height=U.displayHeight):(u.width=U.width,u.height=U.height),u}this.allocateTextureUnit=Te,this.resetTextureUnits=fe,this.getTextureUnits=q,this.setTextureUnits=pe,this.setTexture2D=xe,this.setTexture2DArray=Re,this.setTexture3D=We,this.setTextureCube=Ie,this.rebindTextures=bt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=Se,this.dispose=ie}function r3(s,e){function t(n,i=Rs){let r,a=Pt.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===E0)return s.UNSIGNED_SHORT_4_4_4_4;if(n===T0)return s.UNSIGNED_SHORT_5_5_5_1;if(n===dd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===fd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===hd)return s.BYTE;if(n===ud)return s.SHORT;if(n===Ha)return s.UNSIGNED_SHORT;if(n===M0)return s.INT;if(n===wi)return s.UNSIGNED_INT;if(n===Rn)return s.FLOAT;if(n===Si)return s.HALF_FLOAT;if(n===pd)return s.ALPHA;if(n===md)return s.RGB;if(n===li)return s.RGBA;if(n===Bi)return s.DEPTH_COMPONENT;if(n===$i)return s.DEPTH_STENCIL;if(n===A0)return s.RED;if(n===R0)return s.RED_INTEGER;if(n===Ks)return s.RG;if(n===C0)return s.RG_INTEGER;if(n===P0)return s.RGBA_INTEGER;if(n===dl||n===fl||n===pl||n===ml)if(a===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===I0||n===L0||n===F0||n===D0)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===I0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===L0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===F0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===D0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===N0||n===k0||n===O0||n===U0||n===B0||n===gl||n===z0)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===N0||n===k0)return a===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===O0)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===U0)return r.COMPRESSED_R11_EAC;if(n===B0)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gl)return r.COMPRESSED_RG11_EAC;if(n===z0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===G0||n===H0||n===V0||n===W0||n===q0||n===j0||n===X0||n===K0||n===$0||n===Y0||n===J0||n===Z0||n===Q0||n===eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===G0)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===H0)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===V0)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===W0)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===q0)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===j0)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===X0)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===K0)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$0)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Y0)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===J0)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Z0)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Q0)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eh)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===th||n===nh||n===ih)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===th)return a===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===rh||n===_l||n===ah)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var a3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jn({vertexShader:a3,fragmentShader:o3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zd=class extends zi{constructor(e,t){super();let n=this,i=null,r=1,a=null,l="local-floor",c=1,u=null,d=null,f=null,m=null,g=null,_=null,w=typeof XRWebGLBinding<"u",v=new Bd,y={},E=t.getContextAttributes(),R=null,M=null,I=[],C=[],S=new Ue,T=null,z=null,k=new rn;k.viewport=new Ut;let G=new rn;G.viewport=new Ut;let O=[k,G],W=new w0,Q=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let xe=I[te];return xe===void 0&&(xe=new Ea,I[te]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(te){let xe=I[te];return xe===void 0&&(xe=new Ea,I[te]=xe),xe.getGripSpace()},this.getHand=function(te){let xe=I[te];return xe===void 0&&(xe=new Ea,I[te]=xe),xe.getHandSpace()};function X(te){let xe=C.indexOf(te.inputSource);if(xe===-1)return;let Re=I[xe];Re!==void 0&&(Re.update(te.inputSource,te.frame,u||a),Re.dispatchEvent({type:te.type,data:te.inputSource}))}function j(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",ce);for(let te=0;te<I.length;te++){let xe=C[te];xe!==null&&(C[te]=null,I[te].disconnect(xe))}Q=null,ie=null,v.reset();for(let te in y)delete y[te];if(e.setRenderTarget(R),g=null,m=null,f=null,i=null,M=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),z!==null){let te=z.camera;te.fov=z.fov,te.zoom=z.zoom,te.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){l=te,n.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(te){u=te},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(te){if(i=te,i!==null){if(R=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",j),i.addEventListener("inputsourceschange",ce),E.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,We=null,Ie=null;E.depth&&(Ie=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=E.stencil?$i:Bi,We=E.stencil?Lr:wi);let Le={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};f=this.getBinding(),m=f.createProjectionLayer(Le),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),M=new Kn(m.textureWidth,m.textureHeight,{format:li,type:Gn,depthTexture:new gs(m.textureWidth,m.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Re={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(i,t,Re),i.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Kn(g.framebufferWidth,g.framebufferHeight,{format:li,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await i.requestReferenceSpace(l),Te.setContext(i),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ce(te){for(let xe=0;xe<te.removed.length;xe++){let Re=te.removed[xe],We=C.indexOf(Re);We>=0&&(C[We]=null,I[We].disconnect(Re))}for(let xe=0;xe<te.added.length;xe++){let Re=te.added[xe],We=C.indexOf(Re);if(We===-1){for(let Le=0;Le<I.length;Le++)if(Le>=C.length){C.push(Re),We=Le;break}else if(C[Le]===null){C[Le]=Re,We=Le;break}if(We===-1)break}let Ie=I[We];Ie&&Ie.connect(Re)}}function ae(te,xe){xe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(xe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(i===null)return;let xe=te.near,Re=te.far;v.texture!==null&&(v.depthNear>0&&(xe=v.depthNear),v.depthFar>0&&(Re=v.depthFar)),W.near=G.near=k.near=xe,W.far=G.far=k.far=Re,(Q!==W.near||ie!==W.far)&&(i.updateRenderState({depthNear:W.near,depthFar:W.far}),Q=W.near,ie=W.far),W.layers.mask=te.layers.mask|6,k.layers.mask=W.layers.mask&-5,G.layers.mask=W.layers.mask&-3;let We=te.parent,Ie=W.cameras;ae(W,We);for(let Le=0;Le<Ie.length;Le++)ae(Ie[Le],We);W.projectionMatrix.copy(k.projectionMatrix),W.projectionMatrixInverse.copy(k.projectionMatrixInverse),z===null&&te.isPerspectiveCamera&&(z={camera:te,fov:te.fov,zoom:te.zoom}),fe(te,W,We)};function fe(te,xe,Re){Re===null?te.matrix.copy(xe.matrixWorld):(te.matrix.copy(Re.matrixWorld),te.matrix.invert(),te.matrix.multiply(xe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(xe.projectionMatrix),te.projectionMatrixInverse.copy(xe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=vr*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(m===null&&g===null))return c},this.setFoveation=function(te){c=te,m!==null&&(m.fixedFoveation=te),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=te)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(W)},this.getCameraTexture=function(te){return y[te]};let q=null;function pe(te,xe){if(d=xe.getViewerPose(u||a),_=xe,d!==null){let Re=d.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let We=!1;Re.length!==W.cameras.length&&(W.cameras.length=0,We=!0);for(let he=0;he<Re.length;he++){let Pe=Re[he],dt=null;if(g!==null)dt=g.getViewport(Pe);else{let ne=f.getViewSubImage(m,Pe);dt=ne.viewport,he===0&&(e.setRenderTargetTextures(M,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(M))}let de=O[he];de===void 0&&(de=new rn,de.layers.enable(he),de.viewport=new Ut,O[he]=de),de.matrix.fromArray(Pe.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Pe.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(dt.x,dt.y,dt.width,dt.height),he===0&&(W.matrix.copy(de.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),We===!0&&W.cameras.push(de)}let Ie=i.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&w){f=n.getBinding();let he=f.getDepthInformation(Re[0]);he&&he.isValid&&he.texture&&v.init(he,i.renderState)}if(Ie&&Ie.includes("camera-access")&&w){e.state.unbindTexture(),f=n.getBinding();for(let he=0;he<Re.length;he++){let Pe=Re[he].camera;if(Pe){let dt=y[Pe];dt||(dt=new Wo,y[Pe]=dt);let de=f.getCameraImage(Pe);dt.sourceTexture=de}}}}for(let Re=0;Re<I.length;Re++){let We=C[Re],Ie=I[Re];We!==null&&Ie!==void 0&&Ie.update(We,xe,u||a)}q&&q(te,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),_=null}let Te=new Gg;Te.setAnimationLoop(pe),this.setAnimationLoop=function(te){q=te},this.dispose=function(){}}},l3=new vt,Jg=new xt;Jg.set(-1,0,0,0,1,0,0,0,1);function c3(s,e){function t(v,y){v.matrixAutoUpdate===!0&&v.updateMatrix(),y.value.copy(v.matrix)}function n(v,y){y.color.getRGB(v.fogColor.value,Td(s)),y.isFog?(v.fogNear.value=y.near,v.fogFar.value=y.far):y.isFogExp2&&(v.fogDensity.value=y.density)}function i(v,y,E,R,M){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(v,y):y.isMeshLambertMaterial?(r(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(v,y),f(v,y)):y.isMeshPhongMaterial?(r(v,y),d(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(v,y),m(v,y),y.isMeshPhysicalMaterial&&g(v,y,M)):y.isMeshMatcapMaterial?(r(v,y),_(v,y)):y.isMeshDepthMaterial?r(v,y):y.isMeshDistanceMaterial?(r(v,y),w(v,y)):y.isMeshNormalMaterial?r(v,y):y.isLineBasicMaterial?(a(v,y),y.isLineDashedMaterial&&l(v,y)):y.isPointsMaterial?c(v,y,E,R):y.isSpriteMaterial?u(v,y):y.isShadowMaterial?(v.color.value.copy(y.color),v.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(v,y){v.opacity.value=y.opacity,y.color&&v.diffuse.value.copy(y.color),y.emissive&&v.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(v.map.value=y.map,t(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,t(y.alphaMap,v.alphaMapTransform)),y.bumpMap&&(v.bumpMap.value=y.bumpMap,t(y.bumpMap,v.bumpMapTransform),v.bumpScale.value=y.bumpScale,y.side===Mn&&(v.bumpScale.value*=-1)),y.normalMap&&(v.normalMap.value=y.normalMap,t(y.normalMap,v.normalMapTransform),v.normalScale.value.copy(y.normalScale),y.side===Mn&&v.normalScale.value.negate()),y.displacementMap&&(v.displacementMap.value=y.displacementMap,t(y.displacementMap,v.displacementMapTransform),v.displacementScale.value=y.displacementScale,v.displacementBias.value=y.displacementBias),y.emissiveMap&&(v.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,v.emissiveMapTransform)),y.specularMap&&(v.specularMap.value=y.specularMap,t(y.specularMap,v.specularMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest);let E=e.get(y),R=E.envMap,M=E.envMapRotation;R&&(v.envMap.value=R,v.envMapRotation.value.setFromMatrix4(l3.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Jg),v.reflectivity.value=y.reflectivity,v.ior.value=y.ior,v.refractionRatio.value=y.refractionRatio),y.lightMap&&(v.lightMap.value=y.lightMap,v.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,v.lightMapTransform)),y.aoMap&&(v.aoMap.value=y.aoMap,v.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,v.aoMapTransform))}function a(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,y.map&&(v.map.value=y.map,t(y.map,v.mapTransform))}function l(v,y){v.dashSize.value=y.dashSize,v.totalSize.value=y.dashSize+y.gapSize,v.scale.value=y.scale}function c(v,y,E,R){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.size.value=y.size*E,v.scale.value=R*.5,y.map&&(v.map.value=y.map,t(y.map,v.uvTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,t(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function u(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.rotation.value=y.rotation,y.map&&(v.map.value=y.map,t(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,t(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function d(v,y){v.specular.value.copy(y.specular),v.shininess.value=Math.max(y.shininess,1e-4)}function f(v,y){y.gradientMap&&(v.gradientMap.value=y.gradientMap)}function m(v,y){v.metalness.value=y.metalness,y.metalnessMap&&(v.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,v.metalnessMapTransform)),v.roughness.value=y.roughness,y.roughnessMap&&(v.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,v.roughnessMapTransform)),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)}function g(v,y,E){v.ior.value=y.ior,y.diffuseRoughness>0&&(v.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),y.sheen>0&&(v.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),v.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(v.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,v.sheenColorMapTransform)),y.sheenRoughnessMap&&(v.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,v.sheenRoughnessMapTransform))),y.clearcoat>0&&(v.clearcoat.value=y.clearcoat,v.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(v.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,v.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(v.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Mn&&v.clearcoatNormalScale.value.negate())),y.dispersion>0&&(v.dispersion.value=y.dispersion),y.retroreflectivity>0&&(v.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(v.iridescence.value=y.iridescence,v.iridescenceIOR.value=y.iridescenceIOR,v.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(v.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,v.iridescenceMapTransform)),y.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),y.transmission>0&&(v.transmission.value=y.transmission,v.transmissionSamplerMap.value=E.texture,v.transmissionSamplerSize.value.set(E.width,E.height),y.transmissionMap&&(v.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,v.transmissionMapTransform)),v.thickness.value=y.thickness,y.thicknessMap&&(v.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=y.attenuationDistance,v.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(v.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(v.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=y.specularIntensity,v.specularColor.value.copy(y.specularColor),y.specularColorMap&&(v.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,v.specularColorMapTransform)),y.specularIntensityMap&&(v.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,y){y.matcap&&(v.matcap.value=y.matcap)}function w(v,y){let E=e.get(y).light;v.referencePosition.value.setFromMatrixPosition(E.matrixWorld),v.nearDistance.value=E.shadow.camera.near,v.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function h3(s,e,t,n){let i={},r={};function a(E,R){let M=R.program;n.uniformBlockBinding(E,M,i[E.id])}function l(E,R){let M=i[E.id];M===void 0&&(_(E),M=c(E),i[E.id]=M,E.addEventListener("dispose",v));let I=R.program;n.updateUBOMapping(E,I);let C=e.render.frame;r[E.id]!==C&&(u(E),r[E.id]=C)}function c(E){let R=s.createBuffer(),M=E.__size,I=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,M,I),s.bindBuffer(s.UNIFORM_BUFFER,null),R}function u(E){let R=i[E.id],M=E.uniforms,I=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let C=0,S=M.length;C<S;C++){let T=M[C];if(Array.isArray(T))for(let z=0,k=T.length;z<k;z++)d(T[z],C,z,I);else d(T,C,0,I)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(E,R,M,I){if(m(E,R,M,I)===!0){let C=E.__offset,S=E.value;if(Array.isArray(S)){let T=0;for(let z=0;z<S.length;z++){let k=S[z],G=w(k,!0);f(k,E.__data,T),T+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else f(S,E.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,E.__data)}}function f(E,R,M){typeof E=="number"||typeof E=="boolean"?R[M]=E:E.isMatrix3?(R[M]=E.elements[0],R[M+1]=E.elements[1],R[M+2]=E.elements[2],R[M+3]=0,R[M+4]=E.elements[3],R[M+5]=E.elements[4],R[M+6]=E.elements[5],R[M+7]=0,R[M+8]=E.elements[6],R[M+9]=E.elements[7],R[M+10]=E.elements[8],R[M+11]=0):ArrayBuffer.isView(E)?R.set(E.subarray(0,R.length-M),M):E.toArray(R,M)}function m(E,R,M,I){let C=E.value,S=R+"_"+M;if(Array.isArray(C)){I[S]===void 0&&(I[S]=[]);let T=I[S],z=!1;for(let k=0;k<C.length;k++)g(C[k],T,k)===!0&&(z=!0);return z}return g(C,I,S)}function g(E,R,M){if(R[M]===void 0)return typeof E=="number"||typeof E=="boolean"?R[M]=E:ArrayBuffer.isView(E)?R[M]=E.slice():R[M]=E.clone(),!0;{let I=R[M];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return R[M]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(I.equals(E)===!1)return I.copy(E),!0}}return!1}function _(E){let R=E.uniforms,M=0,I=16;for(let S=0,T=R.length;S<T;S++){let z=Array.isArray(R[S])?R[S]:[R[S]];for(let k=0,G=z.length;k<G;k++){let O=z[k],W=Array.isArray(O.value)?O.value:[O.value],Q=Array.isArray(R[S])||Array.isArray(O.value),ie=M;for(let j=0,ce=W.length;j<ce;j++){let ae=W[j],fe=w(ae,Q),q=M%I,pe=q%fe.boundary,Te=q+pe;M+=pe,Te!==0&&I-Te<fe.storage&&(M+=I-Te),j===0&&(ie=M),M+=fe.storage}let X=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new X((M-ie)/Float32Array.BYTES_PER_ELEMENT),O.__offset=ie}}let C=M%I;return C>0&&(M+=I-C),E.__size=M,E.__cache={},this}function w(E,R){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=16,M.storage=48):E.isMatrix4?(M.boundary=16,M.storage=64):E.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(M.boundary=16,M.storage=E.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",E),R===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(E){let R=E.target;R.removeEventListener("dispose",v),s.deleteBuffer(i[R.id]),delete i[R.id],delete r[R.id]}function y(){for(let E in i)s.deleteBuffer(i[E]);i={},r={}}return{bind:a,update:l,dispose:y}}var u3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function d3(){return Yi===null&&(Yi=new Ia(u3,16,16,Ks,Si),Yi.name="DFG_LUT",Yi.minFilter=gn,Yi.magFilter=gn,Yi.wrapS=si,Yi.wrapT=si,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var $s=class{constructor(e={}){let{canvas:t=lg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=Gn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let w=g,v=new Set([P0,C0,R0]),y=new Set([Gn,wi,Ha,Lr,E0,T0]),E=new Uint32Array(4),R=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,C=null,S=[],T=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,G=!1,O=null,W=null,Q=null,ie=null;this._outputColorSpace=en;let X=0,j=0,ce=null,ae=-1,fe=null,q=new Ut,pe=new Ut,Te=null,te=new ct(0),xe=0,Re=t.width,We=t.height,Ie=1,Le=null,et=null,he=new Ut(0,0,Re,We),Pe=new Ut(0,0,Re,We),dt=!1,de=new Ws,ne=new n0,ge=!1,Ae=!1,Fe=new vt,$e=new V,Qe=new Ut,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function Mt(){return ce===null?Ie:1}let K=n;function zt(N,Y){return t.getContext(N,Y)}let Ee,Ke,Se,at,Ye,tt,U,F,oe,Ne,we,Ve,Be,_e,be,He,ze,H,se,Me,$,ee,Ge;try{let N={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",qe,!1),K===null){let Y="webgl2";if(K=zt(Y,N),K===null)throw zt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(N){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),gt("WebGLRenderer: "+N.message),N}function it(){Ee=new SM(K),Ee.init(),$=new r3(K,Ee),Ke=new dM(K,Ee,e,$),Se=new i3(K,Ee),Ke.reversedDepthBuffer&&m&&Se.buffers.depth.setReversed(!0),W=K.createFramebuffer(),Q=K.createFramebuffer(),ie=K.createFramebuffer(),at=new TM(K),Ye=new VE,tt=new s3(K,Ee,Se,Ye,Ke,$,at),U=new wM(k),F=new E2(K),ee=new hM(K,F),oe=new MM(K,F,at,ee),Ne=new RM(K,oe,F,ee,at),H=new AM(K,Ke,tt),be=new fM(Ye),we=new HE(k,U,Ee,Ke,ee,be),Ve=new c3(k,Ye),Be=new qE,_e=new JE(Ee),ze=new cM(k,U,Se,Ne,_,c),He=new n3(k,Ne,Ke),Ge=new h3(K,at,Ke,Se),se=new uM(K,Ee,at),Me=new EM(K,Ee,at),at.programs=we.programs,k.capabilities=Ke,k.extensions=Ee,k.properties=Ye,k.renderLists=Be,k.shadowMap=He,k.state=Se,k.info=at}w!==Gn&&(z=new PM(w,t.width,t.height,l,i,r));let Ce=new zd(k,K);this.xr=Ce,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let N=Ee.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Ee.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(N){N===void 0||N===Ie||(Ie=N,this.setSize(Re,We,!1))},this.getSize=function(N){return N.set(Re,We)},this.setSize=function(N,Y,ue=!0){if(Ce.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=N,We=Y,t.width=Math.floor(N*Ie),t.height=Math.floor(Y*Ie),ue===!0&&(t.style.width=N+"px",t.style.height=Y+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,N,Y)},this.getDrawingBufferSize=function(N){return N.set(Re*Ie,We*Ie).floor()},this.setDrawingBufferSize=function(N,Y,ue){Re=N,We=Y,Ie=ue,t.width=Math.floor(N*ue),t.height=Math.floor(Y*ue),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,N,Y)},this.setEffects=function(N){if(w===Gn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let Y=0;Y<N.length;Y++)if(N[Y].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(q)},this.getViewport=function(N){return N.copy(he)},this.setViewport=function(N,Y,ue,le){N.isVector4?he.set(N.x,N.y,N.z,N.w):he.set(N,Y,ue,le),Se.viewport(q.copy(he).multiplyScalar(Mt()).round())},this.getScissor=function(N){return N.copy(Pe)},this.setScissor=function(N,Y,ue,le){N.isVector4?Pe.set(N.x,N.y,N.z,N.w):Pe.set(N,Y,ue,le),Se.scissor(pe.copy(Pe).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(N){Se.setScissorTest(dt=N)},this.setOpaqueSort=function(N){Le=N},this.setTransparentSort=function(N){et=N},this.getClearColor=function(N){return N.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(N=!0,Y=!0,ue=!0){let le=0;if(N){let J=!1;if(ce!==null){let je=ce.texture.format;J=v.has(je)}if(J){let je=ce.texture.type,st=y.has(je),Xe=ze.getClearColor(),Je=ze.getClearAlpha(),ht=Xe.r,mt=Xe.g,Lt=Xe.b;st?(E[0]=ht,E[1]=mt,E[2]=Lt,E[3]=Je,K.clearBufferuiv(K.COLOR,0,E)):(R[0]=ht,R[1]=mt,R[2]=Lt,R[3]=Je,K.clearBufferiv(K.COLOR,0,R))}else le|=K.COLOR_BUFFER_BIT}Y&&(le|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(le|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&K.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),O=N},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),z!==null&&z.dispose(),ze.dispose(),Be.dispose(),_e.dispose(),tt.dispose(),Ye.dispose(),U.dispose(),Ne.dispose(),oe.dispose(),ee.dispose(),Ge.dispose(),we.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",ar),Ce.removeEventListener("sessionend",ea),ss.stop()};function ft(N){N.preventDefault(),Do("WebGLRenderer: Context Lost."),G=!0}function ot(){Do("WebGLRenderer: Context Restored."),G=!1;let N=at.autoReset,Y=He.enabled,ue=He.autoUpdate,le=He.needsUpdate,J=He.type;it(),at.autoReset=N,He.enabled=Y,He.autoUpdate=ue,He.needsUpdate=le,He.type=J}function qe(N){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function wt(N){let Y=N.target;Y.removeEventListener("dispose",wt),cn(Y)}function cn(N){Wn(N),Ye.remove(N)}function Wn(N){let Y=Ye.get(N).programs;Y!==void 0&&(Y.forEach(function(ue){we.releaseProgram(ue)}),(N.isShaderMaterial||N.isNodeMaterial)&&we.releaseShaderCache(N))}this.renderBufferDirect=function(N,Y,ue,le,J,je){Y===null&&(Y=yt);let st=J.isMesh&&J.matrixWorld.determinantAffine()<0,Xe=Ds(N,Y,ue,le,J);Se.setMaterial(le,st);let Je=ue.index,ht=1;if(le.wireframe===!0){if(Je=oe.getWireframeAttribute(ue),Je===void 0)return;ht=2}let mt=ue.drawRange,Lt=ue.attributes.position,rt=mt.start*ht,Rt=(mt.start+mt.count)*ht;je!==null&&(rt=Math.max(rt,je.start*ht),Rt=Math.min(Rt,(je.start+je.count)*ht)),Je!==null?(rt=Math.max(rt,0),Rt=Math.min(Rt,Je.count)):Lt!=null&&(rt=Math.max(rt,0),Rt=Math.min(Rt,Lt.count));let Qt=Rt-rt;if(Qt<0||Qt===1/0)return;ee.setup(J,le,Xe,ue,Je);let P,pt=se;if(Je!==null&&(P=F.get(Je),pt=Me,pt.setIndex(P)),J.isMesh)le.wireframe===!0?(Se.setLineWidth(le.wireframeLinewidth*Mt()),pt.setMode(K.LINES)):pt.setMode(K.TRIANGLES);else if(J.isLine){let yn=le.linewidth;yn===void 0&&(yn=1),Se.setLineWidth(yn*Mt()),J.isLineSegments?pt.setMode(K.LINES):J.isLineLoop?pt.setMode(K.LINE_LOOP):pt.setMode(K.LINE_STRIP)}else J.isPoints?pt.setMode(K.POINTS):J.isSprite&&pt.setMode(K.TRIANGLES);if(J.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))pt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let yn=J._multiDrawStarts,nt=J._multiDrawCounts,hn=J._multiDrawCount,Ot=Je?F.get(Je).bytesPerElement:1,rs=Ye.get(le).currentProgram.getUniforms();for(let xn=0;xn<hn;xn++)rs.setValue(K,"_gl_DrawID",xn),pt.render(yn[xn]/Ot,nt[xn])}else if(J.isInstancedMesh)pt.renderInstances(rt,Qt,J.count);else if(ue.isInstancedBufferGeometry){let yn=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,nt=Math.min(ue.instanceCount,yn);pt.renderInstances(rt,Qt,nt)}else pt.render(rt,Qt)};function ti(N,Y,ue,le){O!==null&&N.isNodeMaterial&&O.setObject(le,N),ge===!0&&be.setState(N,ue,!1),N.transparent===!0&&N.side===An&&N.forceSinglePass===!1?(N.side=Mn,N.needsUpdate=!0,or(N,Y,le),N.side=ji,N.needsUpdate=!0,or(N,Y,le),N.side=An):or(N,Y,le)}this.compile=function(N,Y,ue=null){ue===null&&(ue=N),O!==null&&O.renderStart(N,Y,ue),C=_e.get(ue),C.init(Y),T.push(C),ue.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(C.pushLight(J),J.castShadow&&C.pushShadow(J))}),N!==ue&&N.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(C.pushLight(J),J.castShadow&&C.pushShadow(J))}),C.setupLights(),O!==null&&O.updateLights(C.state.lightsArray),Ae=this.localClippingEnabled,ge=be.init(this.clippingPlanes,Ae),ge===!0&&be.setGlobalState(this.clippingPlanes,Y),O!==null&&He.render(C.state.shadowsArray,ue,Y);let le=new Set;return N.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let je=J.material;if(je)if(Array.isArray(je))for(let st=0;st<je.length;st++){let Xe=je[st];ti(Xe,ue,Y,J),le.add(Xe)}else ti(je,ue,Y,J),le.add(je)}),C=T.pop(),O!==null&&O.renderEnd(),le},this.compileAsync=function(N,Y,ue=null){let le=this.compile(N,Y,ue);return new Promise(J=>{function je(){if(le.forEach(function(st){let Je=Ye.get(st).currentProgram;(Je===void 0||Je.isReady())&&le.delete(st)}),le.size===0){J(N);return}setTimeout(je,10)}Ee.get("KHR_parallel_shader_compile")!==null?je():setTimeout(je,10)})};let lo=null;function Qr(N){lo&&lo(N)}function ar(){ss.stop()}function ea(){ss.start()}let ss=new Gg;ss.setAnimationLoop(Qr),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(N){lo=N,Ce.setAnimationLoop(N),N===null?ss.stop():ss.start()},Ce.addEventListener("sessionstart",ar),Ce.addEventListener("sessionend",ea),this.render=function(N,Y){if(Y!==void 0&&Y.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;O!==null&&O.renderStart(N,Y);let ue=Ce.enabled===!0&&Ce.isPresenting===!0,le=z!==null&&(ce===null||ue)&&z.begin(k,ce);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(Y),Y=Ce.getCamera()),N.isScene===!0&&N.onBeforeRender(k,N,Y,ce),C=_e.get(N,T.length),C.init(Y),C.state.textureUnits=tt.getTextureUnits(),T.push(C),Fe.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ne.setFromArrayCamera(Y):de.setFromProjectionMatrix(Fe,ri,Y.reversedDepth),Ae=this.localClippingEnabled,ge=be.init(this.clippingPlanes,Ae),I=Be.get(N,S.length),I.init(),S.push(I),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let st=k.xr.getDepthSensingMesh();st!==null&&co(st,Y,-1/0,k.sortObjects)}co(N,Y,0,k.sortObjects),I.finish(),O!==null&&O.updateLights(C.state.lightsArray),k.sortObjects===!0&&I.sort(Le,et),bt=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,bt&&ze.addToRenderList(I,N),this.info.autoReset===!0&&this.info.reset(),ge===!0&&be.beginShadows();let J=C.state.shadowsArray;if(He.render(J,N,Y),ge===!0&&be.endShadows(),(le&&z.hasRenderPass())===!1){let st=I.opaque,Xe=I.transmissive;if(C.setupLights(),Y.isArrayCamera){let Je=Y.cameras;if(Xe.length>0)for(let ht=0,mt=Je.length;ht<mt;ht++){let Lt=Je[ht];ho(st,Xe,N,Lt)}bt&&ze.render(N);for(let ht=0,mt=Je.length;ht<mt;ht++){let Lt=Je[ht];Xl(I,N,Lt,Lt.viewport)}}else Xe.length>0&&ho(st,Xe,N,Y),bt&&ze.render(N),Xl(I,N,Y)}ce!==null&&j===0&&(tt.updateMultisampleRenderTarget(ce),tt.updateRenderTargetMipmap(ce)),le&&z.end(k),N.isScene===!0&&N.onAfterRender(k,N,Y),ee.resetDefaultState(),ae=-1,fe=null,T.pop(),T.length>0?(C=T[T.length-1],tt.setTextureUnits(C.state.textureUnits),ge===!0&&be.setGlobalState(k.clippingPlanes,C.state.camera)):C=null,S.pop(),S.length>0?I=S[S.length-1]:I=null,O!==null&&O.renderEnd()};function co(N,Y,ue,le){if(N.visible===!1)return;if(N.layers.test(Y.layers)){if(N.isGroup)ue=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Y);else if(N.isLight)C.pushLight(N),N.castShadow&&C.pushShadow(N);else if(N.isSprite){let st=Y.isArrayCamera?ne:de;if(!N.frustumCulled||N.intersectsFrustum(st)){le&&Qe.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Fe);let Xe=Ne.update(N),Je=N.material;Je.visible&&I.push(N,Xe,Je,ue,Qe.z,null,Y)}}else if(N.isMesh||N.isLine||N.isPoints){let st=Y.isArrayCamera?ne:de;if(!N.frustumCulled||N.intersectsFrustum(st)){let Xe=Ne.update(N),Je=N.material;if(le&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Qe.copy(N.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),Qe.copy(Xe.boundingSphere.center)),Qe.applyMatrix4(N.matrixWorld).applyMatrix4(Fe)),Array.isArray(Je)){let ht=Xe.groups;for(let mt=0,Lt=ht.length;mt<Lt;mt++){let rt=ht[mt],Rt=Je[rt.materialIndex];Rt&&Rt.visible&&I.push(N,Xe,Rt,ue,Qe.z,rt,Y)}}else Je.visible&&I.push(N,Xe,Je,ue,Qe.z,null,Y)}}}let je=N.children;for(let st=0,Xe=je.length;st<Xe;st++)co(je[st],Y,ue,le)}function Xl(N,Y,ue,le){let{opaque:J,transmissive:je,transparent:st}=N;C.setupLightsView(ue),ge===!0&&be.setGlobalState(k.clippingPlanes,ue),le&&Se.viewport(q.copy(le)),J.length>0&&ta(J,Y,ue),je.length>0&&ta(je,Y,ue),st.length>0&&ta(st,Y,ue),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function ho(N,Y,ue,le){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[le.id]===void 0){let rt=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[le.id]=new Kn(1,1,{generateMipmaps:!0,type:rt?Si:Gn,minFilter:Ki,samples:Math.max(4,Ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let je=C.state.transmissionRenderTarget[le.id],st=le.viewport||q;je.setSize(st.z*k.transmissionResolutionScale,st.w*k.transmissionResolutionScale);let Xe=k.getRenderTarget(),Je=k.getActiveCubeFace(),ht=k.getActiveMipmapLevel();k.setRenderTarget(je),k.getClearColor(te),xe=k.getClearAlpha(),xe<1&&k.setClearColor(16777215,.5),k.clear(),bt&&ze.render(ue);let mt=k.toneMapping;k.toneMapping=Xi;let Lt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),C.setupLightsView(le),ge===!0&&be.setGlobalState(k.clippingPlanes,le),ta(N,ue,le),tt.updateMultisampleRenderTarget(je),tt.updateRenderTargetMipmap(je),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Rt=0,Qt=Y.length;Rt<Qt;Rt++){let P=Y[Rt],{object:pt,geometry:yn,material:nt,group:hn}=P;if(nt.side===An&&pt.layers.test(le.layers)){let Ot=nt.side;nt.side=Mn,nt.needsUpdate=!0,Kl(pt,ue,le,yn,nt,hn),nt.side=Ot,nt.needsUpdate=!0,rt=!0}}rt===!0&&(tt.updateMultisampleRenderTarget(je),tt.updateRenderTargetMipmap(je))}k.setRenderTarget(Xe,Je,ht),k.setClearColor(te,xe),Lt!==void 0&&(le.viewport=Lt),k.toneMapping=mt}function ta(N,Y,ue){let le=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,je=N.length;J<je;J++){let st=N[J],{object:Xe,geometry:Je,group:ht}=st,mt=st.material;mt.allowOverride===!0&&le!==null&&(mt=le),Xe.layers.test(ue.layers)&&Kl(Xe,Y,ue,Je,mt,ht)}}function Kl(N,Y,ue,le,J,je){O!==null&&J.isNodeMaterial&&O.setObject(N,J),N.onBeforeRender(k,Y,ue,le,J,je),N.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),J.onBeforeRender(k,Y,ue,le,N,je),J.transparent===!0&&J.side===An&&J.forceSinglePass===!1?(J.side=Mn,J.needsUpdate=!0,k.renderBufferDirect(ue,Y,le,J,N,je),J.side=ji,J.needsUpdate=!0,k.renderBufferDirect(ue,Y,le,J,N,je),J.side=An):k.renderBufferDirect(ue,Y,le,J,N,je),N.onAfterRender(k,Y,ue,le,J,je)}function $l(N){let Y=0;for(let ue of N)ue.texture!==null&&Y++;return Y}function or(N,Y,ue){Y.isScene!==!0&&(Y=yt);let le=Ye.get(N),J=C.state.lights,je=C.state.shadowsArray,st=J.state.version,Xe=we.getParameters(N,J.state,je,Y,ue,C.state.lightProbeGridArray),Je=we.getProgramCacheKey(Xe),ht=le.programs;le.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?Y.environment:null,le.fog=Y.fog;let mt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;le.envMap=U.get(N.envMap||le.environment,mt),le.envMapRotation=le.environment!==null&&N.envMap===null?Y.environmentRotation:N.envMapRotation,ht===void 0&&(N.addEventListener("dispose",wt),ht=new Map,le.programs=ht,le.programVariants=new Map);let Lt=ht.get(Je);if(Lt!==void 0){if(le.currentProgram===Lt&&le.lightsStateVersion===st)return uo(N,Xe),Lt}else Xe.uniforms=we.getUniforms(N),O!==null&&N.isNodeMaterial&&O.build(N,ue,Xe),N.onBeforeCompile(Xe,k),Lt=we.acquireProgram(Xe,Je),ht.set(Je,Lt),le.uniforms=Xe.uniforms;let rt=le.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(rt.clippingPlanes=be.uniform),uo(N,Xe),le.needsLights=Ns(N),le.lightsStateVersion=st,le.needsLights&&(rt.ambientLightColor.value=J.state.ambient,rt.sunLights.value=J.state.sun,rt.sunLightShadows.value=J.state.sunShadow,rt.directionalLights.value=J.state.directional,rt.directionalLightShadows.value=J.state.directionalShadow,rt.spotLights.value=J.state.spot,rt.spotLightShadows.value=J.state.spotShadow,rt.rectAreaLights.value=J.state.rectArea,rt.ltc_1.value=J.state.rectAreaLTC1,rt.ltc_2.value=J.state.rectAreaLTC2,rt.pointLights.value=J.state.point,rt.pointLightShadows.value=J.state.pointShadow,rt.hemisphereLights.value=J.state.hemi,rt.sunShadowMatrix.value=J.state.sunShadowMatrix,rt.sunShadowCascade.value=J.state.sunShadowCascade,rt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,rt.spotLightMatrix.value=J.state.spotLightMatrix,rt.spotLightMap.value=J.state.spotLightMap,rt.pointShadowMatrix.value=J.state.pointShadowMatrix),le.numLightProbeGrids=$l(C.state.lightProbeGridArray),le.currentProgram=Lt,le.uniformsList=null,Lt}function Vt(N,Y,ue,le,J){let je=Ye.get(N),st=je.currentProgram.id+","+le+","+J,Xe=je.programVariants.get(st);return Xe===void 0?(Xe=or(N,Y,ue),je.programVariants.set(st,Xe)):(je.currentProgram=Xe,je.uniformsList=null,je.outputColorSpace=le,je.toneMapping=J),Xe}function Yl(N){if(N.uniformsList===null){let Y=N.currentProgram.getUniforms();N.uniformsList=qa.seqWithValue(Y.seq,N.uniforms)}return N.uniformsList}function uo(N,Y){let ue=Ye.get(N);ue.outputColorSpace=Y.outputColorSpace,ue.batching=Y.batching,ue.batchingColor=Y.batchingColor,ue.instancing=Y.instancing,ue.instancingColor=Y.instancingColor,ue.instancingMorph=Y.instancingMorph,ue.skinning=Y.skinning,ue.morphTargets=Y.morphTargets,ue.morphNormals=Y.morphNormals,ue.morphColors=Y.morphColors,ue.morphTargetsCount=Y.morphTargetsCount,ue.numClippingPlanes=Y.numClippingPlanes,ue.numIntersection=Y.numClipIntersection,ue.vertexAlphas=Y.vertexAlphas,ue.vertexTangents=Y.vertexTangents,ue.toneMapping=Y.toneMapping}function Ds(N,Y,ue,le,J){Y.isScene!==!0&&(Y=yt),tt.resetTextureUnits();let je=Y.fog,st=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?Y.environment:null,Xe=ce===null?k.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Pt.workingColorSpace,Je=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,ht=U.get(le.envMap||st,Je),mt=le.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Lt=!!ue.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),rt=!!ue.morphAttributes.position,Rt=!!ue.morphAttributes.normal,Qt=!!ue.morphAttributes.color,P=Xi;le.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(P=k.toneMapping);let pt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,yn=pt!==void 0?pt.length:0,nt=Ye.get(le),hn=C.state.lights;if(ge===!0&&(Ae===!0||N!==fe)){let Bt=N===fe&&le.id===ae;be.setState(le,N,Bt)}let Ot=!1,rs=!1;le.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==hn.state.version||J.isBatchedMesh&&nt.batching===!1||!J.isBatchedMesh&&nt.batching===!0||J.isBatchedMesh&&nt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&nt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&nt.instancing===!1||!J.isInstancedMesh&&nt.instancing===!0||J.isSkinnedMesh&&nt.skinning===!1||!J.isSkinnedMesh&&nt.skinning===!0||J.isInstancedMesh&&nt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&nt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&nt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&nt.instancingMorph===!1&&J.morphTexture!==null||nt.envMap!==ht||le.fog===!0&&nt.fog!==je||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==be.numPlanes||nt.numIntersection!==be.numIntersection)||nt.vertexAlphas!==mt||nt.vertexTangents!==Lt||nt.morphTargets!==rt||nt.morphNormals!==Rt||nt.morphColors!==Qt||nt.morphTargetsCount!==yn||nt.numLightProbeGrids!==$l(C.state.lightProbeGridArray)?Ot=!0:(nt.outputColorSpace!==Xe||nt.toneMapping!==P)&&(rs=!0):(Ot=!0,nt.__version=le.version);let xn=nt.currentProgram;(Ot===!0||rs===!0)&&(xn=rs===!0?Vt(le,Y,J,Xe,P):or(le,Y,J),O&&le.isNodeMaterial&&O.onUpdateProgram(le,xn,nt));let na=!1,Pi=!1,as=!1,Dt=xn.getUniforms(),fn=nt.uniforms;if(Se.useProgram(xn.program)&&(na=!0,Pi=!0,as=!0),le.id!==ae&&(ae=le.id,Pi=!0),na||fe!==N){Se.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Dt.setValue(K,"projectionMatrix",N.projectionMatrix),Dt.setValue(K,"viewMatrix",N.matrixWorldInverse);let $t=Dt.map.cameraPosition;$t!==void 0&&$t.setValue(K,$e.setFromMatrixPosition(N.matrixWorld)),Ke.logarithmicDepthBuffer&&Dt.setValue(K,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Dt.setValue(K,"isOrthographic",N.isOrthographicCamera===!0),fe!==N&&(fe=N,Pi=!0,as=!0)}if(nt.needsLights&&(hn.state.sunShadowMap.length>0&&Dt.setValue(K,"sunShadowMap",hn.state.sunShadowMap,tt),hn.state.directionalShadowMap.length>0&&Dt.setValue(K,"directionalShadowMap",hn.state.directionalShadowMap,tt),hn.state.spotShadowMap.length>0&&Dt.setValue(K,"spotShadowMap",hn.state.spotShadowMap,tt),hn.state.pointShadowMap.length>0&&Dt.setValue(K,"pointShadowMap",hn.state.pointShadowMap,tt)),J.isSkinnedMesh){Dt.setOptional(K,J,"bindMatrix"),Dt.setOptional(K,J,"bindMatrixInverse");let Bt=J.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),Dt.setValue(K,"boneTexture",Bt.boneTexture,tt))}J.isBatchedMesh&&(Dt.setOptional(K,J,"batchingTexture"),Dt.setValue(K,"batchingTexture",J._matricesTexture,tt),Dt.setOptional(K,J,"batchingIdTexture"),Dt.setValue(K,"batchingIdTexture",J._indirectTexture,tt),Dt.setOptional(K,J,"batchingColorTexture"),J._colorsTexture!==null&&Dt.setValue(K,"batchingColorTexture",J._colorsTexture,tt));let Gt=ue.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&H.update(J,ue,xn),(Pi||nt.receiveShadow!==J.receiveShadow)&&(nt.receiveShadow=J.receiveShadow,Dt.setValue(K,"receiveShadow",J.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&Y.environment!==null&&(fn.envMapIntensity.value=Y.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=d3()),Pi){if(Dt.setValue(K,"toneMappingExposure",k.toneMappingExposure),nt.needsLights&&fo(fn,as),je&&le.fog===!0&&Ve.refreshFogUniforms(fn,je),Ve.refreshMaterialUniforms(fn,le,Ie,We,C.state.transmissionRenderTarget[N.id]),nt.needsLights&&nt.numLightProbeGrids>0){let Bt=M,$t=0;for(let Ln of C.state.lightProbeGridArray)Ln.texture!==null&&(Bt.textures[$t]=Ln.texture,Bt.min[$t]=Ln.boundingBox.min,Bt.max[$t]=Ln.boundingBox.max,Bt.resolution[$t]=Ln.resolution,Bt.intensity[$t]=Ln.intensity,$t++);for(let Ln in Bt)Bt[Ln].length=$t;fn.probesSH.value=Bt.textures,fn.probesMin.value=Bt.min,fn.probesMax.value=Bt.max,fn.probesResolution.value=Bt.resolution,fn.probesIntensity.value=Bt.intensity}qa.upload(K,Yl(nt),fn,tt)}if(le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(qa.upload(K,Yl(nt),fn,tt),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Dt.setValue(K,"center",J.center),Dt.setValue(K,"modelViewMatrix",J.modelViewMatrix),Dt.setValue(K,"normalMatrix",J.normalMatrix),Dt.setValue(K,"modelMatrix",J.matrixWorld),le.uniformsGroups!==void 0){let Bt=le.uniformsGroups;for(let $t=0,Ln=Bt.length;$t<Ln;$t++){let ks=Bt[$t];Ge.update(ks,xn),Ge.bind(ks,xn)}}return xn}function fo(N,Y){N.ambientLightColor.needsUpdate=Y,N.sunLights.needsUpdate=Y,N.sunLightShadows.needsUpdate=Y,N.directionalLights.needsUpdate=Y,N.directionalLightShadows.needsUpdate=Y,N.pointLights.needsUpdate=Y,N.pointLightShadows.needsUpdate=Y,N.spotLights.needsUpdate=Y,N.spotLightShadows.needsUpdate=Y,N.rectAreaLights.needsUpdate=Y,N.hemisphereLights.needsUpdate=Y}function Ns(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(N,Y,ue){let le=Ye.get(N);le.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),Ye.get(N.texture).__webglTexture=Y,Ye.get(N.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:ue,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,Y){let ue=Ye.get(N);ue.__webglFramebuffer=Y,ue.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(N,Y=0,ue=0){ce=N,X=Y,j=ue;let le=null,J=!1,je=!1;if(N){let Xe=Ye.get(N);if(Xe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(K.FRAMEBUFFER,Xe.__webglFramebuffer),q.copy(N.viewport),pe.copy(N.scissor),Te=N.scissorTest,Se.viewport(q),Se.scissor(pe),Se.setScissorTest(Te),ae=-1;return}else if(Xe.__webglFramebuffer===void 0)tt.setupRenderTarget(N);else if(Xe.__hasExternalTextures)tt.rebindTextures(N,Ye.get(N.texture).__webglTexture,Ye.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let mt=N.depthTexture;if(Xe.__boundDepthTexture!==mt){if(mt!==null&&Ye.has(mt)&&(N.width!==mt.image.width||N.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(N)}}let Je=N.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(je=!0);let ht=Ye.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ht[Y])?le=ht[Y][ue]:le=ht[Y],J=!0):N.samples>0&&tt.useMultisampledRTT(N)===!1?le=Ye.get(N).__webglMultisampledFramebuffer:Array.isArray(ht)?le=ht[ue]:le=ht,q.copy(N.viewport),pe.copy(N.scissor),Te=N.scissorTest}else q.copy(he).multiplyScalar(Ie).round(),pe.copy(Pe).multiplyScalar(Ie).round(),Te=dt;if(ue!==0&&(le=W),Se.bindFramebuffer(K.FRAMEBUFFER,le)&&Se.drawBuffers(N,le),Se.viewport(q),Se.scissor(pe),Se.setScissorTest(Te),J){let Xe=Ye.get(N.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Xe.__webglTexture,ue)}else if(je){let Xe=Y;for(let Je=0;Je<N.textures.length;Je++){let ht=Ye.get(N.textures[Je]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Je,ht.__webglTexture,ue,Xe)}}else if(N!==null&&ue!==0){let Xe=Ye.get(N.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Xe.__webglTexture,ue)}ae=-1};function po(N){let Y=Ye.get(N);return(Y.__readFormat!==N.format||Y.__readType!==N.type)&&(Y.__readFormat=N.format,Y.__readType=N.type,Y.__formatReadable=Ke.textureFormatReadable(N.format),Y.__typeReadable=Ke.textureTypeReadable(N.type)),Y}this.readRenderTargetPixels=function(N,Y,ue,le,J,je,st,Xe=0){if(!(N&&N.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=Ye.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&st!==void 0&&(Je=Je[st]),Array.isArray(Je)&&(Je=Je[0]),Je){let ht=Se.getBoundFramebuffer(K.READ_FRAMEBUFFER);Se.bindFramebuffer(K.READ_FRAMEBUFFER,Je);try{let mt=N.textures[Xe],Lt=mt.format,rt=mt.type;N.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Xe);let Rt=po(mt);if(Rt.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=N.width-le&&ue>=0&&ue<=N.height-J&&K.readPixels(Y,ue,le,J,$.convert(Lt),$.convert(rt),je)}finally{Se.bindFramebuffer(K.READ_FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(N,Y,ue,le,J,je,st,Xe=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=Ye.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&st!==void 0&&(Je=Je[st]),Array.isArray(Je)&&(Je=Je[0]),Je)if(Y>=0&&Y<=N.width-le&&ue>=0&&ue<=N.height-J){let ht=Se.getBoundFramebuffer(K.READ_FRAMEBUFFER);Se.bindFramebuffer(K.READ_FRAMEBUFFER,Je);let mt=N.textures[Xe],Lt=mt.format,rt=mt.type;N.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Xe);let Rt=po(mt);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Qt),K.bufferData(K.PIXEL_PACK_BUFFER,je.byteLength,K.STREAM_READ),K.readPixels(Y,ue,le,J,$.convert(Lt),$.convert(rt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(K.READ_FRAMEBUFFER,ht);let P=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await hg(K,P,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Qt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,je),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Qt),K.deleteSync(P),je}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,Y=null,ue=0){let le=Math.pow(2,-ue),J=Math.floor(N.image.width*le),je=Math.floor(N.image.height*le),st=Y!==null?Y.x:0,Xe=Y!==null?Y.y:0;tt.setTexture2D(N,0),Se.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,ue,0,0,st,Xe,J,je),Se.unbindTexture()},this.copyTextureToTexture=function(N,Y,ue=null,le=null,J=0,je=0){let st,Xe,Je,ht,mt,Lt,rt,Rt,Qt,P=N.isCompressedTexture?N.mipmaps[je]:N.image;if(ue!==null)st=ue.max.x-ue.min.x,Xe=ue.max.y-ue.min.y,Je=ue.isBox3?ue.max.z-ue.min.z:1,ht=ue.min.x,mt=ue.min.y,Lt=ue.isBox3?ue.min.z:0;else{let Dt=Math.pow(2,-J);st=Math.floor(N.width*Dt),Xe=Math.floor(N.height*Dt),N.isDataArrayTexture?Je=P.depth:N.isData3DTexture?Je=Math.floor(P.depth*Dt):Je=1,ht=0,mt=0,Lt=0}le!==null?(rt=le.x,Rt=le.y,Qt=le.z):(rt=0,Rt=0,Qt=0);let pt=$.convert(Y.format),yn=$.convert(Y.type),nt;Y.isData3DTexture?(tt.setTexture3D(Y,0),nt=K.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(tt.setTexture2DArray(Y,0),nt=K.TEXTURE_2D_ARRAY):(tt.setTexture2D(Y,0),nt=K.TEXTURE_2D),Se.activeTexture(K.TEXTURE0),Se.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Y.flipY),Se.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Se.pixelStorei(K.UNPACK_ALIGNMENT,Y.unpackAlignment);let hn=Se.getParameter(K.UNPACK_ROW_LENGTH),Ot=Se.getParameter(K.UNPACK_IMAGE_HEIGHT),rs=Se.getParameter(K.UNPACK_SKIP_PIXELS),xn=Se.getParameter(K.UNPACK_SKIP_ROWS),na=Se.getParameter(K.UNPACK_SKIP_IMAGES);Se.pixelStorei(K.UNPACK_ROW_LENGTH,P.width),Se.pixelStorei(K.UNPACK_IMAGE_HEIGHT,P.height),Se.pixelStorei(K.UNPACK_SKIP_PIXELS,ht),Se.pixelStorei(K.UNPACK_SKIP_ROWS,mt),Se.pixelStorei(K.UNPACK_SKIP_IMAGES,Lt);let Pi=N.isDataArrayTexture||N.isData3DTexture,as=Y.isDataArrayTexture||Y.isData3DTexture;if(N.isDepthTexture){let Dt=Ye.get(N),fn=Ye.get(Y),Gt=Ye.get(Dt.__renderTarget),Bt=Ye.get(fn.__renderTarget);Se.bindFramebuffer(K.READ_FRAMEBUFFER,Gt.__webglFramebuffer),Se.bindFramebuffer(K.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let $t=0;$t<Je;$t++)Pi&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ye.get(N).__webglTexture,J,Lt+$t),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ye.get(Y).__webglTexture,je,Qt+$t)),K.blitFramebuffer(ht,mt,ht+st,mt+Xe,rt,Rt,rt+st,Rt+Xe,K.DEPTH_BUFFER_BIT,K.NEAREST);Se.bindFramebuffer(K.READ_FRAMEBUFFER,null),Se.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(J!==0||N.isRenderTargetTexture||Ye.has(N)){let Dt=Ye.get(N),fn=Ye.get(Y);Se.bindFramebuffer(K.READ_FRAMEBUFFER,Q),Se.bindFramebuffer(K.DRAW_FRAMEBUFFER,ie);for(let Gt=0;Gt<Je;Gt++)Pi?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Dt.__webglTexture,J,Lt+Gt):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Dt.__webglTexture,J),as?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,fn.__webglTexture,je,Qt+Gt):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,fn.__webglTexture,je),J!==0?K.blitFramebuffer(ht,mt,ht+st,mt+Xe,rt,Rt,rt+st,Rt+Xe,K.COLOR_BUFFER_BIT,K.NEAREST):as?K.copyTexSubImage3D(nt,je,rt,Rt,Qt+Gt,ht,mt,st,Xe):K.copyTexSubImage2D(nt,je,rt,Rt,ht,mt,st,Xe);Se.bindFramebuffer(K.READ_FRAMEBUFFER,null),Se.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else as?N.isDataTexture||N.isData3DTexture?K.texSubImage3D(nt,je,rt,Rt,Qt,st,Xe,Je,pt,yn,P.data):Y.isCompressedArrayTexture?K.compressedTexSubImage3D(nt,je,rt,Rt,Qt,P.width,P.height,Je,pt,P.data):K.texSubImage3D(nt,je,rt,Rt,Qt,st,Xe,Je,pt,yn,P):N.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,je,rt,Rt,st,Xe,pt,yn,P.data):N.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,je,rt,Rt,P.width,P.height,pt,P.data):K.texSubImage2D(K.TEXTURE_2D,je,rt,Rt,st,Xe,pt,yn,P);Se.pixelStorei(K.UNPACK_ROW_LENGTH,hn),Se.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ot),Se.pixelStorei(K.UNPACK_SKIP_PIXELS,rs),Se.pixelStorei(K.UNPACK_SKIP_ROWS,xn),Se.pixelStorei(K.UNPACK_SKIP_IMAGES,na),je===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&K.generateMipmap(nt),Se.unbindTexture()},this.initRenderTarget=function(N){Ye.get(N).__webglFramebuffer===void 0&&tt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?tt.setTextureCube(N,0):N.isData3DTexture?tt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?tt.setTexture2DArray(N,0):tt.setTexture2D(N,0),Se.unbindTexture()},this.resetState=function(){X=0,j=0,ce=null,Se.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var Dr=`<mujoco model="panda">
<compiler angle="radian" autolimits="true"/>
<option timestep="0.002" integrator="implicitfast" cone="elliptic" impratio="10"/>
<statistic meansize="0.05"/>
<default>
<default class="panda">
<material specular="0.5" shininess="0.25"/>
<joint armature="0.1" damping="1" axis="0 0 1" range="-2.8973 2.8973"/>
<general dyntype="none" biastype="affine" ctrlrange="-2.8973 2.8973" forcerange="-87 87"/>
<default class="finger">
<joint axis="0 1 0" type="slide" range="0 0.04"/>
</default>
<default class="visual">
<geom type="mesh" contype="0" conaffinity="0" group="2"/>
</default>
<default class="collision">
<geom type="mesh" group="3" contype="2" conaffinity="0" friction="1.1 0.01 0.0002" condim="4"/>
<default class="fingertip_pad_collision_1">
<geom type="box" size="0.0085 0.004 0.0085" pos="0 0.0055 0.0445"/>
</default>
<default class="fingertip_pad_collision_2">
<geom type="box" size="0.003 0.002 0.003" pos="0.0055 0.002 0.05"/>
</default>
<default class="fingertip_pad_collision_3">
<geom type="box" size="0.003 0.002 0.003" pos="-0.0055 0.002 0.05"/>
</default>
<default class="fingertip_pad_collision_4">
<geom type="box" size="0.003 0.002 0.0035" pos="0.0055 0.002 0.0395"/>
</default>
<default class="fingertip_pad_collision_5">
<geom type="box" size="0.003 0.002 0.0035" pos="-0.0055 0.002 0.0395"/>
</default>
</default>
</default>
</default>
<asset>
<mesh name="link0_c" vertex="-0.1400 0.0607 -0.0000 -0.0005 0.0947 -0.0000 -0.0012 -0.0946 -0.0000 0.0711 0.0084 0.0013 0.0716 -0.0013 0.0013 0.0396 -0.0385 0.1400 0.0003 -0.0551 0.1400 0.0144 -0.0532 0.1400 0.0707 -0.0116 0.0013 0.0674 -0.0245 0.0013 0.0549 -0.0046 0.1400 0.0509 0.0208 0.1400 0.0462 0.0300 0.1400 -0.0089 0.0544 0.1400 0.0200 0.0514 0.1400 0.0049 0.0550 0.1400 -0.1488 -0.0421 -0.0000 -0.1541 -0.0055 -0.0000 -0.1316 0.0688 0.0000 -0.1292 0.0687 0.0074 0.0549 0.0045 0.1400 0.0065 0.0735 0.0811 0.0091 0.0737 0.0785 0.0636 0.0330 0.0012 0.0543 -0.0469 0.0010 0.0475 -0.0279 0.1400 0.0078 -0.0911 0.0085 0.0277 -0.0477 0.1400 0.0391 0.0387 0.1400 0.0526 0.0488 0.0010 0.0527 -0.0164 0.1400 -0.1363 -0.0659 0.0000 -0.1316 -0.0688 -0.0000 -0.1351 -0.0659 0.0075 -0.1435 -0.0549 -0.0000 -0.1310 -0.0681 0.0077 -0.1337 0.0669 0.0074 -0.1112 -0.0475 0.0591 -0.1148 -0.0420 0.0602 0.0536 0.0128 0.1400 -0.0016 0.0936 0.0085 0.0586 0.0412 0.0011 0.0619 -0.0360 0.0012 0.0083 -0.0918 0.0002 0.0037 -0.0932 0.0085 0.0068 -0.0735 0.0810 0.0317 0.0451 0.1400 0.0077 0.0923 0.0002 -0.1526 -0.0248 0.0000 -0.1527 -0.0138 0.0082 -0.1492 -0.0372 0.0078 -0.1378 -0.0624 0.0076 -0.0717 -0.0756 0.0575 -0.0659 -0.0765 0.0590 -0.0189 -0.0518 0.1400 -0.0091 -0.0543 0.1400 -0.1358 0.0663 0.0000 -0.0219 0.0507 0.1400 -0.0529 0.0157 0.1400 -0.0550 0.0035 0.1400 -0.0548 -0.0055 0.1400 -0.0464 -0.0299 0.1400 -0.0529 -0.0156 0.1400 -0.0377 -0.0401 0.1400 0.0686 0.0208 0.0013 0.0032 0.0933 0.0086 0.0035 -0.0942 0.0002 0.0091 -0.0737 0.0786 -0.0009 -0.0937 0.0082 -0.1227 -0.0061 0.0610 -0.1217 -0.0147 0.0614 -0.1226 0.0056 0.0611 -0.1455 -0.0486 0.0077 -0.1186 -0.0311 0.0613 -0.1516 -0.0248 0.0080 -0.1524 0.0258 -0.0000 -0.1194 0.0288 0.0611 -0.1172 0.0359 0.0610 -0.1462 0.0468 0.0077 -0.1211 0.0181 0.0616 -0.0293 -0.0466 0.1400 -0.0477 0.0276 0.1400 -0.0401 0.0378 0.1400 -0.0317 0.0450 0.1400 -0.1100 0.0486 0.0589 -0.1203 -0.0235 0.0615 -0.1170 -0.0366 0.0608 0.0073 0.0914 0.0083 0.0041 0.0940 0.0002 -0.0231 -0.0760 0.0690 -0.1418 -0.0560 0.0076 -0.1363 0.0646 0.0076 -0.1421 0.0555 0.0076 -0.1132 0.0447 0.0597 -0.1532 -0.0020 0.0084 -0.1529 0.0101 0.0082 -0.1538 0.0106 0.0000 -0.1520 0.0218 0.0081 -0.1454 0.0509 -0.0000 -0.1493 0.0402 0.0000 -0.1157 0.0396 0.0607 -0.1496 0.0356 0.0079"/>
<mesh name="link1_c" vertex="0.0089 0.0543 -0.1262 -0.0004 0.0552 -0.1920 0.0002 0.0549 -0.1252 0.0518 0.0188 -0.1920 0.0552 -0.0036 -0.1920 0.0448 0.0323 -0.1920 -0.0550 -0.0603 0.0029 -0.0549 0.0040 -0.1920 -0.0537 -0.0132 -0.1920 -0.0519 -0.0805 0.0052 -0.0082 -0.1283 -0.0086 0.0001 -0.1278 -0.0143 -0.0003 -0.1294 -0.0042 -0.0465 -0.1072 -0.0003 -0.0449 -0.1074 0.0121 -0.0459 0.0306 -0.1920 -0.0379 0.0400 -0.1920 0.0077 -0.0546 -0.1920 0.0232 -0.0501 -0.1920 0.0077 -0.1258 -0.0195 -0.0080 -0.0547 -0.1920 0.0483 -0.0904 0.0139 0.0454 -0.1073 0.0097 0.0506 -0.0877 0.0037 -0.0121 0.0537 -0.1920 -0.0215 0.0507 -0.1920 0.0122 0.0537 -0.1920 0.0229 0.0502 -0.1920 0.0517 0.0193 -0.1194 0.0544 0.0089 -0.1920 0.0549 -0.0006 0.0059 -0.0156 0.0528 -0.1266 -0.0308 0.0456 -0.1920 -0.0333 0.0439 -0.1261 -0.0085 -0.1254 -0.0205 -0.0225 -0.1233 -0.0146 -0.0261 -0.0487 -0.1920 -0.0429 -0.0350 -0.1920 -0.0456 -0.1078 -0.0073 -0.0424 -0.1097 -0.0140 -0.0548 -0.0006 0.0075 -0.0523 0.0175 -0.1920 -0.0318 -0.0641 0.0450 -0.0210 -0.0646 0.0509 -0.0257 -0.0005 0.0492 -0.0423 -0.0005 0.0356 -0.0431 -0.0639 0.0345 -0.0340 -0.0837 0.0389 -0.0413 -0.0845 0.0306 -0.0491 -0.0883 0.0127 0.0038 -0.0890 0.0505 0.0099 -0.0648 0.0542 -0.0011 -0.0655 0.0550 -0.0059 -0.0921 0.0497 -0.0340 -0.1075 0.0317 -0.0249 -0.1075 0.0391 -0.0255 -0.1144 0.0308 0.0033 -0.1110 0.0435 -0.0043 -0.1074 0.0462 -0.0089 -0.1138 0.0396 0.0117 -0.1132 0.0395 0.0137 -0.1072 0.0444 0.0138 -0.1194 0.0305 0.0218 -0.1113 0.0373 0.0406 -0.0644 0.0371 0.0465 -0.0647 0.0293 0.0460 -0.0005 0.0304 0.0089 -0.1282 -0.0092 0.0049 -0.1294 0.0009 0.0179 -0.1267 -0.0048 -0.0112 -0.1225 0.0262 -0.0027 -0.1206 0.0315 0.0371 -0.0407 -0.1920 0.0496 -0.0248 -0.1920 0.0426 -0.1099 -0.0124 0.0429 -0.1074 0.0177 0.0393 -0.1074 0.0247 0.0345 -0.1144 0.0203 0.0447 -0.0911 0.0225 0.0306 -0.1129 0.0281 0.0333 -0.1073 0.0325 0.0535 -0.0622 0.0127 0.0519 -0.0005 0.0186 0.0280 0.0474 -0.1265 0.0176 0.0522 -0.1267 0.0343 0.0432 -0.1920 0.0456 0.0309 -0.1236 0.0322 -0.0005 0.0451 0.0240 -0.0647 0.0495 0.0329 -0.0643 0.0442 0.0214 -0.0843 0.0470 -0.0254 0.0488 -0.1267 -0.0089 0.0542 -0.1260 -0.0087 -0.0643 0.0544 -0.0143 -0.0848 0.0495 -0.0408 -0.1136 -0.0036 -0.0287 -0.1197 -0.0163 -0.0229 -0.1250 -0.0007 -0.0309 -0.1209 -0.0022 -0.0532 -0.0620 0.0143 -0.0230 -0.0850 0.0461 0.0113 -0.0911 0.0490 -0.0146 -0.1074 0.0442 0.0043 -0.1074 0.0462 0.0039 -0.1182 0.0350 0.0039 -0.1251 0.0226 0.0042 -0.1279 0.0137 0.0174 -0.1244 0.0173 0.0401 -0.0901 0.0304 0.0323 -0.0854 0.0399 0.0179 -0.1244 -0.0166 0.0254 -0.1209 -0.0176 0.0455 -0.1085 -0.0057 0.0405 -0.1130 0.0089 0.0207 -0.1252 0.0083 0.0305 -0.1212 0.0034 0.0375 -0.1163 -0.0036 0.0267 -0.1229 -0.0077 -0.0180 -0.1187 0.0296 -0.0283 -0.1183 0.0207 0.0347 -0.1163 -0.0146 0.0216 -0.1164 0.0306 0.0514 -0.0639 0.0195 0.0550 -0.0607 0.0036 0.0375 0.0405 -0.1257 0.0121 -0.0005 0.0539 0.0227 -0.1075 0.0405 -0.0503 -0.0005 0.0225 -0.0427 -0.1113 0.0061 -0.0389 -0.1129 0.0145 -0.0352 -0.1116 0.0244 -0.0339 -0.1176 -0.0126 -0.0113 -0.1285 0.0003 -0.0155 -0.1266 -0.0104 -0.0328 -0.1192 0.0078 -0.0534 0.0136 -0.1185 -0.0501 0.0227 -0.1221 -0.0458 0.0306 -0.1235 -0.0397 0.0381 -0.1252 -0.0182 -0.1119 0.0384 0.0293 -0.1202 0.0131 0.0464 -0.1074 0.0001 0.0135 -0.1278 0.0053 0.0213 -0.1204 0.0237 -0.0057 -0.0005 0.0549 -0.0493 -0.0644 0.0243 -0.0415 -0.1070 0.0214 -0.0083 -0.1267 0.0162 -0.0058 -0.1287 0.0079 -0.0192 -0.1236 0.0175 -0.0283 -0.1208 0.0132 -0.0193 -0.1258 0.0080"/>
<mesh name="link2_c" vertex="0.0370 -0.1940 0.0411 -0.0552 -0.1940 0.0051 0.0549 -0.1940 -0.0050 -0.0267 -0.1940 -0.0483 -0.0000 -0.1940 -0.0551 0.0478 -0.1940 0.0275 0.0534 -0.1940 0.0136 0.0446 -0.0117 0.1079 0.0218 -0.1940 0.0507 0.0191 -0.0172 0.1239 0.0056 -0.1940 0.0549 0.0307 -0.0161 0.1185 0.0484 -0.1233 -0.0265 0.0399 -0.1245 -0.0379 0.0548 0.0088 0.0007 -0.0179 0.0521 0.0005 -0.0025 0.0552 0.0005 -0.0034 -0.1258 -0.0549 -0.0078 0.0545 0.0645 -0.0130 -0.1940 -0.0536 0.0063 -0.0182 0.1264 -0.0106 -0.1940 0.0541 -0.0487 -0.1940 0.0260 -0.0374 -0.1940 0.0407 -0.0439 -0.0118 0.1086 -0.0367 -0.0152 0.1146 -0.0549 0.0046 0.0611 -0.0518 0.0022 0.0817 -0.0514 0.0133 0.0748 0.0550 0.0018 0.0601 0.0541 0.0094 0.0628 0.0518 0.0016 0.0816 0.0463 -0.0030 0.1075 0.0486 0.0102 0.0933 0.0331 0.0137 0.1177 0.0260 0.0097 0.1227 0.0364 0.0033 0.1173 0.0379 -0.0147 0.1136 0.0119 -0.0083 0.1278 0.0176 0.0043 0.1268 0.0040 0.0005 0.1295 0.0502 0.0227 0.0632 0.0286 0.0473 0.0005 0.0365 0.0411 0.0655 0.0391 0.0388 0.0005 0.0034 0.0550 0.0644 0.0136 0.0534 0.0005 0.0534 -0.1187 -0.0135 0.0311 -0.1261 -0.0455 0.0373 -0.1940 -0.0406 0.0160 -0.1940 -0.0529 0.0458 -0.1940 -0.0306 -0.0139 -0.1264 -0.0533 -0.0277 -0.1262 -0.0477 -0.0431 -0.1238 -0.0343 -0.0467 -0.1940 -0.0294 -0.0500 -0.1217 -0.0233 -0.0238 -0.1940 0.0497 -0.0152 -0.0172 0.1251 -0.0035 -0.0167 0.1271 -0.0440 0.0333 0.0005 -0.0512 0.0206 0.0005 -0.0452 0.0314 0.0635 -0.0214 0.0509 0.0646 -0.0512 0.0204 0.0628 -0.0362 0.0416 0.0645 -0.0252 0.0449 0.0847 0.0459 0.0067 0.1077 0.0425 0.0188 0.1077 0.0366 0.0285 0.1075 0.0317 0.0340 0.1071 0.0249 0.0314 0.1144 0.0242 0.0191 0.1210 0.0342 0.0225 0.1135 0.0278 0.0253 0.1163 0.0298 -0.0087 0.1209 0.0446 0.0322 0.0640 0.0494 0.0174 0.0790 0.0476 0.0280 0.0005 0.0212 -0.1266 -0.0508 0.0115 -0.1261 -0.0538 0.0161 0.0528 0.0641 0.0283 -0.1940 -0.0472 0.0518 -0.1940 -0.0191 -0.0358 -0.1258 -0.0418 -0.0519 -0.1940 -0.0184 -0.0545 -0.1940 -0.0082 -0.0534 -0.1181 -0.0132 -0.0255 -0.0162 0.1214 -0.0463 0.0070 0.1068 -0.0256 0.0080 0.1233 -0.0150 0.0114 0.1266 -0.0237 0.0215 0.1204 -0.0323 0.0158 0.1176 0.0008 -0.0074 0.1291 -0.0100 -0.0011 0.1287 0.0090 0.0127 0.1276 -0.0465 0.0230 0.0822 -0.0396 0.0333 0.0831 -0.0375 0.0275 0.1073 -0.0321 0.0450 0.0005 0.0394 0.0156 0.1120 0.0260 0.0387 0.1069 0.0170 0.0287 0.1195 0.0393 -0.0059 0.1146 0.0241 -0.0041 0.1245 0.0439 0.0240 0.0918 0.0400 0.0326 0.0840 0.0035 -0.1256 -0.0549 0.0287 0.0470 0.0648 0.0114 0.0501 0.0856 -0.0548 0.0064 0.0006 -0.0381 -0.1940 -0.0398 -0.0314 -0.0090 0.1200 -0.0209 -0.0005 0.1258 -0.0303 0.0023 0.1213 -0.0375 -0.0031 0.1164 -0.0425 0.0183 0.1077 -0.0144 0.0199 0.1243 0.0087 0.0457 0.1073 -0.0028 0.0463 0.1074 0.0029 0.0405 0.1138 0.0031 0.0326 0.1200 -0.0095 0.0376 0.1153 -0.0313 0.0410 0.0840 -0.0245 0.0395 0.1075 -0.0069 0.0077 0.1286 0.0138 0.0205 0.1244 0.0003 0.0235 0.1248 -0.0086 0.0509 0.0846 -0.0130 0.0448 0.1071 -0.0058 0.0431 0.1110 -0.0179 0.0426 0.1080 0.0204 0.0372 0.1119 0.0197 0.0421 0.1073 0.0200 0.0467 0.0881 -0.0141 -0.0096 0.1272 -0.0362 0.0073 0.1168 -0.0462 -0.0037 0.1076 -0.0441 0.0154 0.1071 -0.0118 0.0287 0.1210 0.0020 0.0512 0.0867 -0.0321 0.0257 0.1133 -0.0267 0.0325 0.1124 -0.0312 0.0344 0.1074 0.0026 0.0086 0.1289 -0.0198 0.0475 0.0851 0.0120 0.0395 0.1132 -0.0388 0.0166 0.1122 -0.0172 0.0324 0.1171 -0.0043 0.0171 0.1269 -0.0428 0.0054 0.1113"/>
<mesh name="link3_c" vertex="0.1065 0.0656 0.0469 0.1120 0.0006 0.0467 0.1160 0.0665 0.0406 0.0188 -0.0518 -0.1210 0.0330 -0.0444 -0.1210 0.1376 0.0006 -0.0052 0.0095 0.0550 -0.1210 0.0986 0.1011 -0.0330 0.0351 0.0430 -0.1210 0.1139 0.0915 -0.0344 0.1205 0.0005 0.0401 0.0051 -0.0449 -0.0383 0.0919 0.0006 0.0545 0.0822 0.0006 0.0552 0.0854 0.0660 0.0526 0.0057 -0.0549 -0.1210 0.0019 -0.0545 -0.1019 -0.0071 -0.0547 -0.1210 -0.0257 -0.0490 -0.1210 -0.0371 0.0410 -0.1210 -0.0167 0.0528 -0.1210 -0.0546 -0.0076 -0.1210 -0.0496 0.0247 -0.1210 0.1369 0.0005 0.0102 0.1324 0.0006 0.0238 0.0112 -0.0510 -0.0756 0.0523 0.0901 0.0363 0.0413 0.0895 0.0229 -0.0386 0.0126 -0.0296 0.0511 0.0672 0.0420 0.0715 0.0006 0.0542 0.0694 0.0655 0.0510 0.0593 0.0006 0.0501 0.1282 0.0930 -0.0047 0.1301 0.0867 -0.0083 0.1248 0.0913 -0.0199 0.0780 0.1010 -0.0368 0.1211 0.0850 -0.0298 0.1300 0.0654 -0.0228 0.1246 0.0658 -0.0316 0.0463 -0.0302 -0.1210 0.1292 0.0008 -0.0296 0.0549 -0.0078 -0.1210 0.1259 0.0659 0.0300 -0.0061 -0.0433 -0.0347 -0.0159 -0.0384 -0.0310 0.1273 0.0005 0.0322 0.0778 0.0858 0.0484 0.1161 0.0862 0.0348 0.0902 0.0923 0.0457 0.0758 0.0924 0.0456 0.1025 0.0006 0.0515 0.0138 -0.0528 -0.1012 0.0046 -0.0522 -0.0789 -0.0468 -0.0295 -0.1210 -0.0379 -0.0403 -0.1209 -0.0451 -0.0296 -0.0924 -0.0368 -0.0387 -0.0868 0.0499 0.0238 -0.1210 -0.0516 -0.0194 -0.1210 0.0454 0.1009 -0.0025 0.0638 0.1069 -0.0125 0.1352 0.0658 -0.0013 -0.0546 0.0089 -0.1210 -0.0433 0.0127 -0.0381 -0.0433 0.0014 -0.0336 -0.0379 0.0027 -0.0265 0.0512 0.0009 0.0455 -0.0285 -0.0296 -0.0302 -0.0360 -0.0229 -0.0326 -0.0337 -0.0309 -0.0398 -0.0396 -0.0112 -0.0304 -0.0348 -0.0139 -0.0262 0.0637 0.0906 0.0432 0.0701 0.1010 0.0350 0.1144 0.1010 -0.0191 0.1194 0.1009 0.0004 0.0900 0.1009 0.0361 0.1047 0.0935 0.0400 0.0747 0.1092 -0.0138 0.1350 0.0006 -0.0173 0.0073 -0.0478 -0.0522 -0.0083 -0.0537 -0.0989 0.0971 0.0663 0.0505 -0.0289 -0.0460 -0.0981 0.0544 0.0090 -0.1210 -0.0510 -0.0116 -0.0766 -0.0477 -0.0074 -0.0519 -0.0515 0.0010 -0.0709 -0.0520 -0.0168 -0.1023 -0.0511 0.0166 -0.0900 -0.0528 0.0082 -0.0874 -0.0480 0.0259 -0.1016 0.0531 0.1009 0.0225 0.1268 0.0928 0.0128 0.1304 0.0869 0.0053 -0.0544 0.0020 -0.0997 -0.0462 0.0028 -0.0416 -0.0398 0.0209 -0.0371 -0.0226 -0.0338 -0.0297 -0.0302 -0.0231 -0.0266 -0.0444 -0.0087 -0.0385 -0.0393 -0.0042 -0.0281 0.0593 0.0662 0.0472 0.1164 0.1009 0.0143 0.1227 0.0937 0.0214 0.0991 0.1087 -0.0057 0.0867 0.1099 -0.0120 0.0928 0.1103 0.0009 0.0638 0.1083 0.0007 0.0853 0.1087 0.0171 0.0822 0.1076 -0.0204 0.0829 0.1112 -0.0016 0.1331 0.0661 -0.0142 -0.0039 -0.0497 -0.0601 0.1042 0.0864 0.0433 -0.0389 -0.0334 -0.0699 -0.0414 -0.0268 -0.0570 -0.0188 -0.0516 -0.1079 -0.0454 -0.0183 -0.0555 -0.0484 0.0115 -0.0598 -0.0450 0.0250 -0.0706 -0.0378 0.0333 -0.0635 -0.0404 0.0351 -0.0867 -0.0397 0.0379 -0.1070 0.0471 0.1009 0.0104 0.1242 0.0866 0.0244 -0.0541 -0.0052 -0.0979 -0.0368 0.0272 -0.0404 0.1145 0.0938 0.0321 0.1016 0.1077 0.0067 0.0926 0.1082 -0.0159 0.0666 0.1079 0.0114 0.0763 0.1083 0.0176 0.0761 0.1101 0.0095 0.0726 0.1104 0.0001 -0.0041 -0.0528 -0.0821 -0.0406 -0.0190 -0.0368 -0.0481 -0.0216 -0.0803 -0.0459 0.0183 -0.0582 0.1332 0.0662 0.0144 0.1069 0.1010 0.0279 0.0912 0.1094 0.0126 -0.0252 -0.0370 -0.0370 -0.0132 -0.0430 -0.0377 -0.0195 -0.0423 -0.0436 -0.0132 -0.0507 -0.0777 -0.0212 -0.0487 -0.0845 -0.0294 -0.0396 -0.0575 -0.0041 -0.0458 -0.0410 -0.0155 -0.0470 -0.0585 -0.0275 -0.0440 -0.0743"/>
<mesh name="link4_c" vertex="-0.0133 -0.0099 0.1090 -0.0287 -0.0230 0.1009 -0.0162 -0.0333 0.1009 -0.1036 0.1240 -0.0511 -0.1136 0.1240 -0.0457 -0.1253 0.1240 -0.0347 -0.1093 0.1240 0.0485 -0.1376 0.1240 0.0032 -0.0331 0.1240 0.0257 -0.0514 0.1240 0.0458 0.0318 0.0339 0.0917 -0.0735 0.0695 -0.0506 0.0439 -0.0336 0.0005 -0.0766 0.0398 -0.0453 -0.0860 0.0376 -0.0448 -0.0107 -0.0543 0.0006 -0.0951 0.0309 -0.0398 0.0341 -0.0436 0.0005 0.0226 -0.0504 0.0006 -0.0235 -0.0500 0.0006 -0.0223 -0.0476 0.0662 -0.0317 -0.0452 0.0009 -0.1079 0.0302 -0.0323 -0.1347 0.1240 0.0182 -0.1329 0.0853 0.0176 -0.1294 0.0959 0.0272 -0.0048 -0.0166 0.1088 -0.0370 0.0027 0.1008 -0.0152 0.0091 0.1087 -0.0326 0.0174 0.1009 -0.1204 0.1240 0.0403 -0.0320 -0.0416 0.0668 -0.1217 0.0312 0.0143 -0.0328 -0.0339 0.0900 -0.1215 0.0375 0.0223 -0.1273 0.0383 0.0060 -0.1246 0.0320 0.0033 -0.0419 -0.0209 0.0897 -0.1193 0.0435 0.0286 0.0434 -0.0139 0.0939 0.0278 -0.0243 0.1009 0.0350 -0.0292 0.0938 0.0218 0.0299 0.1009 0.0487 0.0204 0.0657 0.0450 0.0183 0.0855 0.0480 0.0033 0.0874 0.0504 -0.0229 0.0006 -0.0690 0.0885 -0.0518 0.0529 0.0018 0.0649 0.0454 -0.0267 0.0654 0.0506 -0.0147 0.0665 -0.1364 0.1240 -0.0114 -0.0277 0.1240 0.0061 0.0413 0.0324 0.0663 -0.0724 0.1240 0.0545 0.0020 0.0377 0.1008 -0.0548 0.1240 -0.0480 -0.0282 0.1240 -0.0105 -0.0371 0.1240 -0.0318 0.0551 -0.0028 0.0006 -0.0638 0.1079 -0.0515 -0.0742 0.1240 -0.0546 0.0452 0.0317 0.0011 0.0041 -0.0551 0.0006 -0.0937 0.0531 -0.0473 -0.1055 0.0423 -0.0402 -0.1050 0.0733 -0.0467 -0.1051 0.0355 -0.0378 -0.1272 0.0652 0.0239 -0.1143 0.0286 -0.0241 -0.1182 0.0290 -0.0185 -0.1205 0.0277 -0.0095 -0.1262 0.0364 -0.0092 -0.0177 -0.0435 0.0908 -0.0066 -0.0462 0.0915 -0.0922 0.1240 0.0543 -0.1291 0.1240 0.0298 -0.1367 0.1046 0.0080 -0.0013 -0.0368 0.1009 -0.0349 -0.0121 0.1009 -0.0160 0.0013 0.1091 -0.1251 0.0380 0.0148 0.0456 0.0046 0.0929 0.0367 0.0036 0.1010 0.0424 0.0183 0.0922 0.0352 -0.0108 0.1009 0.0166 -0.0076 0.1083 0.0475 -0.0096 0.0862 0.0325 0.0171 0.1010 0.0383 0.0298 0.0856 0.0540 -0.0113 0.0005 -0.1321 0.1240 -0.0240 -0.1308 0.0522 -0.0015 -0.1324 0.0634 0.0070 -0.1343 0.0743 -0.0043 -0.1307 0.0612 -0.0133 -0.1355 0.0973 -0.0117 -0.1317 0.0871 -0.0208 -0.1130 0.0603 -0.0394 -0.1220 0.1023 -0.0379 0.0543 0.0104 0.0006 -0.0861 0.1240 -0.0552 -0.0943 0.1064 -0.0535 -0.1050 0.1023 -0.0496 -0.0959 0.0384 -0.0432 -0.0977 0.0852 -0.0511 0.0226 -0.0396 0.0937 0.0134 -0.0343 0.1010 0.0264 -0.0457 0.0657 -0.0073 -0.0521 0.0669 -0.1283 0.0524 0.0154 -0.1180 0.0368 -0.0272 -0.1207 0.0267 0.0031 -0.0262 -0.0390 0.0905 -0.0058 0.0182 0.1081 0.0153 0.0100 0.1084 0.0028 0.0123 0.1099 0.0089 0.0025 0.1105 -0.1353 0.0842 0.0062 -0.1368 0.0990 -0.0037 -0.1222 0.0955 0.0369 -0.0043 0.0030 0.1111 0.0038 -0.0071 0.1108 0.0436 -0.0202 0.0870 0.0387 -0.0299 0.0845 -0.1338 0.1079 -0.0192 -0.1298 0.1062 -0.0277 -0.1244 0.0825 -0.0326 -0.1280 0.0398 -0.0044 0.0502 0.0231 0.0006 -0.0824 0.0929 -0.0539 -0.1144 0.0878 -0.0430 0.0071 -0.0452 0.0930 0.0186 -0.0444 0.0869 0.0290 -0.0393 0.0848 0.0380 -0.0365 0.0653 0.0150 -0.0531 0.0006 -0.1231 0.0358 -0.0177 -0.1196 0.0540 -0.0315 0.0077 0.0172 0.1082 0.0192 0.0016 0.1080 -0.1220 0.0745 0.0337 0.0041 -0.0190 0.1079 -0.0725 0.1058 -0.0539 -0.0810 0.0566 -0.0492 0.0057 -0.0482 0.0861 0.0092 -0.0521 0.0655 -0.1236 0.0421 -0.0211 -0.1138 0.0387 -0.0328 0.0129 -0.0151 0.1078 -0.0872 0.0796 -0.0524 -0.1271 0.0647 -0.0239"/>
<mesh name="link5_c0" vertex="0.0209 0.0509 -0.2590 0.0510 0.0207 -0.2590 -0.0435 0.0337 -0.2590 -0.0520 -0.0179 -0.2590 0.0504 -0.0220 -0.2590 0.0336 -0.0435 -0.2590 -0.0177 -0.0521 -0.2590 0.0291 0.0954 -0.1335 0.0289 0.0931 -0.1472 0.0226 0.0976 -0.1339 -0.0218 0.0505 -0.2590 -0.0243 0.0854 -0.1884 0.0123 -0.0517 -0.2244 0.0504 -0.0049 -0.2106 -0.0294 0.0824 -0.1759 -0.0519 -0.0050 -0.2197 -0.0470 -0.0090 -0.1969 -0.0382 0.0505 -0.1679 0.0292 0.0466 -0.2590 0.0466 0.0292 -0.2590 0.0263 0.0851 -0.1836 -0.0051 -0.0520 -0.2196 -0.0346 -0.0428 -0.2590 -0.0383 -0.0382 -0.2244 -0.0263 -0.0470 -0.2242 -0.0135 -0.0473 -0.2076 0.0459 -0.0302 -0.2590 0.0454 -0.0301 -0.2291 0.0286 -0.0426 -0.2115 0.0369 -0.0290 -0.1996 0.0504 0.0172 -0.2149 0.0499 -0.0133 -0.2154 0.0119 -0.0426 -0.1991 0.0318 0.0742 -0.1391 0.0288 0.0673 -0.1354 0.0236 0.0637 -0.1333 0.0458 -0.0083 -0.1940 0.0455 0.0133 -0.1876 -0.0231 0.0893 -0.1755 -0.0525 0.0165 -0.2590 0.0252 0.0876 -0.1796 0.0503 0.0213 -0.2239 0.0499 -0.0221 -0.2335 0.0162 -0.0467 -0.2078 0.0503 0.0129 -0.2105 -0.0231 0.0535 -0.1460 -0.0519 0.0167 -0.2333 0.0227 0.0845 -0.1924 0.0126 0.0879 -0.1890 -0.0301 0.0532 -0.1514 -0.0302 -0.0205 -0.1865 0.0373 -0.0119 -0.1863 0.0288 -0.0074 -0.1780 0.0216 0.0938 -0.1568 -0.0096 0.0832 -0.2023 0.0125 0.0830 -0.2020 0.0201 0.0836 -0.1970 -0.0175 -0.0335 -0.1909 -0.0422 -0.0253 -0.2026 0.0414 -0.0121 -0.1905 0.0080 -0.0254 -0.1821 0.0207 -0.0208 -0.1820 -0.0141 -0.0165 -0.1776 -0.0223 -0.0028 -0.1730"/>
<mesh name="link5_c1" vertex="0.0257 0.0885 -0.1752 0.0388 0.0534 -0.1755 -0.0395 0.0504 -0.1769 -0.0330 0.0720 -0.1761 -0.0269 0.0881 -0.1751 -0.0096 0.1067 -0.0953 -0.0306 0.1071 -0.0577 0.0296 0.1077 -0.0578 0.0281 0.0828 -0.0586 0.0284 0.0504 -0.1519 -0.0144 0.0754 -0.0643 0.0173 0.0757 -0.0643 -0.0386 0.0548 -0.1768 -0.0290 0.0939 -0.1426 -0.0284 0.0905 -0.1615 -0.0227 0.1067 -0.0812 -0.0187 0.0926 -0.1659 0.0282 0.0873 -0.1711 0.0277 0.0889 -0.1705 -0.0332 0.0528 -0.1560 0.0244 0.0794 -0.0591 -0.0280 0.0862 -0.1752 -0.0292 0.0978 -0.1190 -0.0140 0.1019 -0.1189 -0.0267 0.0923 -0.1565 0.0172 0.0928 -0.1660 -0.0382 0.0505 -0.1679 -0.0285 0.0834 -0.0585 -0.0299 0.1068 -0.0623 -0.0228 0.1017 -0.1094 0.0257 0.1065 -0.0765 0.0123 0.1066 -0.0906 -0.0050 0.1022 -0.1236 -0.0251 0.0799 -0.0592 0.0292 0.0971 -0.1236 0.0035 0.1017 -0.1236 0.0289 0.1065 -0.0672 0.0216 0.0929 -0.1613 0.0036 0.1067 -0.0953 0.0216 0.0972 -0.1378 0.0255 0.0969 -0.1330"/>
<mesh name="link5_c2" vertex="-0.0173 0.0158 0.0447 -0.0440 0.0158 -0.0190 0.0456 0.0158 -0.0145 0.0164 0.0158 -0.0450 -0.0177 0.0158 -0.0445 -0.0054 0.1115 -0.0679 -0.0175 0.0981 0.0491 -0.0050 0.0704 0.0495 -0.0437 0.0158 0.0195 0.0326 0.0158 -0.0350 0.0466 0.0158 0.0111 -0.0477 0.1050 -0.0149 -0.0306 0.1071 -0.0577 -0.0285 0.0834 -0.0585 0.0162 0.0994 0.0488 -0.0388 0.0158 0.0281 -0.0221 0.1110 -0.0574 0.0462 0.1053 -0.0190 0.0316 0.0977 -0.0577 0.0296 0.1077 -0.0578 0.0461 0.1082 0.0063 0.0085 0.1112 -0.0678 0.0209 0.1115 -0.0574 0.0367 0.0158 -0.0307 0.0281 0.0828 -0.0586 0.0458 0.1035 0.0191 0.0456 0.1010 0.0235 -0.0478 0.0747 0.0025 -0.0474 0.1037 0.0150 -0.0261 0.0158 -0.0401 0.0165 0.0158 0.0450 -0.0432 0.1005 0.0280 -0.0261 0.0158 0.0401 -0.0137 0.1252 -0.0191 -0.0223 0.1251 -0.0101 -0.0219 0.1253 0.0153 -0.0325 0.1205 -0.0103 0.0310 0.0928 -0.0581 0.0244 0.0794 -0.0591 0.0417 0.0158 0.0237 -0.0473 0.1014 0.0193 -0.0340 0.1075 0.0312 -0.0298 0.1218 0.0148 -0.0132 0.1126 0.0399 0.0130 0.1254 0.0261 0.0117 0.1215 0.0314 0.0284 0.1122 0.0314 0.0250 0.0158 0.0408 -0.0338 0.1165 0.0187 -0.0090 0.1085 0.0445 0.0209 0.1256 -0.0102 0.0281 0.1212 0.0188 0.0202 0.1037 0.0443 0.0161 0.0894 0.0487 0.0124 0.1254 -0.0192 0.0289 0.1208 -0.0144 0.0412 0.1032 0.0274 0.0206 0.1258 0.0155 0.0119 0.1081 0.0441 0.0461 0.1081 -0.0103 0.0415 0.1118 -0.0146 0.0330 0.0992 0.0400 0.0330 0.1218 -0.0017 0.0371 0.0996 0.0360"/>
<mesh name="link6_c" vertex="0.0824 -0.0514 -0.0440 0.0536 -0.0512 -0.0311 -0.0109 -0.0471 -0.0143 0.0528 -0.0512 0.0318 -0.0224 -0.0119 0.0511 -0.0074 -0.0237 0.0541 -0.0151 0.0201 0.0527 -0.0051 0.0241 0.0544 0.0151 0.0241 0.0562 0.0743 0.0748 0.0339 0.0156 -0.0240 0.0563 0.0962 -0.0512 0.0433 0.0434 -0.0178 0.0551 0.1114 0.0723 0.0156 0.1087 0.0741 -0.0114 0.1000 0.0753 0.0241 0.1100 0.0681 -0.0272 0.0954 0.0703 -0.0357 0.1001 0.0752 -0.0239 0.1240 -0.0512 0.0255 0.0404 0.0188 0.0555 -0.0252 0.0403 0.0220 0.0578 0.0813 0.0004 -0.0289 0.0389 -0.0147 0.0556 0.0795 0.0122 0.0657 0.0813 0.0133 -0.0232 0.0394 0.0313 -0.0469 0.0107 -0.0148 -0.0480 -0.0032 -0.0147 0.0824 0.0727 -0.0362 -0.0404 0.0263 -0.0148 0.0840 -0.0512 0.0440 -0.0145 -0.0429 0.0320 -0.0171 -0.0355 0.0407 -0.0092 -0.0466 0.0217 -0.0300 -0.0360 0.0290 -0.0439 -0.0198 -0.0147 -0.0351 -0.0332 -0.0148 -0.0250 -0.0412 -0.0147 0.0901 0.0715 0.0361 0.1024 0.0681 0.0338 0.0783 0.0795 0.0243 -0.0181 0.0347 0.0405 -0.0315 0.0290 0.0358 -0.0276 0.0214 0.0438 0.1139 0.0704 -0.0160 0.1213 0.0633 -0.0151 0.1202 0.0663 -0.0069 0.1263 0.0584 -0.0002 0.1129 0.0455 -0.0332 0.1095 0.0107 -0.0384 0.1034 0.0421 -0.0389 0.1299 -0.0512 -0.0143 0.1223 -0.0512 -0.0279 0.1259 0.0202 -0.0222 0.1313 0.0094 -0.0080 0.1322 -0.0512 0.0014 0.1314 0.0219 0.0062 0.1122 -0.0512 0.0372 0.1215 0.0184 0.0287 0.1039 0.0127 0.0410 -0.0350 0.0314 0.0285 0.0623 0.0778 0.0241 0.0861 0.0495 -0.0409 0.0599 0.0802 -0.0155 -0.0446 -0.0164 0.0284 -0.0470 -0.0014 0.0297 -0.0318 -0.0254 0.0387 -0.0201 -0.0431 0.0212 -0.0404 0.0149 0.0355 0.0885 0.0768 0.0280 0.1092 -0.0512 -0.0388 0.0971 -0.0512 -0.0431 0.1291 0.0453 -0.0066 0.1036 0.0656 -0.0339 0.1171 0.0206 -0.0329 0.1176 0.0591 -0.0249 0.1273 0.0180 0.0193 0.1139 0.0194 0.0354 0.1189 0.0524 0.0266 0.0996 0.0486 0.0393 0.1180 0.0684 0.0088 0.1214 0.0631 0.0152 0.1106 0.0678 0.0270 0.0967 0.0143 -0.0432 0.0701 0.0761 -0.0309 0.0672 0.0817 -0.0074 -0.0376 -0.0283 0.0285 -0.0359 0.0057 0.0421 -0.0430 0.0202 0.0279 0.1282 0.0500 0.0057 0.1244 0.0487 -0.0182 0.1293 -0.0512 0.0156 0.1098 0.0460 0.0351 0.0833 0.0204 -0.0434 0.0773 0.0796 -0.0235 -0.0397 -0.0107 0.0374 -0.0237 0.0076 0.0507 -0.0467 0.0079 0.0280 0.1248 0.0434 0.0195 0.1201 0.0426 -0.0274 0.0868 0.0768 -0.0291"/>
<mesh name="link7_c" vertex="0.0221 0.0224 0.1068 0.0245 -0.0186 0.1068 0.0311 -0.0015 0.1068 0.0776 0.0357 0.0960 0.0334 -0.0287 0.0967 -0.0439 0.0024 0.0966 -0.0308 -0.0037 0.1068 -0.0430 0.0090 0.0968 0.0020 -0.0438 0.0968 0.0085 -0.0433 0.0521 0.0084 -0.0432 0.0966 0.0069 -0.0299 0.1068 -0.0285 0.0114 0.1068 -0.0239 -0.0194 0.1068 0.0271 -0.0345 0.0968 0.0215 -0.0383 0.0967 0.0277 -0.0343 0.0521 0.0160 -0.0261 0.1068 -0.0005 0.0308 0.1068 0.0353 0.0775 0.0961 0.0352 0.0794 0.0938 -0.0275 0.0342 0.0968 -0.0029 0.0438 0.0520 0.0312 0.0312 0.0520 -0.0215 -0.0384 0.0520 0.0438 -0.0035 0.0520 0.0638 0.0558 0.0764 0.0497 0.0698 0.0766 0.0346 -0.0272 0.0521 0.0808 0.0367 0.0823 0.0809 0.0391 0.0800 0.0813 0.0397 0.0858 0.0791 0.0351 0.0945 0.0183 -0.0401 0.0521 -0.0390 -0.0187 0.0976 -0.0433 0.0085 0.0521 -0.0400 0.0185 0.0521 -0.0440 -0.0016 0.0521 -0.0366 0.0245 0.0966 -0.0225 0.0207 0.1068 -0.0026 -0.0439 0.0967 -0.0112 -0.0423 0.0970 -0.0353 -0.0407 0.0846 -0.0118 -0.0424 0.0521 -0.0407 -0.0355 0.0847 -0.0427 -0.0104 0.0521 -0.0370 -0.0239 0.0521 -0.0053 -0.0303 0.1068 -0.0200 -0.0388 0.0972 -0.0146 0.0270 0.1068 0.0623 0.0559 0.0958 0.0670 0.0562 0.0915 0.0731 0.0504 0.0886 0.0587 0.0657 0.0883 0.0353 0.0799 0.0794 0.0651 0.0591 0.0816 0.0548 0.0693 0.0824 0.0137 0.0420 0.0520 -0.0232 0.0375 0.0521 -0.0288 0.0333 0.0521 0.0425 0.0121 0.0520 0.0793 0.0370 0.0766 0.0406 -0.0172 0.0520 0.0730 0.0471 0.0773 0.0809 0.0373 0.0904 -0.0300 -0.0322 0.0520 -0.0133 0.0419 0.0520 0.0150 -0.0412 0.0968 -0.0434 -0.0066 0.0968 -0.0397 -0.0363 0.0888 -0.0379 -0.0380 0.0897 -0.0319 0.0302 0.0967 -0.0401 0.0177 0.0969 -0.0010 -0.0440 0.0521 -0.0157 -0.0262 0.1068 0.0467 0.0755 0.0906 0.0400 0.0812 0.0858 0.0499 0.0697 0.0949 0.0668 0.0540 0.0944 0.0771 0.0452 0.0822 0.0548 0.0679 0.0791 0.0458 0.0751 0.0784 0.0397 0.0811 0.0816 0.0382 0.0805 0.0784 0.0369 0.0794 0.0767 0.0800 0.0363 0.0781 0.0798 0.0386 0.0778 0.0804 0.0391 0.0925 -0.0364 -0.0395 0.0891 -0.0345 0.0275 0.0521 0.0551 0.0675 0.0928 0.0390 0.0796 0.0937 0.0369 0.0790 0.0950 0.0382 0.0805 0.0928 0.0394 0.0811 0.0894 0.0742 0.0479 0.0797 0.0726 0.0487 0.0931 0.0378 0.0811 0.0826 0.0644 0.0580 0.0783 0.0790 0.0383 0.0947 0.0375 0.0810 0.0893 0.0798 0.0371 0.0941"/>
<mesh name="hand_c" vertex="0.0019 -0.0455 -0.0257 -0.0009 -0.0825 -0.0259 -0.0015 -0.0459 -0.0259 0.0230 0.0779 -0.0074 -0.0280 0.0418 -0.0064 -0.0316 -0.0020 0.0012 -0.0260 0.0758 -0.0051 0.0125 -0.1002 0.0569 0.0012 -0.1003 0.0586 -0.0000 -0.1040 0.0057 0.0099 0.1000 0.0583 -0.0045 0.1004 0.0581 -0.0016 0.0975 0.0623 -0.0008 0.0803 -0.0073 0.0224 0.0834 -0.0055 -0.0228 0.0802 -0.0069 -0.0213 0.0909 0.0010 -0.0236 0.0912 0.0046 -0.0207 0.0947 0.0095 -0.0003 0.0946 0.0076 -0.0002 0.0910 0.0006 -0.0245 0.0859 -0.0018 -0.0227 0.0854 -0.0041 -0.0247 0.0767 -0.0069 -0.0001 0.0928 0.0660 -0.0144 0.0913 0.0657 -0.0005 -0.0929 0.0660 0.0135 0.0927 0.0657 0.0131 -0.0941 0.0647 0.0005 -0.0967 0.0631 -0.0093 -0.1000 0.0585 -0.0130 -0.0925 0.0657 -0.0175 -0.0979 0.0517 -0.0171 -0.0955 0.0221 -0.0126 0.0937 0.0652 -0.0160 0.0932 0.0636 0.0248 0.0744 -0.0072 0.0280 0.0420 -0.0063 0.0193 0.0985 0.0449 0.0171 0.0991 0.0543 0.0186 0.0946 0.0566 0.0207 0.0937 0.0433 0.0156 0.1002 0.0547 0.0162 0.1003 0.0459 0.0215 0.0918 0.0027 0.0223 0.0882 -0.0019 0.0213 0.0943 0.0089 -0.0003 0.0866 -0.0042 0.0154 0.0929 0.0646 0.0167 0.0901 0.0644 0.0134 -0.0919 0.0657 -0.0155 -0.0907 0.0652 -0.0140 -0.1001 0.0560 -0.0168 -0.0919 0.0063 -0.0168 -0.0875 -0.0012 0.0036 -0.1012 -0.0126 -0.0000 -0.1037 -0.0092 0.0000 -0.0995 -0.0172 0.0031 -0.0880 -0.0240 0.0166 -0.0851 -0.0039 0.0170 -0.0968 0.0303 0.0316 -0.0019 0.0012 0.0176 -0.0974 0.0520 0.0162 -0.0995 0.0516 0.0158 -0.0994 0.0550 0.0018 -0.0840 -0.0255 -0.0146 0.1002 0.0557 -0.0170 0.0994 0.0541 -0.0316 -0.0006 0.0060 -0.0173 -0.0907 0.0631 -0.0253 0.0821 0.0052 0.0245 0.0817 -0.0051 0.0247 0.0857 -0.0012 0.0316 -0.0006 0.0062 0.0254 0.0812 0.0035 0.0171 -0.0893 0.0636 0.0198 0.0970 0.0209 -0.0000 0.0985 0.0271 -0.0036 -0.1012 -0.0126 -0.0032 -0.0878 -0.0239 -0.0165 -0.0822 -0.0051 -0.0166 -0.0986 0.0547 -0.0146 -0.0934 0.0645 -0.0160 -0.0996 0.0493 0.0170 -0.0916 0.0056 0.0035 -0.1027 -0.0080 0.0176 -0.0938 0.0584 0.0038 -0.0830 -0.0244 -0.0006 -0.0880 -0.0250 -0.0191 0.0977 0.0246 -0.0218 0.0954 0.0218 -0.0182 0.0995 0.0438 -0.0192 0.0973 0.0506 -0.0184 0.0920 0.0584 -0.0230 0.0929 0.0099 0.0260 0.0753 -0.0050 0.0239 0.0904 0.0044 -0.0036 -0.0836 -0.0246 -0.0034 -0.1026 -0.0090 0.0157 -0.0918 0.0649 -0.0168 0.0903 0.0643 0.0227 0.0937 0.0143"/>
<mesh name="finger_0" vertex="-0.0104 0.0263 0.0002 0.0104 0.0263 0.0001 -0.0104 0.0025 0.0001 0.0104 0.0025 0.0002 -0.0048 0.0263 0.0038 -0.0104 0.0252 0.0192 0.0104 0.0253 0.0190 -0.0089 0.0141 0.0500 -0.0104 0.0128 0.0189 -0.0088 0.0095 0.0501 -0.0055 0.0095 0.0537 0.0055 0.0097 0.0539 -0.0053 0.0143 0.0538 0.0055 0.0094 0.0536 0.0049 0.0025 0.0018 -0.0049 0.0263 0.0018 0.0048 0.0263 0.0039 -0.0103 0.0263 0.0018 0.0105 0.0081 0.0017 0.0105 0.0107 0.0038 0.0104 0.0116 0.0177 -0.0105 0.0177 0.0193 -0.0078 0.0142 0.0523 0.0077 0.0095 0.0522 0.0065 0.0143 0.0532 0.0090 0.0141 0.0497 0.0088 0.0095 0.0502 0.0048 0.0143 0.0538 -0.0104 0.0116 0.0178 -0.0103 0.0026 0.0018 -0.0049 0.0026 0.0039 0.0049 0.0025 0.0038 -0.0105 0.0081 0.0017 -0.0105 0.0107 0.0038 0.0103 0.0026 0.0018 0.0049 0.0263 0.0018 0.0105 0.0208 0.0017 0.0105 0.0172 0.0047 0.0105 0.0170 0.0177 -0.0105 0.0170 0.0177 -0.0084 0.0097 0.0515 0.0085 0.0144 0.0505 -0.0049 0.0025 0.0018 -0.0105 0.0208 0.0017 0.0103 0.0263 0.0018 0.0105 0.0177 0.0193 -0.0071 0.0095 0.0528 0.0082 0.0141 0.0519 0.0104 0.0126 0.0188"/>
</asset>
<worldbody>
<geom name="table" type="box" pos="0.27 0 -0.02" size="0.45 0.57 0.02" contype="1" conaffinity="3" condim="4" friction="0.7 0.004 0.0002"/>
<body name="block0" pos="0.45 -0.2 0.026">
<freejoint/>
<geom name="block0" type="box" size="0.026 0.026 0.026" mass="0.07" contype="1" conaffinity="3" condim="4" friction="0.9 0.004 0.0002" solref="0.006 1" solimp="0.95 0.99 0.001"/>
</body>
<body name="block1" pos="0.45 -0.1 0.026">
<freejoint/>
<geom name="block1" type="box" size="0.026 0.026 0.026" mass="0.07" contype="1" conaffinity="3" condim="4" friction="0.9 0.004 0.0002" solref="0.006 1" solimp="0.95 0.99 0.001"/>
</body>
<body name="block2" pos="0.45 0 0.026">
<freejoint/>
<geom name="block2" type="box" size="0.026 0.026 0.026" mass="0.07" contype="1" conaffinity="3" condim="4" friction="0.9 0.004 0.0002" solref="0.006 1" solimp="0.95 0.99 0.001"/>
</body>
<body name="block3" pos="0.45 0.1 0.026">
<freejoint/>
<geom name="block3" type="box" size="0.026 0.026 0.026" mass="0.07" contype="1" conaffinity="3" condim="4" friction="0.9 0.004 0.0002" solref="0.006 1" solimp="0.95 0.99 0.001"/>
</body>
<body name="block4" pos="0.45 0.2 0.026">
<freejoint/>
<geom name="block4" type="box" size="0.026 0.026 0.026" mass="0.07" contype="1" conaffinity="3" condim="4" friction="0.9 0.004 0.0002" solref="0.006 1" solimp="0.95 0.99 0.001"/>
</body>
<body name="link0" childclass="panda">
<inertial mass="0.629769" pos="-0.041018 -0.00014 0.049974"
fullinertia="0.00315 0.00388 0.004285 8.2904e-7 0.00015 8.2299e-6"/>
<geom mesh="link0_c" class="collision"/>
<body name="link1" gravcomp="1" pos="0 0 0.333">
<inertial mass="4.970684" pos="0.003875 0.002081 -0.04762"
fullinertia="0.70337 0.70661 0.0091170 -0.00013900 0.0067720 0.019169"/>
<joint name="joint1"/>
<geom mesh="link1_c" class="collision"/>
<body name="link2" gravcomp="1" quat="1 -1 0 0">
<inertial mass="0.646926" pos="-0.003141 -0.02872 0.003495"
fullinertia="0.0079620 2.8110e-2 2.5995e-2 -3.925e-3 1.0254e-2 7.04e-4"/>
<joint name="joint2" range="-1.7628 1.7628"/>
<geom mesh="link2_c" class="collision"/>
<body name="link3" gravcomp="1" pos="0 -0.316 0" quat="1 1 0 0">
<joint name="joint3"/>
<inertial mass="3.228604" pos="2.7518e-2 3.9252e-2 -6.6502e-2"
fullinertia="3.7242e-2 3.6155e-2 1.083e-2 -4.761e-3 -1.1396e-2 -1.2805e-2"/>
<geom mesh="link3_c" class="collision"/>
<body name="link4" gravcomp="1" pos="0.0825 0 0" quat="1 1 0 0">
<inertial mass="3.587895" pos="-5.317e-2 1.04419e-1 2.7454e-2"
fullinertia="2.5853e-2 1.9552e-2 2.8323e-2 7.796e-3 -1.332e-3 8.641e-3"/>
<joint name="joint4" range="-3.0718 -0.0698"/>
<geom mesh="link4_c" class="collision"/>
<body name="link5" gravcomp="1" pos="-0.0825 0.384 0" quat="1 -1 0 0">
<inertial mass="1.225946" pos="-1.1953e-2 4.1065e-2 -3.8437e-2"
fullinertia="3.5549e-2 2.9474e-2 8.627e-3 -2.117e-3 -4.037e-3 2.29e-4"/>
<joint name="joint5"/>
<geom mesh="link5_c0" class="collision"/>
<geom mesh="link5_c1" class="collision"/>
<geom mesh="link5_c2" class="collision"/>
<body name="link6" gravcomp="1" quat="1 1 0 0">
<inertial mass="1.666555" pos="6.0149e-2 -1.4117e-2 -1.0517e-2"
fullinertia="1.964e-3 4.354e-3 5.433e-3 1.09e-4 -1.158e-3 3.41e-4"/>
<joint name="joint6" range="-0.0175 3.7525"/>
<geom mesh="link6_c" class="collision"/>
<body name="link7" gravcomp="1" pos="0.088 0 0" quat="1 1 0 0">
<inertial mass="7.35522e-01" pos="1.0517e-2 -4.252e-3 6.1597e-2"
fullinertia="1.2516e-2 1.0027e-2 4.815e-3 -4.28e-4 -1.196e-3 -7.41e-4"/>
<joint name="joint7"/>
<geom mesh="link7_c" class="collision"/>
<body name="hand" gravcomp="1" pos="0 0 0.107" quat="0.9238795 0 0 -0.3826834">
<site name="tcp" pos="0 0 0.103"/>
<inertial mass="0.73" pos="-0.01 0 0.03" diaginertia="0.001 0.0025 0.0017"/>
<geom mesh="hand_c" class="collision"/>
<body name="left_finger" gravcomp="1" pos="0 0 0.0584">
<inertial mass="0.015" pos="0 0 0" diaginertia="2.375e-6 2.375e-6 7.5e-7"/>
<joint name="finger_joint1" class="finger"/>
<geom mesh="finger_0" class="collision"/>
<geom class="fingertip_pad_collision_1"/>
<geom class="fingertip_pad_collision_2"/>
<geom class="fingertip_pad_collision_3"/>
<geom class="fingertip_pad_collision_4"/>
<geom class="fingertip_pad_collision_5"/>
</body>
<body name="right_finger" gravcomp="1" pos="0 0 0.0584" quat="0 0 0 1">
<inertial mass="0.015" pos="0 0 0" diaginertia="2.375e-6 2.375e-6 7.5e-7"/>
<joint name="finger_joint2" class="finger"/>
<geom mesh="finger_0" class="collision"/>
<geom class="fingertip_pad_collision_1"/>
<geom class="fingertip_pad_collision_2"/>
<geom class="fingertip_pad_collision_3"/>
<geom class="fingertip_pad_collision_4"/>
<geom class="fingertip_pad_collision_5"/>
</body>
</body>
</body>
</body>
</body>
</body>
</body>
</body>
</body>
</body>
</worldbody>
<tendon>
<fixed name="split">
<joint joint="finger_joint1" coef="0.5"/>
<joint joint="finger_joint2" coef="0.5"/>
</fixed>
</tendon>
<equality>
<joint joint1="finger_joint1" joint2="finger_joint2" solimp="0.95 0.99 0.001" solref="0.005 1"/>
</equality>
<actuator>
<general name="a1" joint="joint1" biastype="affine" gainprm="2400" biasprm="0 -2400 -200" forcerange="-87 87"/>
<general name="a2" joint="joint2" biastype="affine" gainprm="2400" biasprm="0 -2400 -200" forcerange="-87 87"/>
<general name="a3" joint="joint3" biastype="affine" gainprm="1800" biasprm="0 -1800 -150" forcerange="-87 87"/>
<general name="a4" joint="joint4" biastype="affine" gainprm="1800" biasprm="0 -1800 -150" forcerange="-87 87"/>
<general name="a5" joint="joint5" biastype="affine" gainprm="900" biasprm="0 -900 -40" forcerange="-24 24"/>
<general name="a6" joint="joint6" biastype="affine" gainprm="900" biasprm="0 -900 -40" forcerange="-24 24"/>
<general name="a7" joint="joint7" biastype="affine" gainprm="500" biasprm="0 -500 -20" forcerange="-24 24"/>
<general name="grip" tendon="split" biastype="affine" gainprm="1600" biasprm="0 -1600 -40" ctrlrange="0 0.04" forcerange="-60 60"/>
</actuator>
</mujoco>
`;var ci=Math.SQRT1_2,Qg=[[[0,0,.333],[1,0,0,0]],[[0,0,0],[ci,-ci,0,0]],[[0,-.316,0],[ci,ci,0,0]],[[.0825,0,0],[ci,ci,0,0]],[[-.0825,.384,0],[ci,-ci,0,0]],[[0,0,0],[ci,ci,0,0]],[[.088,0,0],[ci,ci,0,0]]],Gd=[[0,0,.107+.103],[.9238795,0,0,-.3826834]],Zg=[[-2.8,2.8],[-1.7,1.7],[-2.8,2.8],[-3,-.12],[-2.8,2.8],[.05,3.7],[-2.8,2.8]],Nr=(s,e)=>[s[0]*e[0]-s[1]*e[1]-s[2]*e[2]-s[3]*e[3],s[0]*e[1]+s[1]*e[0]+s[2]*e[3]-s[3]*e[2],s[0]*e[2]-s[1]*e[3]+s[2]*e[0]+s[3]*e[1],s[0]*e[3]+s[1]*e[2]-s[2]*e[1]+s[3]*e[0]],Zi=(s,e)=>{let[t,n,i,r]=s,a=2*(i*e[2]-r*e[1]),l=2*(r*e[0]-n*e[2]),c=2*(n*e[1]-i*e[0]);return[e[0]+t*a+i*c-r*l,e[1]+t*l+r*a-n*c,e[2]+t*c+n*l-i*a]},f3=(s,e)=>[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]];function Sl(s){let e=[0,0,0],t=[1,0,0,0],n=[],i=[];Qg.forEach(([a,l],c)=>{let u=Zi(t,a);e=[e[0]+u[0],e[1]+u[1],e[2]+u[2]],t=Nr(t,l),n.push(Zi(t,[0,0,1])),i.push(e),t=Nr(t,[Math.cos(s[c]/2),0,0,Math.sin(s[c]/2)])});let r=Zi(t,Gd[0]);return e=[e[0]+r[0],e[1]+r[1],e[2]+r[2]],t=Nr(t,Gd[1]),{p:e,r:t,axes:n,origins:i}}function mh(s,e=.04){let t=[0,0,0],n=[1,0,0,0],i=[{p:t,r:n}],r=(a,l)=>{let c=Zi(n,a);t=[t[0]+c[0],t[1]+c[1],t[2]+c[2]],n=Nr(n,l)};Qg.forEach(([a,l],c)=>{r(a,l),n=Nr(n,[Math.cos(s[c]/2),0,0,Math.sin(s[c]/2)]),i.push({p:t,r:n})}),r([0,0,.107],Gd[1]),i.push({p:t,r:n});for(let a of[1,-1]){let l=Zi(n,[0,a*e,.0584]);i.push({p:t.map((c,u)=>c+l[u]),r:a>0?n:Nr(n,[0,0,0,1])})}return i}function Cs(s){let e=(s+Math.PI/2)/2;return[0,Math.cos(e),Math.sin(e),0]}function p3(s,e){for(let i=0;i<6;i++){let r=i;for(let a=i+1;a<6;a++)Math.abs(s[a][i])>Math.abs(s[r][i])&&(r=a);[s[i],s[r]]=[s[r],s[i]],[e[i],e[r]]=[e[r],e[i]];for(let a=i+1;a<6;a++){let l=s[a][i]/s[i][i];for(let c=i;c<6;c++)s[a][c]-=l*s[i][c];e[a]-=l*e[i]}}let n=new Array(6);for(let i=5;i>=0;i--){let r=e[i];for(let a=i+1;a<6;a++)r-=s[i][a]*n[a];n[i]=r/s[i][i]}return n}function Qi(s,e,t,n,{damping:i=.02,bias:r=.02,maxStep:a=.05}={}){let{p:l,r:c,axes:u,origins:d}=Sl(s),f=[e[0]-l[0],e[1]-l[1],e[2]-l[2]],m=Nr(t,[c[0],-c[1],-c[2],-c[3]]),g=m[0]<0?-2:2,_=[...f,g*m[1],g*m[2],g*m[3]],w=u.map((I,C)=>[...f3(I,[l[0]-d[C][0],l[1]-d[C][1],l[2]-d[C][2]]),...I]),v=s.map((I,C)=>r*(n[C]-I)),y=_.map((I,C)=>I-w.reduce((S,T,z)=>S+T[C]*v[z],0)),E=Array.from({length:6},(I,C)=>Array.from({length:6},(S,T)=>w.reduce((z,k)=>z+k[C]*k[T],C===T?i*i:0))),R=p3(E,y);return{q:s.map((I,C)=>{let S=v[C]+w[C].reduce((T,z,k)=>T+z*R[k],0);return Math.min(Zg[C][1],Math.max(Zg[C][0],I+Math.max(-a,Math.min(a,S))))}),posErr:Math.hypot(...f),rotErr:Math.hypot(_[3],_[4],_[5])}}var jt=.026,gh={x:.57,pitch:.084,heading:Math.PI},Br={x:.27,y:0,hx:.45,hy:.57,t:.04},Ml={rMin:.32,rMax:.74,xMin:.2,xMax:.68,yMax:.5},Ei=.002,m3=.13,El=.039,g3=.034,Ti={p:[.44,0,.31],yaw:-Math.PI/2},{PI:Zn,hypot:nn,atan2:_h,abs:Hn,min:Tl,max:hi,cos:kr,sin:Or,sqrt:bh,exp:r4}=Math,Hd=s=>s-2*Zn*Math.round(s/(2*Zn)),Ur=(s,e,t)=>Tl(t,hi(e,s)),Al=[{n:[0,0,1],up:[-1,0,0]},{n:[1,0,0],up:[0,0,1]},{n:[0,0,-1],up:[1,0,0]},{n:[-1,0,0],up:[0,0,-1]},{n:[0,1,0],up:[-1,0,0]},{n:[0,-1,0],up:[-1,0,0]}];function e_(s,e){let t=Dr;for(let r=e.length;r<5;r++)t=t.replace(new RegExp(`<body name="block${r}"[\\s\\S]*?</body>`),"");let n=s.MjModel.from_xml_string(t),i=new s.MjData(n);return new Vd(s,n,i,e)}var Vd=class{constructor(e,t,n,i){Object.assign(this,{mj:e,model:t,data:n,letters:i}),this.n=i.length,this.nbody=t.nbody,this.names=Array.from({length:t.nbody},(r,a)=>t.body(a).name),this.armBody=this.names.indexOf("link0"),this.aq=7*this.n,this.av=6*this.n,this.row=i.map((r,a)=>a),this.settled=i.map(()=>!1),this.task("line"),this.drag=null,this.gaze=null,this.stats={placed:0,lost:0},this.reset()}task(e){let t=this.n-1>>1,n=(i,r)=>[gh.x,(i-(this.n-1)/2)*gh.pitch,jt*(1+2*r)];if(e==="swap"){let i=this.n-1;[this.row[0],this.row[i]]=[this.row[i],this.row[0]]}this.slots=[],this.under=[],this.build=e==="stack"?[this.row[t],...this.row.filter((i,r)=>r!==t)]:[...this.row],this.build.forEach((i,r)=>{this.slots[i]=e==="stack"?n(t,r):n(r,0),this.under[i]=e==="stack"&&r?this.build[r-1]:null}),this.settled.fill(!1)}reset(e=Math.random){this.mj.mj_resetData(this.model,this.data);let n=[0,-.55,0,-2.45,0,1.9,Zn/4];for(let a=0;a<200;a++)n=Qi(n,Ti.p,Cs(Ti.yaw),this.rest(Ti.p,Ti.yaw,n)).q;this.q=n,this.qPrev=[...n];let{qpos:i,ctrl:r}=this.data;n.forEach((a,l)=>{i[this.aq+l]=a,r[l]=a}),i[this.aq+7]=i[this.aq+8]=r[7]=El,this.ref={p:[...Ti.p],v:[0,0,0],yaw:Ti.yaw,w:0},this.scatter(e,!0),this.mj.mj_forward(this.model,this.data),this.read(),this.go("observe")}scatter(e=Math.random,t=!1){let n=[];for(let a=0;a<this.n;a++){let l,c=0;do{let u=.35+.17*e(),d=-.34+.68*e();l=[u,d]}while(c++<300&&(nn(...l)<.38||n.some(u=>nn(u[0]-l[0],u[1]-l[1])<.105)||this.slots.some(u=>nn(u[0]-l[0],u[1]-l[1])<.078)));n.push(l)}let{qpos:i,qvel:r}=this.data;n.forEach((a,l)=>{if(t){let c=(e()-.5)*2*Zn;i.set([a[0],a[1],jt,kr(c/2),0,0,Or(c/2)],7*l),r.fill(0,6*l,6*l+6)}else if(this.held!==l){let d=i[7*l],f=i[7*l+1];r.set([(a[0]-d)/.42,(a[1]-f)/.42,9.81*.42/2+.25*e(),9*(e()-.5),9*(e()-.5),8*(e()-.5)],6*l)}}),this.settled.fill(!1)}rest(e,t,n){let i=_h(e[1],e[0]);return[i,-.4,0,-2.2,0,1.9,n?n[6]:i-t-Zn/4]}read(){let{qpos:e,qvel:t,xpos:n,xmat:i}=this.data;this.blocks=this.letters.map((r,a)=>{let l=7*a,c=6*a,u=[e[l+3],e[l+4],e[l+5],e[l+6]],d=0,f=-2;Al.forEach((g,_)=>{let w=Zi(u,g.n)[2];w>f&&(f=w,d=_)});let m=Zi(u,Al[d].up);return{i:a,p:[e[l],e[l+1],e[l+2]],quat:u,flat:f,heading:_h(m[1],m[0]),speed:nn(t[c],t[c+1],t[c+2])+.03*nn(t[c+3],t[c+4],t[c+5])}}),this.width=e[this.aq+7]+e[this.aq+8],this.tcp=Sl(Array.from({length:7},(r,a)=>e[this.aq+a])).p;for(let r of this.build){let a=this.blocks[r],l=this.slots[r],c=this.under[r],u=nn(a.p[0]-l[0],a.p[1]-l[1]),d=Hn(Hd(a.heading-gh.heading)),f=this.settled[a.i]?1.6:1;this.settled[a.i]=a.flat>.995&&Hn(a.p[2]-l[2])<.004&&(c===null||this.settled[c])&&u<.007*f&&d<.09*f&&this.drag?.block!==a.i&&this.held!==a.i}}get done(){return this.settled.every(Boolean)}reachable(e){let t=nn(e[0],e[1]);return e[2]>0&&t>Ml.rMin&&t<Ml.rMax&&e[0]>Ml.xMin&&e[0]<Ml.xMax&&Hn(e[1])<Ml.yMax}grasps(e,t,n){let i=[];for(let r=0;r<4;r++){let a=this.unwind(e.heading+r*Zn/2,e.p),l=this.unwind(n+r*Zn/2,t);if(a===null||l===null)continue;let c=0;for(let u of this.blocks)if(u.i!==e.i)for(let d of[-1,1]){let f=e.p[0]+d*.049*kr(a),m=e.p[1]+d*.049*Or(a),g=kr(-u.heading),_=Or(-u.heading),w=f-u.p[0],v=m-u.p[1],y=nn(hi(0,Hn(g*w-_*v)-jt),hi(0,Hn(_*w+g*v)-jt));y<.015&&u.p[2]>e.p[2]-jt&&(c+=.015-y)}for(let u of this.blocks)if(u.i!==e.i&&u.p[2]+jt>e.p[2]+.04){let d=u.p[0]-e.p[0],f=u.p[1]-e.p[1],m=kr(a),g=Or(a);nn(d,f)>1.2*jt&&(c+=Ur(1.25*jt-nn(hi(0,Hn(m*d+g*f)-.102),hi(0,Hn(m*f-g*d)-.034)),0,.015))}i.push({yaw:a,place:l,hit:c,cost:Hn(a-this.ref.yaw)+.5*Hn(l-a)+400*c})}return i.sort((r,a)=>r.cost-a.cost)}unwind(e,t){let n=_h(t[1],t[0])-Zn/4,i=Hd(n-e);return Hn(i)<2.65?n-i:null}plan(){let e=this.blocks.filter(r=>!this.settled[r.i]&&this.drag?.block!==r.i&&this.reachable(r.p)&&!this.blocks.some(a=>a.i!==r.i&&a.p[2]>r.p[2]+jt&&nn(a.p[0]-r.p[0],a.p[1]-r.p[1])<1.7*jt)),t=(r,a)=>nn(r[0]-a[0],r[1]-a[1])<.062,n=(r,a)=>this.blocks.some(l=>l.i!==a&&t(l.p,r)&&l.p[2]>r[2]-jt),i=[];for(let r of e){let a=this.slots[r.i],l=this.under[r.i],c=n(a,r.i)||l!==null&&!this.settled[l],u=a,d=gh.heading;if(c&&(!(this.slots.some(g=>t(r.p,g))||this.blocks.some(g=>g.i!==r.i&&t(r.p,g.p)&&r.p[2]>g.p[2]+jt))||(u=this.parking(r.i),d=r.heading,!u)))continue;let f=this.grasps(r,u,d)[0];f&&i.push({block:r.i,slot:u,parked:c,...f,score:this.build.indexOf(r.i)+(c?20:0)+900*f.hit+6*(this.skip?.[r.i]??0)})}return i.sort((r,a)=>r.score-a.score)[0]}parking(e){for(let t=0;t<60;t++){let n=[.4+.02*(t%5),(t%2*2-1)*(.05+.01*t),jt];if(this.blocks.every(i=>i.i===e||nn(i.p[0]-n[0],i.p[1]-n[1])>.11))return n}return null}go(e){this.state=e,this.t=0}drop(){this.held=null,this.grip=El}lose(){this.stats.lost++,this.skip??={},this.drop(),this.go("recover")}funnel(e,t,n,i=9){let r=nn(e[0]-this.ref.p[0],e[1]-this.ref.p[1]),a=Hn(n-this.ref.yaw),l=Ur(i*hi(0,r-.004)+.5*hi(0,a-.04),0,hi(this.clearance-t,0));return this.goal={p:[e[0],e[1],t+l],yaw:n},nn(e[0]-this.tcp[0],e[1]-this.tcp[1],t-this.tcp[2])+.02*a}think(){this.t+=Ei;let e=this.job,t=e&&this.blocks[e.block],n=this.drag?.block,i=hi(0,...this.blocks.filter(r=>r.i!==this.held&&r.i!==e?.block).map(r=>r.i===n?0:r.p[2]+jt));switch(this.clearance=Ur(i+.085+(this.held==null?0:.02),m3,.34),this.speed=1,this.state){case"observe":{this.held=null,this.grip=El;let r=this.t>.15&&this.plan();if(r)return this.job=r,this.go("reach");this.job=null;let a=n!=null?this.blocks[n].p:null;if(a){let l=nn(a[0],a[1])||1,c=Ur(l,.36,.62)/l;this.goal={p:[a[0]*c,a[1]*c,hi(.3,a[2]+.16)],yaw:this.unwind(_h(a[1],a[0])-Zn/2,a)??Ti.yaw},this.speed=.8}else{let l=this.gaze??[0,0];this.goal={p:[Ti.p[0]+.03*l[1],Ti.p[1]+.12*l[0],Ti.p[2]+.02*l[1]],yaw:Ti.yaw+.25*l[0]},this.speed=.45}return}case"reach":{if(n===e.block||!this.reachable(t.p)||this.settled[e.block])return this.go("observe");let r=this.unwind(t.heading+Zn/2*Math.round((e.yaw-t.heading)/(Zn/2)),t.p);if(r===null||Hn(r-e.yaw)>.5)return this.go("observe");e.yaw=r;let a=t.speed<.04,l=a?Ur(t.p[2],jt-.002,.3):this.clearance,c=this.funnel(t.p,l,r);return this.grip=El,a&&c<.004?this.go("grasp"):this.t>6?((this.skip??={})[e.block]=(this.skip[e.block]??0)+1,this.go("observe")):void 0}case"grasp":{if(this.grip=0,n===e.block)return this.lose();if(this.t<.16)return;if(this.width<2*jt-.012)return this.lose();if(this.t>.24){this.held=e.block,this.settled[e.block]=!1;let r=kr(this.ref.yaw),a=Or(this.ref.yaw),l=t.p[0]-this.tcp[0],c=t.p[1]-this.tcp[1];return e.off=[r*l+a*c,-a*l+r*c,t.p[2]-this.tcp[2]],e.twist=Hd(t.heading-(e.yaw-Zn/2*Math.round((e.yaw-t.heading)/(Zn/2)))),this.stuck=this.near=0,this.go("carry")}return}case"carry":{{let _=kr(this.ref.yaw),w=Or(this.ref.yaw),v=t.p[0]-this.tcp[0],y=t.p[1]-this.tcp[1],E=.03;e.off=[_*v+w*y,-w*v+_*y,t.p[2]-this.tcp[2]].map((R,M)=>e.off[M]+E*(R-e.off[M]))}let r=kr(e.place),a=Or(e.place),[l,c]=e.off,u=[e.slot[0]-(r*l-a*c),e.slot[1]-(a*l+r*c)],d=nn(t.p[0]-this.tcp[0],t.p[1]-this.tcp[1],t.p[2]-this.tcp[2]);if(this.stuck=n===e.block&&this.pull>1.6?this.stuck+Ei:0,this.stuck>.06||d>.03||this.width<2*jt-.012)return this.lose();if(!e.parked&&this.blocks.some(_=>_.i!==e.block&&_.p[2]>e.slot[2]-jt&&nn(_.p[0]-e.slot[0],_.p[1]-e.slot[1])<.05)&&nn(u[0]-this.tcp[0],u[1]-this.tcp[1])<.12){let _=this.parking(e.block);_&&(e.slot=_,e.parked=!0)}if(this.t<.18){this.goal={p:[this.ref.p[0],this.ref.p[1],this.clearance],yaw:this.ref.yaw};return}let f=e.slot[2]-e.off[2]+8e-4,m=this.funnel(u,f,e.place-e.twist,7);this.grip=0;let g=nn(t.p[0]-e.slot[0],t.p[1]-e.slot[1]);return this.near=t.p[2]<e.slot[2]+.0025&&m<.006?this.near+Ei:0,this.near>0&&(g<8e-4||this.near>.35)?(this.stats.placed++,this.go("release")):this.t>8?this.lose():void 0}case"release":return this.grip=g3,this.t<.14?void 0:(this.held=null,this.skip&&(this.skip[e.block]=0),this.goal={p:[this.ref.p[0],this.ref.p[1],hi(this.clearance,e.slot[2]+.1)],yaw:this.ref.yaw},this.tcp[2]>e.slot[2]+.059?this.go("observe"):void 0);case"recover":if(this.grip=El,this.goal={p:[this.ref.p[0],this.ref.p[1],hi(this.clearance,.2)],yaw:this.ref.yaw},this.t>.45)return this.go("observe")}}track(){let{ref:e,goal:t}=this,n=.95*this.speed,i=4.2*this.speed,r=t.p.map((_,w)=>_-e.p[w]),a=nn(...r),l=Tl(n,bh(2*.55*i*a),11*a),u=r.map(_=>a>1e-9?_/a*l:0).map((_,w)=>_-e.v[w]),d=nn(...u),f=d>i*Ei?i*Ei/d:1;e.v=e.v.map((_,w)=>_+f*u[w]),e.p=e.p.map((_,w)=>_+Ei*e.v[w]);let m=t.yaw-e.yaw,g=Ur(Math.sign(m)*Tl(bh(14*Hn(m)),11*Hn(m)),-3.4,3.4);e.w+=Ur(g-e.w,-14*Ei,14*Ei),e.yaw+=Ei*e.w,this.qPrev=this.q,this.q=Qi(this.q,e.p,Cs(e.yaw),this.rest(e.p,e.yaw,this.q),{bias:.012,maxStep:.006}).q}push(){let{data:e,drag:t}=this,{xfrc_applied:n,qvel:i,qpos:r}=e;n.fill(0),this.pull=0;let a=t?.body!=null?.12:1;if(a!==this.soft){let{actuator_gainprm:l,actuator_biasprm:c}=this.model;this.gains??={g:l.slice(),b:c.slice(),n:l.length/this.model.nu,m:c.length/this.model.nu};let u=this.gains;for(let d=0;d<7;d++)l[d*u.n]=u.g[d*u.n]*a,c[d*u.m+1]=u.b[d*u.m+1]*a,c[d*u.m+2]=u.b[d*u.m+2]*bh(a);this.soft=a,this.softKv=bh(a)/a}if(t)if(t.block!=null){let l=t.block,c=7*l,u=6*l,d=.07,f=6*(this.names.indexOf("block0")+l),m=this.held===l,g=[0,1,2].map(v=>d*(420*(t.target[v]-r[c+v])-38*i[u+v])+(v===2?d*9.81:0)),_=nn(...g),w=Tl(1,9/_);if(g.forEach((v,y)=>{n[f+y]=v*w}),this.pull=m?_:0,!m){let v=this.blocks[l],y=v.quat,E=[0,0,1],R=-2;for(let I of Al){let C=Zi(y,I.n);C[2]>R&&(R=C[2],E=C)}let M=Zi(y,[i[u+3],i[u+4],i[u+5]]);n[f+3]=.012*E[1]-4e-4*M[0],n[f+4]=-.012*E[0]-4e-4*M[1],n[f+5]=-4e-4*M[2]}}else{let l=3*t.body,c=e.xpos,u=t.local,d=e.xmat,f=9*t.body,m=e.xipos,g=[0,1,2].map(M=>c[l+M]+d[f+3*M]*u[0]+d[f+3*M+1]*u[1]+d[f+3*M+2]*u[2]),_=g.map((M,I)=>260*(t.target[I]-M)),w=nn(..._),v=Tl(1,55/(w||1)),y=_.map(M=>M*v),E=g.map((M,I)=>M-m[l+I]),R=6*t.body;n.set([...y,E[1]*y[2]-E[2]*y[1],E[2]*y[0]-E[0]*y[2],E[0]*y[1]-E[1]*y[0]],R),t.point=g}}rescue(){let{qpos:e,qvel:t}=this.data;this.away??=this.letters.map(()=>0),this.blocks.forEach((n,i)=>{let r=this.drag?.block!==i&&this.held!==i&&!this.reachable(n.p);if(this.away[i]=r?this.away[i]+Ei:0,this.away[i]>1.6||n.p[2]<-.9){let a=this.parking(i)??[.45,0];e.set([a[0],a[1],.3,1,0,0,0],7*i),t.fill(0,6*i,6*i+6),this.away[i]=0,this.respawned=i}})}step(){this.read(),this.rescue(),this.drag?.body==null&&(this.think(),this.track()),this.push();let{ctrl:e}=this.data,t=[200,200,150,150,40,40,20],n=[2400,2400,1800,1800,900,900,500];for(let i=0;i<7;i++)e[i]=this.q[i]+(this.drag?.body==null?t[i]/n[i]*(this.q[i]-this.qPrev[i])/Ei:0);e[7]=this.grip,this.mj.mj_step(this.model,this.data)}};function n_(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},l=s[0].morphTargetsRelative,c=new Kt;c.morphTargetsRelative=l;let u=0;for(let d=0;d<s.length;++d){let f=s[d],m=0,g=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in f.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(f.attributes[_]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in f.morphAttributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[_].length!==s[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(f.morphAttributes[_]),g++}if(g!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=f.index.count;else if(f.attributes.position!==void 0)_=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,_,d),u+=_}}if(t){let d=0,f=[];for(let m=0;m<s.length;++m){let g=s[m].index;for(let _=0;_<g.count;++_)f.push(g.getX(_)+d);d+=s[m].attributes.position.count}c.setIndex(f)}for(let d in r){let f=t_(r[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,f)}for(let d in a){let f=a[d][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let m=0;m<f;++m){let g=[];for(let w=0;w<a[d].length;++w)g.push(a[d][w][m]);let _=t_(g);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(_)}}}return c}function t_(s){let e,t,n,i=-1,r=0;for(let u=0;u<s.length;++u){let d=s[u];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=d.isInterleavedBufferAttribute?Rn:d.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let a=new e(r),l=new on(a,t,n),c=0;for(let u=0;u<s.length;++u){let d=s[u];if(d.isInterleavedBufferAttribute){let f=c/t;for(let m=0,g=d.count;m<g;m++)for(let _=0;_<t;_++){let w=d.getComponent(m,_);l.setComponent(m+f,_,w)}}else a.set(d.array,c);c+=d.count*t}return i!==void 0&&(l.gpuType=i),l}var _3=new Float64Array(1),l4=new Int32Array(_3.buffer);function Wd(s,e){if(e===gd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Va||e===bl){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Va)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function i_(s){let e=new Map,t=new Map,n=s.clone();return s_(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),l=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=l.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function s_(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)s_(s.children[n],e.children[n],t)}var Ja=class extends qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Jd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new vh(t,It.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new vh(t,It.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new df(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let u=Ss.extractUrlBase(e);a=Ss.resolveURL(u,this.path)}else a=Ss.extractUrlBase(e);this.manager.itemStart(e);let l=function(u){i?i(u):console.error(u),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ka(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(u){try{r.parse(u,a,function(d){t(d),r.manager.itemEnd(e)},l)}catch(d){l(d)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},l={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===c_){try{a[It.KHR_BINARY_GLTF]=new ff(e)}catch(f){i&&i(f);return}r=JSON.parse(a[It.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new yf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let f=this.pluginCallbacks[d](u);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){let f=r.extensionsUsed[d],m=r.extensionsRequired||[];switch(f){case It.KHR_MATERIALS_UNLIT:a[f]=new $d;break;case It.KHR_DRACO_MESH_COMPRESSION:a[f]=new pf(r,this.dracoLoader);break;case It.KHR_TEXTURE_TRANSFORM:a[f]=new mf;break;case It.KHR_MESH_QUANTIZATION:a[f]=new gf;break;default:m.indexOf(f)>=0&&l[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}u.setExtensions(a),u.setPlugins(l),u.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function b3(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function ln(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var It={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Kd=class{constructor(e){this.parser=e,this.name=It.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],u,d=new ct(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],Dn);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":u=new xi(d),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new al(d),u.distance=f;break;case"spot":u=new rl(d),u.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,u.angle=c.spot.outerConeAngle,u.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return u.position.set(0,0,0),es(u,c),c.intensity!==void 0&&(u.intensity=c.intensity),u.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(u),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(c){return n._getNodeRef(t.cache,l,c)})}},$d=class{constructor(){this.name=It.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,n){let i=[];e.color=new ct(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Dn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,en))}return Promise.all(i)}},Yd=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Jd=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(r,r)}return Promise.all(i)}},Zd=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Qd=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ef=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},tf=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_SHEEN}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ct(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Dn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,en)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},nf=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},sf=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_VOLUME}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ct().setRGB(r[0],r[1],r[2],Dn),Promise.all(i)}},rf=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_IOR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},af=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ct().setRGB(r[0],r[1],r[2],Dn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,en)),Promise.all(i)}},of=class{constructor(e){this.parser=e,this.name=It.EXT_MATERIALS_BUMP}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},lf=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Ht:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},cf=class{constructor(e){this.parser=e,this.name=It.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},hf=class{constructor(e){this.parser=e,this.name=It.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=i.images[a.source],c=n.textureLoader;if(l.uri){let u=n.options.manager.getHandler(l.uri);u!==null&&(c=u)}return n.loadTextureImage(e,a.source,c)}},uf=class{constructor(e){this.parser=e,this.name=It.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=i.images[a.source],c=n.textureLoader;if(l.uri){let u=n.options.manager.getHandler(l.uri);u!==null&&(c=u)}return n.loadTextureImage(e,a.source,c)}},vh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let c=i.byteOffset||0,u=i.byteLength||0,d=i.count,f=i.byteStride,m=new Uint8Array(l,c,u);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,f,m,i.mode,i.filter).then(function(g){return g.buffer}):a.ready.then(function(){let g=new ArrayBuffer(d*f);return a.decodeGltfBuffer(new Uint8Array(g),d,f,m,i.mode,i.filter),g})})}else return null}},df=class{constructor(e){this.name=It.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let u of i.primitives)if(u.mode!==ui.TRIANGLES&&u.mode!==ui.TRIANGLE_STRIP&&u.mode!==ui.TRIANGLE_FAN&&u.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],c={};for(let u in a)l.push(this.parser.getDependency("accessor",a[u]).then(d=>(c[u]=d,c[u])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(u=>{let d=u.pop(),f=d.isGroup?d.children:[d],m=u[0].count,g=[];for(let _ of f){let w=new vt,v=new V,y=new Xn,E=new V(1,1,1),R=new Bo(_.geometry,_.material,m);for(let I=0;I<m;I++)c.TRANSLATION&&v.fromBufferAttribute(c.TRANSLATION,I),c.ROTATION&&y.fromBufferAttribute(c.ROTATION,I),c.SCALE&&E.fromBufferAttribute(c.SCALE,I),R.setMatrixAt(I,w.compose(v,y,E));let M=null;for(let I in c)if(I==="_COLOR_0"){let C=c[I];R.instanceColor=new ms(C.array,C.itemSize,C.normalized)}else if(I!=="TRANSLATION"&&I!=="ROTATION"&&I!=="SCALE"){if(M===null){let S=R.geometry;M=new Kt,M.name=S.name;for(let T in S.attributes)M.setAttribute(T,S.attributes[T]);for(let T in S.morphAttributes)M.morphAttributes[T]=S.morphAttributes[T];S.index!==null&&M.setIndex(S.index),M.morphTargetsRelative=S.morphTargetsRelative;for(let T of S.groups)M.addGroup(T.start,T.count,T.materialIndex);S.boundingBox!==null&&(M.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(M.boundingSphere=S.boundingSphere.clone()),M.drawRange.start=S.drawRange.start,M.drawRange.count=S.drawRange.count,M.userData=Object.assign({},S.userData),R.geometry=M}let C=c[I];M.setAttribute(I,new ms(C.array,C.itemSize,C.normalized))}un.prototype.copy.call(R,_),this.parser.assignFinalMaterial(R),g.push(R)}return d.isGroup?(d.clear(),d.add(...g),d):g[0]}))}},c_="glTF",Rl=12,r_={JSON:1313821514,BIN:5130562},ff=class{constructor(e){this.name=It.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Rl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==c_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Rl,r=new DataView(e,Rl),a=0;for(;a<i;){let l=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===r_.JSON){let u=new Uint8Array(e,Rl+a,l);this.content=n.decode(u)}else if(c===r_.BIN){let u=Rl+a;this.body=e.slice(u,u+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},pf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=It.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},c={},u={};for(let d in a){let f=bf[d]||d.toLowerCase();l[f]=a[d]}for(let d in e.attributes){let f=bf[d]||d.toLowerCase();if(a[d]!==void 0){let m=n.accessors[e.attributes[d]],g=Ya[m.componentType];u[f]=g.name,c[f]=m.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(f,m){i.decodeDracoFile(d,function(g){for(let _ in g.attributes){let w=g.attributes[_],v=c[_];v!==void 0&&(w.normalized=v)}f(g)},l,u,Dn,m)})})}},mf=class{constructor(){this.name=It.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},gf=class{constructor(){this.name=It.KHR_MESH_QUANTIZATION}},yh=class extends Wi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=l*2,u=l*3,d=i-t,f=(n-t)/d,m=f*f,g=m*f,_=e*u,w=_-u,v=-2*g+3*m,y=g-m,E=1-v,R=y-m+f;for(let M=0;M!==l;M++){let I=a[w+M+l],C=a[w+M+c]*d,S=a[_+M+l],T=a[_+M]*d;r[M]=E*I+R*C+v*S+y*T}return r}},v3=new Xn,_f=class extends yh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return v3.fromArray(r).normalize().toArray(r),r}},ui={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ya={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},a_={9728:Jt,9729:gn,9984:Ga,9985:S0,9986:ul,9987:Ki},o_={33071:si,33648:va,10497:Hs},qd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},y3={CUBICSPLINE:void 0,LINEAR:br,STEP:_r},jd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function x3(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ji})),s.DefaultMaterial}function zr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function es(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function w3(s,e,t){let n=!1,i=!1,r=!1;for(let u=0,d=e.length;u<d;u++){let f=e[u];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],l=[],c=[];for(let u=0,d=e.length;u<d;u++){let f=e[u];if(n){let m=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;a.push(m)}if(i){let m=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;l.push(m)}if(r){let m=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(m)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(c)]).then(function(u){let d=u[0],f=u[1],m=u[2];return n&&(s.morphAttributes.position=d),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=m),s.morphTargetsRelative=!0,s})}function S3(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function M3(s){let e,t=s.extensions&&s.extensions[It.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xd(t.attributes):e=s.indices+":"+Xd(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Xd(s.targets[n]);return e}function Xd(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function vf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function E3(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var T3=new vt,yf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new b3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let c=l.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=l.indexOf("Firefox")>-1,a=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new nl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ol(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ka(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return zr(r,l,i),es(l,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(l)})).then(function(){for(let c of l.scenes)c.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let l=0,c=a.length;l<c;l++)e[a[l]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,l)=>{let c=this.associations.get(a);c!=null&&this.associations.set(l,c);for(let[u,d]of a.children.entries())r(d,l.children[u])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[It.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Ss.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=qd[i.type],l=Ya[i.componentType],c=i.normalized===!0,u=new l(i.count*a);return Promise.resolve(new on(u,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let l=a[0],c=qd[i.type],u=Ya[i.componentType],d=u.BYTES_PER_ELEMENT,f=d*c,m=i.byteOffset||0,g=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0,w,v;if(g&&g!==f){let y=Math.floor(m/g),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+y+":"+i.count,R=t.cache.get(E);R||(w=new u(l,y*g,i.count*g/d),R=new Ra(w,g/d),t.cache.add(E,R)),v=new Ca(R,c,m%g/d,_)}else l===null?w=new u(i.count*c):w=new u(l,m,i.count*c),v=new on(w,c,_);if(i.sparse!==void 0){let y=qd.SCALAR,E=Ya[i.sparse.indices.componentType],R=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,I=new E(a[1],R,i.sparse.count*y),C=new u(a[2],M,i.sparse.count*c);l!==null&&(v=new on(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let S=0,T=I.length;S<T;S++){let z=I[S];if(v.setX(z,C[S*c]),c>=2&&v.setY(z,C[S*c+1]),c>=3&&v.setZ(z,C[S*c+2]),c>=4&&v.setW(z,C[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=_}return v})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],l=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(l=c)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],l=r.images[t],c=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let u=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||l.name||"",d.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(d.name=l.uri);let m=(r.samplers||{})[a.sampler]||{};return d.magFilter=a_[m.magFilter]||gn,d.minFilter=a_[m.minFilter]||Ki,d.wrapS=o_[m.wrapS]||Hs,d.wrapT=o_[m.wrapT]||Hs,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Jt&&d.minFilter!==gn,i.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=u,u}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(m=>m.clone());let a=i.images[e],l=self.URL||self.webkitURL,c=a.uri||"",u=!1,d;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)d=n.getDependency("bufferView",a.bufferView).then(function(m){return new Promise(function(g,_){t.parse(m,g,_)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(m){u=!0;let g=new Blob([m],{type:a.mimeType});return c=l.createObjectURL(g),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");d=Promise.resolve(c).then(function(m){return new Promise(function(g,_){let w=g;t.isImageBitmapLoader===!0&&(w=function(v){let y=new _n(v);y.needsUpdate=!0,g(y)}),t.load(Ss.resolveURL(m,r.path),w,void 0,_)})})}let f=d.then(function(m){return u===!0&&l.revokeObjectURL(c),es(m,a),m.userData.mimeType=a.mimeType||E3(a.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),m});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[It.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[It.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let c=r.associations.get(a);a=r.extensions[It.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,c=this.cache.get(l);c||(c=new qs,Nn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(l,c)),n=c}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,c=this.cache.get(l);c||(c=new La,Nn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(l,c)),n=c}if(i||r||a){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let c=this.cache.get(l);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(l,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Zt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,l={},c=r.extensions||{},u=[];if(c[It.KHR_MATERIALS_UNLIT]){let f=i[It.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),u.push(f.extendParams(l,r,t))}else{let f=r.pbrMetallicRoughness||{};if(l.color=new ct(1,1,1),l.opacity=1,Array.isArray(f.baseColorFactor)){let m=f.baseColorFactor;l.color.setRGB(m[0],m[1],m[2],Dn),l.opacity=m[3]}f.baseColorTexture!==void 0&&u.push(t.assignTexture(l,"map",f.baseColorTexture,en)),l.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,l.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(l,"metalnessMap",f.metallicRoughnessTexture)),u.push(t.assignTexture(l,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=An);let d=r.alphaMode||jd.OPAQUE;if(d===jd.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,d===jd.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==tn&&(u.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;l.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==tn&&(u.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==tn){let f=r.emissiveFactor;l.emissive=new ct().setRGB(f[0],f[1],f[2],Dn)}return r.emissiveTexture!==void 0&&a!==tn&&u.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,en)),Promise.all(u).then(function(){let f=new a(l);return r.name&&(f.name=r.name),es(f,r),t.associations.set(f,{materials:e}),r.extensions&&zr(i,f,r),f})}createUniqueName(e){let t=Yt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(l){return n[It.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(c){return l_(c,l,t)})}let a=[];for(let l=0,c=e.length;l<c;l++){let u=e[l],d=M3(u),f=i[d];if(f)a.push(f.promise);else{let m;u.extensions&&u.extensions[It.KHR_DRACO_MESH_COMPRESSION]?m=r(u):m=l_(new Kt,u,t),u.mode===ui.TRIANGLE_STRIP?m=m.then(g=>Wd(g,bl)):u.mode===ui.TRIANGLE_FAN&&(m=m.then(g=>Wd(g,Va))),i[d]={primitive:u,promise:m},a.push(m)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,l=[];for(let c=0,u=a.length;c<u;c++){let d=a[c].material===void 0?x3(this.cache):this.getDependency("material",a[c].material);l.push(d)}return l.push(t.loadGeometries(a)),Promise.all(l).then(async function(c){let u=c.slice(0,c.length-1),d=c[c.length-1],f=[];for(let g=0,_=d.length;g<_;g++){let w=d[g],v=a[g],y,E=u[g];if(v.mode===ui.TRIANGLES||v.mode===ui.TRIANGLE_STRIP||v.mode===ui.TRIANGLE_FAN||v.mode===void 0){let R=r.isSkinnedMesh===!0,M=w.hasAttribute("skinIndex")&&w.hasAttribute("skinWeight");R&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),y=R&&M?new Oo(w,E):new _t(w,E),y.isSkinnedMesh===!0&&y.normalizeSkinWeights()}else if(v.mode===ui.LINES)y=new zo(w,E);else if(v.mode===ui.LINE_STRIP)y=new yr(w,E);else if(v.mode===ui.LINE_LOOP)y=new Go(w,E);else if(v.mode===ui.POINTS)y=new xr(w,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(y.geometry.morphAttributes).length>0&&S3(y,r),y.name=t.createUniqueName(r.name||"mesh_"+e),es(y,r),v.extensions&&zr(i,y,v),t.assignFinalMaterial(y),f.push(y)}for(let g=0,_=f.length;g<_;g++)t.associations.set(f[g],{meshes:e,primitives:g});if(f.length===1)return r.extensions&&zr(i,f[0],r),f[0];let m=new kt;r.extensions&&zr(i,m,r),t.associations.set(m,{meshes:e});for(let g=0,_=f.length;g<_;g++)m.add(f[g]);return m})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new rn(Wa.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Cr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),es(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,l=[],c=[];for(let u=0,d=a.length;u<d;u++){let f=a[u];if(f){l.push(f);let m=new vt;r!==null&&m.fromArray(r.array,u*16),c.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new Uo(l,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],l=[],c=[],u=[],d=[];for(let f=0,m=i.channels.length;f<m;f++){let g=i.channels[f],_=i.samplers[g.sampler],w=g.target,v=w.node,y=i.parameters!==void 0?i.parameters[_.input]:_.input,E=i.parameters!==void 0?i.parameters[_.output]:_.output;w.node!==void 0&&(a.push(this.getDependency("node",v)),l.push(this.getDependency("accessor",y)),c.push(this.getDependency("accessor",E)),u.push(_),d.push(w))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u),Promise.all(d)]).then(function(f){let m=f[0],g=f[1],_=f[2],w=f[3],v=f[4],y=[];for(let R=0,M=m.length;R<M;R++){let I=m[R],C=g[R],S=_[R],T=w[R],z=v[R];if(I===void 0)continue;I.updateMatrix&&I.updateMatrix();let k=n._createAnimationTracks(I,C,S,T,z);if(k)for(let G=0;G<k.length;G++)y.push(k[G])}let E=new tl(r,void 0,y);return es(E,i),E})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let c=0,u=i.weights.length;c<u;c++)l.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],l=i.children||[];for(let u=0,d=l.length;u<d;u++)a.push(n.getDependency("node",l[u]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(u){let d=u[0],f=u[1],m=u[2];m!==null&&d.traverse(function(g){g.isSkinnedMesh&&g.bind(m,T3)});for(let g=0,_=f.length;g<_;g++)d.add(f[g]);if(d.userData.pivot!==void 0&&f.length>0){let g=d.userData.pivot,_=f[0];d.pivot=new V().fromArray(g),d.position.x-=g[0],d.position.y-=g[1],d.position.z-=g[2],_.position.set(0,0,0),delete d.userData.pivot}return d})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",l=[],c=i._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(e)});return c&&l.push(c),r.camera!==void 0&&l.push(i.getDependency("camera",r.camera).then(function(u){return i._getNodeRef(i.cameraCache,r.camera,u)})),i._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(e)}).forEach(function(u){l.push(u)}),this.nodeCache[e]=Promise.all(l).then(function(u){let d;if(r.isBone===!0?d=new Pa:u.length>1?d=new kt:u.length===1?d=u[0]:d=new un,d!==u[0])for(let f=0,m=u.length;f<m;f++)d.add(u[f]);if(r.name&&(d.userData.name=r.name,d.name=a),es(d,r),r.extensions&&zr(n,d,r),r.matrix!==void 0){let f=new vt;f.fromArray(r.matrix),d.applyMatrix4(f)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);if(!i.associations.has(d))i.associations.set(d,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(d);i.associations.set(d,{...f})}return i.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new kt;n.name&&(r.name=i.createUniqueName(n.name)),es(r,n),n.extensions&&zr(t,r,n);let a=n.nodes||[],l=[];for(let c=0,u=a.length;c<u;c++)l.push(i.getDependency("node",a[c]));return Promise.all(l).then(function(c){for(let d=0,f=c.length;d<f;d++){let m=c[d];m.parent!==null?r.add(i_(m)):r.add(m)}let u=d=>{let f=new Map;for(let[m,g]of i.associations)(m instanceof Nn||m instanceof _n)&&f.set(m,g);return d.traverse(m=>{let g=i.associations.get(m);g!=null&&f.set(m,g)}),f};return i.associations=u(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],l=e.name?e.name:e.uuid,c=[];function u(g){g.morphTargetInfluences&&c.push(g.name?g.name:g.uuid)}Ys[r.path]===Ys.weights?(u(e),e.isGroup&&e.children.forEach(u)):c.push(l);let d;switch(Ys[r.path]){case Ys.weights:d=ys;break;case Ys.rotation:d=xs;break;case Ys.translation:case Ys.scale:d=js;break;default:n.itemSize===1?d=ys:d=js;break}let f=i.interpolation!==void 0?y3[i.interpolation]:br,m=this._getArrayFromAccessor(n);for(let g=0,_=c.length;g<_;g++){let w=new d(c[g]+"."+Ys[r.path],t.array,m,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(w),a.push(w)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=vf(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof xs?_f:yh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function A3(s,e,t){let n=e.attributes,i=new $n;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],c=l.min,u=l.max;if(c!==void 0&&u!==void 0){if(i.set(new V(c[0],c[1],c[2]),new V(u[0],u[1],u[2])),l.normalized){let d=vf(Ya[l.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new V,c=new V;for(let u=0,d=r.length;u<d;u++){let f=r[u];if(f.POSITION!==void 0){let m=t.json.accessors[f.POSITION],g=m.min,_=m.max;if(g!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(g[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(g[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(g[2]),Math.abs(_[2]))),m.normalized){let w=vf(Ya[m.componentType]);c.multiplyScalar(w)}l.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}s.boundingBox=i;let a=new Un;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function l_(s,e,t){let n=e.attributes,i=[];function r(a,l){return t.getDependency("accessor",a).then(function(c){s.setAttribute(l,c)})}for(let a in n){let l=bf[a]||a.toLowerCase();l in s.attributes||i.push(r(n[a],l))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(l){s.setIndex(l)});i.push(a)}return Pt.workingColorSpace!==Dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Pt.workingColorSpace}" not supported.`),es(s,e),A3(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?w3(s,e.targets,t):s})}var xh=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?l(e):l(s),r,a=WebAssembly.instantiate(i,{}).then(function(y){r=y.instance,r.exports.__wasm_call_ctors()});function l(y){for(var E=new Uint8Array(y.length),R=0;R<y.length;++R){var M=y.charCodeAt(R);E[R]=M>96?M-97:M>64?M-39:M+4}for(var I=0,R=0;R<y.length;++R)E[I++]=E[R]<60?n[E[R]]:(E[R]-60)*64+E[++R];return E.buffer.slice(0,I)}function c(y,E,R,M,I,C,S){var T=y.exports.sbrk,z=M+3&-4,k=T(z*I),G=T(C.length),O=new Uint8Array(y.exports.memory.buffer);O.set(C,G);var W=E(k,M,I,G,C.length);if(W==0&&S&&S(k,z,I),R.set(O.subarray(k,k+M*I)),T(k-T(0)),W!=0)throw new Error("Malformed buffer data: "+W)}var u={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],m=0;function g(y){var E={object:new Worker(y),pending:0,requests:{}};return E.object.onmessage=function(R){var M=R.data;E.pending-=M.count,E.requests[M.id][M.action](M.value),delete E.requests[M.id]},E}function _(y){for(var E="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+v.name+";"+c.toString()+v.toString(),R=new Blob([E],{type:"text/javascript"}),M=URL.createObjectURL(R),I=f.length;I<y;++I)f[I]=g(M);for(var I=y;I<f.length;++I)f[I].object.postMessage({});f.length=y,URL.revokeObjectURL(M)}function w(y,E,R,M,I){for(var C=f[0],S=1;S<f.length;++S)f[S].pending<C.pending&&(C=f[S]);return new Promise(function(T,z){var k=new Uint8Array(R),G=++m;C.pending+=y,C.requests[G]={resolve:T,reject:z},C.object.postMessage({id:G,count:y,size:E,source:k,mode:M,filter:I},[k.buffer])})}function v(y){var E=y.data;self.ready.then(function(R){if(!E.id)return self.close();try{var M=new Uint8Array(E.count*E.size);c(R,R.exports[E.mode],M,E.count,E.size,E.source,R.exports[E.filter]),self.postMessage({id:E.id,count:E.count,action:"resolve",value:M},[M.buffer])}catch(I){self.postMessage({id:E.id,count:E.count,action:"reject",value:I})}})}return{ready:a,supported:!0,useWorkers:function(y){_(y)},decodeVertexBuffer:function(y,E,R,M,I){c(r,r.exports.meshopt_decodeVertexBuffer,y,E,R,M,r.exports[u[I]])},decodeIndexBuffer:function(y,E,R,M){c(r,r.exports.meshopt_decodeIndexBuffer,y,E,R,M)},decodeIndexSequence:function(y,E,R,M){c(r,r.exports.meshopt_decodeIndexSequence,y,E,R,M)},decodeGltfBuffer:function(y,E,R,M,I,C){c(r,r.exports[d[I]],y,E,R,M,r.exports[u[C]])},decodeGltfBufferAsync:function(y,E,R,M,I){return f.length>0?w(y,E,R,d[M],u[I]):a.then(function(){var C=new Uint8Array(y*E);return c(r,r.exports[d[M]],C,y,E,R,r.exports[u[I]]),C})}}})();var Cl=new V;function di(s,e,t,n,i,r){let a=2*Math.PI*i/4,l=Math.max(r-2*i,0),c=Math.PI/4;Cl.copy(e),Cl[n]=0,Cl.normalize();let u=.5*a/(a+l),d=1-Cl.angleTo(s)/c;return Math.sign(Cl[t])===1?d*u:l/(a+l)+u+u*(1-d)}var Pn=class s extends oi{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let c=new V,u=new V,d=new V(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,m=this.attributes.normal.array,g=this.attributes.uv.array,_=f.length/6,w=new V,v=.5/a;for(let y=0,E=0;y<f.length;y+=3,E+=2)switch(c.fromArray(f,y),u.copy(c),u.x-=Math.sign(u.x)*v,u.y-=Math.sign(u.y)*v,u.z-=Math.sign(u.z)*v,u.normalize(),f[y+0]=d.x*Math.sign(c.x)+u.x*r,f[y+1]=d.y*Math.sign(c.y)+u.y*r,f[y+2]=d.z*Math.sign(c.z)+u.z*r,m[y+0]=u.x,m[y+1]=u.y,m[y+2]=u.z,Math.floor(y/_)){case 0:w.set(1,0,0),g[E+0]=di(w,u,"z","y",r,n),g[E+1]=1-di(w,u,"y","z",r,t);break;case 1:w.set(-1,0,0),g[E+0]=1-di(w,u,"z","y",r,n),g[E+1]=1-di(w,u,"y","z",r,t);break;case 2:w.set(0,1,0),g[E+0]=1-di(w,u,"x","z",r,e),g[E+1]=di(w,u,"z","x",r,n);break;case 3:w.set(0,-1,0),g[E+0]=1-di(w,u,"x","z",r,e),g[E+1]=1-di(w,u,"z","x",r,n);break;case 4:w.set(0,0,1),g[E+0]=1-di(w,u,"x","y",r,e),g[E+1]=1-di(w,u,"y","x",r,t);break;case 5:w.set(0,0,-1),g[E+0]=di(w,u,"x","y",r,e),g[E+1]=1-di(w,u,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var R3="#1b74c9";function Pl(s){let e=new Gi,t=new oi,n=(l,c,u,d)=>{let f=new _t(t,new tn({color:new ct(l).multiplyScalar(c)}));f.position.set(...u),f.scale.set(...d),f.lookAt(0,0,0),e.add(f)};e.add(new _t(new Vi(20,32,16),new tn({color:new ct("#dfe6ee").multiplyScalar(.62),side:Mn})));let i=new _t(new wr(20,32),new tn({color:new ct("#d9dee5").multiplyScalar(.5)}));i.position.z=-2,e.add(i),n("#ffffff",7,[3,-5,7],[5,3,.1]),n("#eaf3ff",3.2,[2,7,4],[3,5,.1]),n("#fff6ec",3,[-6,-2,5],[2,5,.1]),n("#20252c",1,[8,0,.5],[9,1.6,.1]);let r=new ja(s),a=r.fromScene(e,.03).texture;return r.dispose(),a}function h_(s,{size:e=256,color:t="#fff",frame:n=!1}={}){let i=document.createElement("canvas");i.width=i.height=e;let r=i.getContext("2d");r.fillStyle=r.strokeStyle=t,r.textAlign="center",r.textBaseline="alphabetic",r.font=`900 ${e*.66}px Lato, "Helvetica Neue", Arial, sans-serif`;let a=r.measureText(s);r.fillText(s,e/2,e/2+(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2),n&&(r.lineWidth=e*.022,r.beginPath(),r.roundRect(e*.03,e*.03,e*.94,e*.94,e*.12),r.stroke());let l=new vi(i);return l.colorSpace=en,l.anisotropy=8,l}function C3(s){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=64,t.fillStyle=s,t.beginPath(),t.roundRect(0,0,64,64,12),t.fill(),t.globalCompositeOperation="destination-out",t.globalAlpha=.45,t.beginPath(),t.roundRect(9,9,46,46,6),t.fill();let n=new vi(e);return n.colorSpace=en,n}function Za(s,e,t,n){let i=document.createElement("canvas"),r=128;i.width=i.height=r;let a=i.getContext("2d"),l=a.createImageData(r,r),c=s+2*t,u=e+2*t;for(let f=0;f<r;f++)for(let m=0;m<r;m++){let g=Math.max(0,Math.abs((m+.5)/r-.5)*c-s/2)/t,_=Math.max(0,Math.abs((f+.5)/r-.5)*u-e/2)/t;l.data[4*(f*r+m)+3]=255*Math.max(0,1-Math.hypot(g,_))**2.2}a.putImageData(l,0,0);let d=new _t(new Bn(c,u),new tn({color:"#0b1a2b",map:new vi(i),transparent:!0,opacity:n,depthWrite:!1}));return d.position.z=9e-4,d.renderOrder=1,d}var Ps=s=>new V(...s),P3={},Gr=s=>P3[s]??=new Ja().setMeshoptDecoder(xh).loadAsync(s).then(e=>Object.fromEntries(e.scene.children.map(t=>[t.name,t]))),Hr=()=>({white:new Ht({color:"#f1f2f3",roughness:.34,clearcoat:.35,clearcoatRoughness:.25}),off_white:new Ht({color:"#dfe3e6",roughness:.4,clearcoat:.2,clearcoatRoughness:.3}),black:new Zt({color:"#23262a",roughness:.42}),light_blue:new Zt({color:"#0b6fc4",roughness:.3,emissive:"#1b8cff",emissiveIntensity:.6}),green:new Zt({color:"#2fae6a",roughness:.4})}),ts=class{constructor(e,{lite:t=!1,desk:n=Br,bases:i=[0]}={}){Object.assign(this,{lite:t,desk:n,bases:i});let r=this.renderer=new $s({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});r.toneMapping=Ts,r.toneMappingExposure=1,r.shadowMap.enabled=!0,r.shadowMap.type=Es,this.scene=new Gi,this.scene.environment=Pl(r),this.scene.environmentIntensity=.62,this.camera=new rn(24,2,.1,20),this.camera.up.set(0,0,1),this.orbit={az:.27,el:.41,taz:.27,tel:.41,dist:2.46},this.ray=new Ms,this.lights(),this.table()}lights(){let e=this.lite?2:8,t=Ps([1.1,-1.5,2.6]),n=Ps([.8,.6,0]).normalize(),i=new V().crossVectors(t,n).normalize();for(let r=0;r<e;r++){let a=r/e*Math.PI*2+.4,l=this.lite?.07:.07+.09*(r%2),c=new xi("#fff8f0",2.1/e);c.position.copy(t).addScaledVector(n,l*Math.cos(a)).addScaledVector(i,l*Math.sin(a)),c.target.position.set(.3,0,.2),c.castShadow=!0,c.shadow.mapSize.setScalar(1024),c.shadow.radius=this.lite?5:7,c.shadow.bias=-4e-4,c.shadow.normalBias=.004,Object.assign(c.shadow.camera,{left:-.95,right:.95,top:.95,bottom:-.95,near:.8,far:5.5}),this.scene.add(c,c.target)}}table(){let{x:t,y:n,hx:i,hy:r,t:a}=this.desk,l=new yi;l.moveTo(-i+.05,-r),l.lineTo(i-.05,-r),l.quadraticCurveTo(i,-r,i,-r+.05),l.lineTo(i,r-.05),l.quadraticCurveTo(i,r,i-.05,r),l.lineTo(-i+.05,r),l.quadraticCurveTo(-i,r,-i,r-.05),l.lineTo(-i,-r+.05),l.quadraticCurveTo(-i,-r,-i+.05,-r);let c=.004,u=new bs(l,{depth:a-2*c,bevelEnabled:!0,bevelThickness:c,bevelSize:c,bevelOffset:-c,bevelSegments:4,curveSegments:16}),d=new _t(u,new Zt({color:this.desk.color??"#fbfcfd",roughness:.6}));d.position.set(t,n,-a+c),d.receiveShadow=d.castShadow=!0,this.scene.add(d);for(let m of this.bases){let g=Za(.2,.17,.05,.42);g.position.x=m-(m>0?-.045:.045),this.scene.add(g)}let f=new _t(new Bn(8,8),new Ar({color:"#1b2a3a",opacity:.16}));f.position.z=-.16,f.receiveShadow=!0,this.scene.add(f)}async load(e,t){let[n]=await Promise.all([Gr(e),document.fonts?.load("900 64px Lato").catch(()=>{})]),i=Hr();this.robot=[],t.names.forEach((r,a)=>{let l=n[r]??(/_finger$/.test(r)?n.finger:null);if(!l||/^block/.test(r))return;let c=new kt,u=l.clone(!0);u.traverse(d=>{d.isMesh&&(d.material=i[d.material.name]??i.white,d.castShadow=d.receiveShadow=!0,d.userData.body=a)}),c.add(u),this.scene.add(c),this.robot.push({body:a,holder:c})}),this.makeBlocks(t),this.sync(t)}makeBlocks(e){let t=new Pn(2*jt,2*jt,2*jt,5,.0038),n=n_(Al.map(i=>{let r=new Bn(1.72*jt,1.72*jt),a=Ps(i.n),l=Ps(i.up);return r.applyMatrix4(new vt().makeBasis(new V().crossVectors(l,a),l,a).setPosition(a.multiplyScalar(jt+12e-5)))}));this.blocks=e.letters.map((i,r)=>{let a=new kt,l=new _t(t,new Ht({color:this.colors?.[r]??R3,roughness:.38,clearcoat:.3,clearcoatRoughness:.35,emissive:this.colors?.[r]??"#3f9bff",emissiveIntensity:0}));l.castShadow=l.receiveShadow=!0;let c=new _t(n,new Zt({map:h_(i),transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));c.receiveShadow=!0,c.visible=!this.colors;let u=new _t(new Vi(jt*1.75,8,6),new tn({visible:!1}));u.userData.block=r,a.add(l,c,u),this.scene.add(a);let d=new _t(new Bn(.066,.066),new tn({map:this.colors?C3(this.colors[r]):h_(i,{color:"#0d2a47",frame:!0}),transparent:!0,opacity:.26,depthWrite:!1}));d.quaternion.setFromRotationMatrix(new vt().makeBasis(Ps([0,1,0]),Ps([-1,0,0]),Ps([0,0,1]))),d.position.set(e.slots[r][0],e.slots[r][1],6e-4),this.scene.add(d);let f=Za(2*jt-.004,2*jt-.004,.02,.5);return this.scene.add(f),{g:a,body:l,grab:u,mark:d,shade:f,glow:0}})}sync(e){let{xpos:t,xquat:n}=e.data,i=e.names.indexOf("block0"),r=(a,l)=>{a.position.set(t[3*l],t[3*l+1],t[3*l+2]),a.quaternion.set(n[4*l+1],n[4*l+2],n[4*l+3],n[4*l])};for(let a of this.robot)r(a.holder,a.body);this.blocks.forEach((a,l)=>{r(a.g,i+l);let c=a.g.position,u=Math.max(0,c.z-jt),d=c.z>0&&Math.abs(c.x-Br.x)<Br.hx&&Math.abs(c.y)<Br.hy;a.shade.position.x=c.x,a.shade.position.y=c.y,a.shade.rotation.z=e.blocks[l].heading,a.shade.material.opacity=d?.5*Math.exp(-u/.018):0,a.mark.position.x=e.slots[l][0],a.mark.position.y=e.slots[l][1],a.seat=e.under[l]!==null?0:this.colors?.75:e.settled[l]?0:.26})}resize(e,t,n){this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.compact=t<340,this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.place()}place(){if(this.shot){let{at:a,az:l,el:c,h:u,w:d}=this.shot,f=Math.max(u,d/this.camera.aspect)/2/Math.tan(this.camera.fov*Math.PI/360);this.camera.position.set(a[0]+f*Math.cos(c)*Math.cos(l),a[1]+f*Math.cos(c)*Math.sin(l),a[2]+f*Math.sin(c)),this.camera.lookAt(...a),this.camera.updateMatrixWorld();return}let{az:e,el:t}=this.orbit,n=this.camera.aspect,i=this.compact?Ps([.3,0,.268]):Ps([.27,0,.222]),r=(this.compact?2.2:this.orbit.dist)*Math.max(1,1.42/n);this.camera.position.set(i.x+r*Math.cos(t)*Math.cos(e),i.y+r*Math.cos(t)*Math.sin(e),i.z+r*Math.sin(t)),this.camera.lookAt(i),this.camera.updateMatrixWorld()}aim(e,t){return this.ray.setFromCamera(new Ue(e,t),this.camera),this.ray.ray}pick(e,t){this.aim(e,t);let n=this.ray.intersectObjects(this.blocks.map(r=>r.grab),!1)[0],i=this.ray.intersectObjects(this.robot.map(r=>r.holder),!0)[0];return n&&(!i||n.distance<i.distance+.03)?{block:n.object.userData.block,point:n.point}:i?{body:i.object.userData.body,point:i.point}:null}onPlane(e,t,n,i){let r=new sn().setFromNormalAndCoplanarPoint(n,i);return this.aim(e,t).intersectPlane(r,new V)}draw(e,t){let n=this.orbit,i=1-Math.exp(-e*9);n.az+=(n.taz-n.az)*i,n.el+=(n.tel-n.el)*i,this.place(),this.blocks.forEach((r,a)=>{r.glow+=((a===t?.32:0)-r.glow)*i,r.body.material.emissiveIntensity=r.glow,r.mark.material.opacity+=(r.seat-r.mark.material.opacity)*i}),this.renderer.render(this.scene,this.camera)}};var xf={go1:{xml:`<mujoco model="go1 feet only">
<compiler angle="radian" autolimits="true"/>
<option iterations="4" ls_iterations="8" timestep="0.004" integrator="Euler">
<flag eulerdamp="disable"/>
</option>
<default>
<default class="go1">
<geom condim="1" contype="0" conaffinity="0"/>
<joint axis="0 1 0" armature="0.005" damping="0.5"/>
<position forcerange="-23.7 23.7" inheritrange="1" kp="35"/>
<default class="abduction">
<joint axis="1 0 0" range="-0.863 0.863" frictionloss="0.3"/>
</default>
<default class="hip">
<joint range="-0.686 4.501" frictionloss="0.3"/>
</default>
<default class="knee">
<joint range="-2.818 -0.888" frictionloss="1.0"/>
<position forcerange="-35.55 35.55"/>
</default>
<default class="visual">
<geom type="mesh" contype="0" conaffinity="0" group="2"/>
</default>
<default class="collision">
<geom contype="0" conaffinity="3" group="3" type="capsule"/>
<default class="hip_left1">
<geom size="0.046 0.02" pos="0 0.045 0" quat="1 1 0 0" type="cylinder"/>
</default>
<default class="hip_left2">
<geom size="0.031 0.02" pos="0 0.065 0" quat="1 1 0 0" type="cylinder"/>
</default>
<default class="hip_left3">
<geom size="0.046 0.02" quat="1 1 0 0" type="cylinder"/>
</default>
<default class="hip_right1">
<geom size="0.046 0.02" pos="0 -0.045 0" quat="1 1 0 0" type="cylinder"/>
</default>
<default class="hip_right2">
<geom size="0.031 0.02" pos="0 -0.065 0" quat="1 1 0 0" type="cylinder"/>
</default>
<default class="hip_right3">
<geom size="0.046 0.02" quat="1 1 0 0" type="cylinder"/>
</default>
<default class="thigh1">
<geom size="0.015" fromto="-0.02 0 0 -0.02 0 -0.16"/>
</default>
<default class="thigh2">
<geom size="0.015" fromto="0 0 0 -0.02 0 -0.1"/>
</default>
<default class="thigh3">
<geom size="0.015" fromto="-0.02 0 -0.16 0 0 -0.2"/>
</default>
<default class="calf1">
<geom size="0.01" fromto="0 0 0 0.02 0 -0.13"/>
</default>
<default class="calf2">
<geom size="0.01" fromto="0.02 0 -0.13 0 0 -0.2"/>
</default>
<default class="foot">
<geom type="sphere" size="0.023" pos="0 0 -0.213" solimp="0.9 .95 0.023" contype="0" conaffinity="3"/>
</default>
</default>
</default>
</default>
<worldbody>
<geom name="floor" type="plane" size="0 0 1" contype="1" conaffinity="0" priority="1" friction="0.6" condim="3"/>
<body name="ball" pos="0 0 -5"><joint name="ball" type="free" damping="0.0006"/><geom name="ball" type="sphere" size="0.075" mass="0.12" contype="2" conaffinity="1" condim="4" priority="2" friction="0.7 0.003 0.002" solref="-2600 -9"/></body>
<body name="trunk" pos="0 0 0.445" childclass="go1">
<site name="head" pos="0.3 0 0" rgba="1 0 0 1" size="0.02" group="5"/>
<inertial pos="0.0223 0.002 -0.0005" quat="-0.00342088 0.705204 0.000106698 0.708996" mass="5.204"
diaginertia="0.0716565 0.0630105 0.0168101"/>
<freejoint/>
<geom class="collision" size="0.125 0.04 0.057" type="box"/>
<geom class="collision" quat="1 0 1 0" pos="0 -0.04 0" size="0.058 0.125" type="cylinder"/>
<geom class="collision" quat="1 0 1 0" pos="0 +0.04 0" size="0.058 0.125" type="cylinder"/>
<site name="imu" pos="-0.01592 -0.06659 -0.00617" group="5"/>
<body name="FR_hip" pos="0.1881 -0.04675 0">
<inertial pos="-0.0049166 0.00762615 -8.865e-05" quat="0.507341 0.514169 0.495027 0.482891" mass="0.68"
diaginertia="0.000734064 0.000468438 0.000398719"/>
<joint class="abduction" name="FR_hip_joint"/>
<geom class="hip_right1"/>
<geom class="hip_right2"/>
<body name="FR_thigh" pos="0 -0.08 0">
<inertial pos="-0.00304722 0.019315 -0.0305004" quat="0.65243 -0.0272313 0.0775126 0.753383" mass="1.009"
diaginertia="0.00478717 0.00460903 0.000709268"/>
<joint class="hip" name="FR_thigh_joint"/>
<geom class="thigh1"/>
<geom class="thigh2"/>
<geom class="thigh3"/>
<body name="FR_calf" pos="0 0 -0.213">
<inertial pos="0.00429862 0.000976676 -0.146197" quat="0.691246 0.00357467 0.00511118 0.722592"
mass="0.195862" diaginertia="0.00149767 0.00148468 3.58427e-05"/>
<joint class="knee" name="FR_calf_joint"/>
<geom class="calf1"/>
<geom class="calf2"/>
<geom name="FR" class="foot"/>
<site name="FR" pos="0 0 -0.213" type="sphere" size="0.023" group="5"/>
</body>
</body>
</body>
<body name="FL_hip" pos="0.1881 0.04675 0">
<inertial pos="-0.0049166 -0.00762615 -8.865e-05" quat="0.482891 0.495027 0.514169 0.507341" mass="0.68"
diaginertia="0.000734064 0.000468438 0.000398719"/>
<joint class="abduction" name="FL_hip_joint"/>
<geom class="hip_left1"/>
<geom class="hip_left2"/>
<body name="FL_thigh" pos="0 0.08 0">
<inertial pos="-0.00304722 -0.019315 -0.0305004" quat="0.753383 0.0775126 -0.0272313 0.65243" mass="1.009"
diaginertia="0.00478717 0.00460903 0.000709268"/>
<joint class="hip" name="FL_thigh_joint"/>
<geom class="thigh1"/>
<geom class="thigh2"/>
<geom class="thigh3"/>
<body name="FL_calf" pos="0 0 -0.213">
<inertial pos="0.00429862 0.000976676 -0.146197" quat="0.691246 0.00357467 0.00511118 0.722592"
mass="0.195862" diaginertia="0.00149767 0.00148468 3.58427e-05"/>
<joint class="knee" name="FL_calf_joint"/>
<geom class="calf1"/>
<geom class="calf2"/>
<geom name="FL" class="foot"/>
<site name="FL" pos="0 0 -0.213" type="sphere" size="0.023" group="5"/>
</body>
</body>
</body>
<body name="RR_hip" pos="-0.1881 -0.04675 0">
<inertial pos="0.0049166 0.00762615 -8.865e-05" quat="0.495027 0.482891 0.507341 0.514169" mass="0.68"
diaginertia="0.000734064 0.000468438 0.000398719"/>
<joint class="abduction" name="RR_hip_joint"/>
<geom class="hip_right1"/>
<geom class="hip_right2"/>
<geom class="hip_right3"/>
<body name="RR_thigh" pos="0 -0.08 0">
<inertial pos="-0.00304722 0.019315 -0.0305004" quat="0.65243 -0.0272313 0.0775126 0.753383" mass="1.009"
diaginertia="0.00478717 0.00460903 0.000709268"/>
<joint class="hip" name="RR_thigh_joint"/>
<geom class="thigh1"/>
<geom class="thigh2"/>
<geom class="thigh3"/>
<body name="RR_calf" pos="0 0 -0.213">
<inertial pos="0.00429862 0.000976676 -0.146197" quat="0.691246 0.00357467 0.00511118 0.722592"
mass="0.195862" diaginertia="0.00149767 0.00148468 3.58427e-05"/>
<joint class="knee" name="RR_calf_joint"/>
<geom class="calf1"/>
<geom class="calf2"/>
<geom name="RR" class="foot"/>
<site name="RR" pos="0 0 -0.213" type="sphere" size="0.023" group="5"/>
</body>
</body>
</body>
<body name="RL_hip" pos="-0.1881 0.04675 0">
<inertial pos="0.0049166 -0.00762615 -8.865e-05" quat="0.514169 0.507341 0.482891 0.495027" mass="0.68"
diaginertia="0.000734064 0.000468438 0.000398719"/>
<joint class="abduction" name="RL_hip_joint"/>
<geom class="hip_left1"/>
<geom class="hip_left2"/>
<geom class="hip_left3"/>
<body name="RL_thigh" pos="0 0.08 0">
<inertial pos="-0.00304722 -0.019315 -0.0305004" quat="0.753383 0.0775126 -0.0272313 0.65243" mass="1.009"
diaginertia="0.00478717 0.00460903 0.000709268"/>
<joint class="hip" name="RL_thigh_joint"/>
<geom class="thigh1"/>
<geom class="thigh2"/>
<geom class="thigh3"/>
<body name="RL_calf" pos="0 0 -0.213">
<inertial pos="0.00429862 0.000976676 -0.146197" quat="0.691246 0.00357467 0.00511118 0.722592"
mass="0.195862" diaginertia="0.00149767 0.00148468 3.58427e-05"/>
<joint class="knee" name="RL_calf_joint"/>
<geom class="calf1"/>
<geom class="calf2"/>
<geom name="RL" class="foot"/>
<site name="RL" pos="0 0 -0.213" type="sphere" size="0.023" group="5"/>
</body>
</body>
</body>
</body>
</worldbody>
<actuator>
<position class="abduction" name="FR_hip" joint="FR_hip_joint"/>
<position class="hip" name="FR_thigh" joint="FR_thigh_joint"/>
<position class="knee" name="FR_calf" joint="FR_calf_joint"/>
<position class="abduction" name="FL_hip" joint="FL_hip_joint"/>
<position class="hip" name="FL_thigh" joint="FL_thigh_joint"/>
<position class="knee" name="FL_calf" joint="FL_calf_joint"/>
<position class="abduction" name="RR_hip" joint="RR_hip_joint"/>
<position class="hip" name="RR_thigh" joint="RR_thigh_joint"/>
<position class="knee" name="RR_calf" joint="RR_calf_joint"/>
<position class="abduction" name="RL_hip" joint="RL_hip_joint"/>
<position class="hip" name="RL_thigh" joint="RL_thigh_joint"/>
<position class="knee" name="RL_calf" joint="RL_calf_joint"/>
</actuator>
<sensor><velocimeter site="imu" name="linvel"/><gyro site="imu" name="gyro"/></sensor>
</mujoco>
`,sizes:[48,512,256,128,12]},g1:{xml:`<mujoco model="g1_29dof_rev_1_0">
<compiler angle="radian" autolimits="true"/>
<option iterations="4" ls_iterations="8" timestep=".002" integrator="Euler">
<flag eulerdamp="disable"/>
</option>
<default>
<default class="g1">
<geom condim="1" contype="0" conaffinity="0"/>
<joint frictionloss="0.1" damping="2"/>
<position inheritrange="1" kp="75"/>
<default class="hip">
<default class="hip_pitch">
<joint axis="0 1 0" range="-2.5307 2.8798" actuatorfrcrange="-88 88" armature="0.01017752004"/>
</default>
<default class="hip_roll">
<joint axis="1 0 0" range="-0.5236 2.9671" actuatorfrcrange="-139 139" armature="0.025101925"/>
</default>
<default class="hip_yaw">
<joint axis="0 0 1" range="-2.7576 2.7576" actuatorfrcrange="-88 88" armature="0.01017752004"/>
</default>
</default>
<default class="knee">
<joint axis="0 1 0" range="-0.087267 2.8798" actuatorfrcrange="-139 139" armature="0.025101925"/>
</default>
<default class="ankle">
<default class="ankle_pitch">
<position kp="20"/>
<joint axis="0 1 0" range="-0.87267 0.5236" actuatorfrcrange="-50 50" damping="1" armature="0.00721945"/>
</default>
<default class="ankle_roll">
<position kp="2"/>
<joint axis="1 0 0" range="-0.2618 0.2618" actuatorfrcrange="-50 50" damping=".2" armature="0.00721945"/>
</default>
</default>
<default class="waist_yaw">
<joint axis="0 0 1" range="-2.618 2.618" actuatorfrcrange="-88 88" armature="0.01017752004"/>
</default>
<default class="waist_pitch">
<joint axis="0 1 0" range="-0.52 0.52" actuatorfrcrange="-50 50" armature="0.00721945"/>
</default>
<default class="waist_roll">
<joint axis="1 0 0" range="-0.52 0.52" actuatorfrcrange="-50 50" armature="0.00721945"/>
</default>
<default class="shoulder">
<default class="shoulder_pitch">
<joint axis="0 1 0" range="-3.0892 2.6704" actuatorfrcrange="-25 25" armature="0.003609725"/>
</default>
<default class="shoulder_roll">
<joint axis="1 0 0" actuatorfrcrange="-25 25" armature="0.003609725" />
</default>
<default class="shoulder_yaw">
<joint axis="0 0 1" range="-2.618 2.618" actuatorfrcrange="-25 25" armature="0.003609725"/>
</default>
</default>
<default class="elbow">
<joint axis="0 1 0" range="-1.0472 2.0944" actuatorfrcrange="-25 25" armature="0.003609725"/>
</default>
<default class="wrist">
<position kp="2"/>
<joint damping=".2"/>
<default class="wrist_roll">
<joint axis="1 0 0" range="-1.97222 1.97222" actuatorfrcrange="-25 25" armature="0.003609725"/>
</default>
<default class="wrist_pitch">
<joint axis="0 1 0" range="-1.61443 1.61443" actuatorfrcrange="-5 5" armature="0.00425"/>
</default>
<default class="wrist_yaw">
<joint axis="0 0 1" range="-1.61443 1.61443" actuatorfrcrange="-5 5" armature="0.00425"/>
</default>
</default>
<default class="visual">
<geom group="2" type="mesh" density="0"/>
</default>
<default class="collision">
<geom contype="0" conaffinity="3" group="3" rgba=".2 .6 .2 .3"/>
<default class="foot">
<geom size="0.085 0.03 0.005"/>
</default>
</default>
<site group="5" rgba="1 0 0 1"/>
</default>
</default>
<worldbody>
<geom name="floor" type="plane" size="0 0 1" contype="1" conaffinity="0" priority="1" friction="0.6" condim="3"/>
<body name="ball" pos="0 0 -5"><joint name="ball" type="free" damping="0.0006"/><geom name="ball" type="sphere" size="0.075" mass="0.12" contype="2" conaffinity="1" condim="4" priority="2" friction="0.7 0.003 0.002" solref="-2600 -9"/></body>
<body name="pelvis" pos="0 0 0.793" childclass="g1"><geom class="collision" type="capsule" size="0.07" fromto="0 -0.05 -0.05 0 0.05 -0.05"/>
<inertial pos="0 0 -0.07605" quat="1 0 -0.000399148 0" mass="3.813" diaginertia="0.010549 0.0093089 0.0079184"/>
<freejoint name="floating_base_joint"/>
<site name="imu_in_pelvis" size="0.01" pos="0.04525 0 -0.08339"/>
<body name="left_hip_pitch_link" pos="0 0.064452 -0.1027">
<inertial pos="0.002741 0.047791 -0.02606" quat="0.954862 0.293964 0.0302556 0.030122" mass="1.35"
diaginertia="0.00181517 0.00153422 0.00116212"/>
<joint name="left_hip_pitch_joint" class="hip_pitch"/>
<body name="left_hip_roll_link" pos="0 0.052 -0.030465" quat="0.996179 0 -0.0873386 0">
<inertial pos="0.029812 -0.001045 -0.087934" quat="0.977808 -1.97119e-05 0.205576 -0.0403793" mass="1.52"
diaginertia="0.00254986 0.00241169 0.00148755"/>
<joint name="left_hip_roll_joint" class="hip_roll"/>
<geom name="left_thigh" class="collision" type="capsule" size="0.06" fromto="0.02 0 0 0.02 0 -0.2"/>
<body name="left_hip_yaw_link" pos="0.025001 0 -0.12412">
<inertial pos="-0.057709 -0.010981 -0.15078" quat="0.600598 0.15832 0.223482 0.751181" mass="1.702"
diaginertia="0.00776166 0.00717575 0.00160139"/>
<joint name="left_hip_yaw_joint" class="hip_yaw"/>
<body name="left_knee_link" pos="-0.078273 0.0021489 -0.17734" quat="0.996179 0 0.0873386 0">
<inertial pos="0.005457 0.003964 -0.12074" quat="0.923418 -0.0327699 0.0158246 0.382067" mass="1.932"
diaginertia="0.0113804 0.0112778 0.00146458"/>
<joint name="left_knee_joint" class="knee"/>
<geom name="left_shin" class="collision" type="capsule" size="0.08" fromto="0.02 0 0 0.02 0 -0.25"/>
<body name="left_ankle_pitch_link" pos="0 -9.4445e-05 -0.30001">
<inertial pos="-0.007269 0 0.011137" quat="0.603053 0.369225 0.369225 0.603053" mass="0.074"
diaginertia="1.89e-05 1.40805e-05 6.9195e-06"/>
<joint name="left_ankle_pitch_joint" class="ankle_pitch"/>
<body name="left_ankle_roll_link" pos="0 0 -0.017558">
<site name="left_foot" rgba="1 0 0 1"/>
<inertial pos="0.026505 0 -0.016425" quat="-0.000481092 0.728482 -0.000618967 0.685065" mass="0.608"
diaginertia="0.00167218 0.0016161 0.000217621"/>
<joint name="left_ankle_roll_joint" class="ankle_roll"/>
<geom name="left_foot" class="foot" pos="0.04 0 -0.029" size="0.09 0.03 0.008" type="box"/>
</body>
</body>
</body>
</body>
</body>
</body>
<body name="right_hip_pitch_link" pos="0 -0.064452 -0.1027">
<inertial pos="0.002741 -0.047791 -0.02606" quat="0.954862 -0.293964 0.0302556 -0.030122" mass="1.35"
diaginertia="0.00181517 0.00153422 0.00116212"/>
<joint name="right_hip_pitch_joint" class="hip_pitch"/>
<body name="right_hip_roll_link" pos="0 -0.052 -0.030465" quat="0.996179 0 -0.0873386 0">
<inertial pos="0.029812 0.001045 -0.087934" quat="0.977808 1.97119e-05 0.205576 0.0403793" mass="1.52"
diaginertia="0.00254986 0.00241169 0.00148755"/>
<joint name="right_hip_roll_joint" class="hip_roll"/>
<geom name="right_thigh" class="collision" type="capsule" size="0.06" fromto="0.02 0 0 0.02 0 -0.2"/>
<body name="right_hip_yaw_link" pos="0.025001 0 -0.12412">
<inertial pos="-0.057709 0.010981 -0.15078" quat="0.751181 0.223482 0.15832 0.600598" mass="1.702"
diaginertia="0.00776166 0.00717575 0.00160139"/>
<joint name="right_hip_yaw_joint" class="hip_yaw"/>
<body name="right_knee_link" pos="-0.078273 -0.0021489 -0.17734" quat="0.996179 0 0.0873386 0">
<inertial pos="0.005457 -0.003964 -0.12074" quat="0.923439 0.0345276 0.0116333 -0.382012" mass="1.932"
diaginertia="0.011374 0.0112843 0.00146452"/>
<joint name="right_knee_joint" class="knee"/>
<geom name="right_shin" class="collision" type="capsule" size="0.08" fromto="0.02 0 0 0.02 0 -0.25"/>
<body name="right_ankle_pitch_link" pos="0 9.4445e-05 -0.30001">
<inertial pos="-0.007269 0 0.011137" quat="0.603053 0.369225 0.369225 0.603053" mass="0.074"
diaginertia="1.89e-05 1.40805e-05 6.9195e-06"/>
<joint name="right_ankle_pitch_joint" class="ankle_pitch"/>
<body name="right_ankle_roll_link" pos="0 0 -0.017558">
<site name="right_foot" pos="0 0 0"/>
<inertial pos="0.026505 0 -0.016425" quat="0.000481092 0.728482 0.000618967 0.685065" mass="0.608"
diaginertia="0.00167218 0.0016161 0.000217621"/>
<joint name="right_ankle_roll_joint" class="ankle_roll"/>
<geom name="right_foot" class="foot" pos="0.04 0 -0.029" size="0.09 0.03 0.008" type="box"/>
</body>
</body>
</body>
</body>
</body>
</body>
<body name="waist_yaw_link">
<inertial pos="0.003494 0.000233 0.018034" quat="0.289697 0.591001 -0.337795 0.672821" mass="0.214"
diaginertia="0.000163531 0.000107714 0.000102205"/>
<joint name="waist_yaw_joint" class="waist_yaw"/>
<body name="waist_roll_link" pos="-0.0039635 0 0.044">
<inertial pos="0 2.3e-05 0" quat="0.5 0.5 -0.5 0.5" mass="0.086" diaginertia="8.245e-06 7.079e-06 6.339e-06"/>
<joint name="waist_roll_joint" class="waist_roll"/>
<body name="torso_link"><geom class="collision" type="capsule" size="0.08" fromto="0 -0.05 0.2 0 0.05 0.2"/><geom class="collision" type="capsule" size="0.07" fromto="0 -0.03 0.08 0 0.03 0.08"/><geom class="collision" type="sphere" size="0.075" pos="0.01 0 0.42"/>
<inertial pos="0.00203158 0.000339683 0.184568" quat="0.999803 -6.03319e-05 0.0198256 0.00131986"
mass="7.818" diaginertia="0.121847 0.109825 0.0273735"/>
<joint name="waist_pitch_joint" class="waist_pitch"/>
<site name="imu_in_torso" size="0.01" pos="-0.03959 -0.00224 0.14792"/>
<body name="left_shoulder_pitch_link" pos="0.0039563 0.10022 0.24778"
quat="0.990264 0.139201 1.38722e-05 -9.86868e-05">
<inertial pos="0 0.035892 -0.011628" quat="0.654152 0.0130458 -0.326267 0.68225" mass="0.718"
diaginertia="0.000465864 0.000432842 0.000406394"/>
<joint name="left_shoulder_pitch_joint" class="shoulder_pitch"/>
<body name="left_shoulder_roll_link" pos="0 0.038 -0.013831" quat="0.990268 -0.139172 0 0">
<inertial pos="-0.000227 0.00727 -0.063243" quat="0.701256 -0.0196223 -0.00710317 0.712604" mass="0.643"
diaginertia="0.000691311 0.000618011 0.000388977"/>
<joint name="left_shoulder_roll_joint" range="-1.5882 2.2515" class="shoulder_roll"/>
<body name="left_shoulder_yaw_link" pos="0 0.00624 -0.1032"><geom class="collision" type="capsule" size="0.04" fromto="0 0 0 0 0 -0.06"/>
<inertial pos="0.010773 -0.002949 -0.072009" quat="0.716879 -0.0964829 -0.0679942 0.687134"
mass="0.734" diaginertia="0.00106187 0.00103217 0.000400661"/>
<joint name="left_shoulder_yaw_joint" class="shoulder_yaw"/>
<body name="left_elbow_link" pos="0.015783 0 -0.080518"><geom class="collision" type="capsule" size="0.035" fromto="0 0 0 0.08 0 -0.01"/>
<inertial pos="0.064956 0.004454 -0.010062" quat="0.541765 0.636132 0.388821 0.388129" mass="0.6"
diaginertia="0.000443035 0.000421612 0.000259353"/>
<joint name="left_elbow_joint" class="elbow"/>
<body name="left_wrist_roll_link" pos="0.1 0.00188791 -0.01">
<inertial pos="0.0171394 0.000537591 4.8864e-07" quat="0.575338 0.411667 -0.574906 0.411094"
mass="0.085445" diaginertia="5.48211e-05 4.96646e-05 3.57798e-05"/>
<joint name="left_wrist_roll_joint" class="wrist_roll"/>
<body name="left_wrist_pitch_link" pos="0.038 0 0">
<inertial pos="0.0229999 -0.00111685 -0.00111658" quat="0.249998 0.661363 0.293036 0.643608"
mass="0.48405" diaginertia="0.000430353 0.000429873 0.000164648"/>
<joint name="left_wrist_pitch_joint" class="wrist_pitch"/>
<body name="left_wrist_yaw_link" pos="0.046 0 0">
<inertial pos="0.0708244 0.000191745 0.00161742" quat="0.510571 0.526295 0.468078 0.493188"
mass="0.254576" diaginertia="0.000646113 0.000559993 0.000147566"/>
<joint name="left_wrist_yaw_joint" class="wrist_yaw"/>
<site name="left_palm" pos="0.08 0 0" size="0.01"/>
<geom name="left_hand_collision" class="collision" type="capsule" size="0.05"
fromto="0.05 0 0 0.1 0 0" rgba=".2 .6 .2 .2"/>
</body>
</body>
</body>
</body>
</body>
</body>
</body>
<body name="right_shoulder_pitch_link" pos="0.0039563 -0.10021 0.24778"
quat="0.990264 -0.139201 1.38722e-05 9.86868e-05">
<inertial pos="0 -0.035892 -0.011628" quat="0.68225 -0.326267 0.0130458 0.654152" mass="0.718"
diaginertia="0.000465864 0.000432842 0.000406394"/>
<joint name="right_shoulder_pitch_joint" class="shoulder_pitch"/>
<body name="right_shoulder_roll_link" pos="0 -0.038 -0.013831" quat="0.990268 0.139172 0 0">
<inertial pos="-0.000227 -0.00727 -0.063243" quat="0.712604 -0.00710317 -0.0196223 0.701256"
mass="0.643" diaginertia="0.000691311 0.000618011 0.000388977"/>
<joint name="right_shoulder_roll_joint" range="-2.2515 1.5882" class="shoulder_roll"/>
<body name="right_shoulder_yaw_link" pos="0 -0.00624 -0.1032"><geom class="collision" type="capsule" size="0.04" fromto="0 0 0 0 0 -0.06"/>
<inertial pos="0.010773 0.002949 -0.072009" quat="0.687134 -0.0679942 -0.0964829 0.716879"
mass="0.734" diaginertia="0.00106187 0.00103217 0.000400661"/>
<joint name="right_shoulder_yaw_joint" class="shoulder_yaw"/>
<body name="right_elbow_link" pos="0.015783 0 -0.080518"><geom class="collision" type="capsule" size="0.035" fromto="0 0 0 0.08 0 -0.01"/>
<inertial pos="0.064956 -0.004454 -0.010062" quat="0.388129 0.388821 0.636132 0.541765" mass="0.6"
diaginertia="0.000443035 0.000421612 0.000259353"/>
<joint name="right_elbow_joint" class="elbow"/>
<body name="right_wrist_roll_link" pos="0.1 -0.00188791 -0.01">
<inertial pos="0.0171394 -0.000537591 4.8864e-07" quat="0.411667 0.575338 -0.411094 0.574906"
mass="0.085445" diaginertia="5.48211e-05 4.96646e-05 3.57798e-05"/>
<joint name="right_wrist_roll_joint" class="wrist_roll"/>
<body name="right_wrist_pitch_link" pos="0.038 0 0">
<inertial pos="0.0229999 0.00111685 -0.00111658" quat="0.643608 0.293036 0.661363 0.249998"
mass="0.48405" diaginertia="0.000430353 0.000429873 0.000164648"/>
<joint name="right_wrist_pitch_joint" class="wrist_pitch"/>
<body name="right_wrist_yaw_link" pos="0.046 0 0">
<inertial pos="0.0708244 -0.000191745 0.00161742" quat="0.493188 0.468078 0.526295 0.510571"
mass="0.254576" diaginertia="0.000646113 0.000559993 0.000147566"/>
<joint name="right_wrist_yaw_joint" class="wrist_yaw"/>
<site name="right_palm" pos="0.08 0 0" size="0.01"/>
<geom name="right_hand_collision" class="collision" type="capsule" size="0.05"
fromto="0.05 0 0 0.1 0 0" rgba=".2 .6 .2 .2"/>
</body>
</body>
</body>
</body>
</body>
</body>
</body>
</body>
</body>
</body>
</body>
</worldbody>
<actuator>
<position class="hip_pitch" name="left_hip_pitch_joint" joint="left_hip_pitch_joint"/>
<position class="hip_roll" name="left_hip_roll_joint" joint="left_hip_roll_joint"/>
<position class="hip_yaw" name="left_hip_yaw_joint" joint="left_hip_yaw_joint"/>
<position class="knee" name="left_knee_joint" joint="left_knee_joint"/>
<position class="ankle_pitch" name="left_ankle_pitch_joint" joint="left_ankle_pitch_joint"/>
<position class="ankle_roll" name="left_ankle_roll_joint" joint="left_ankle_roll_joint"/>
<position class="hip_pitch" name="right_hip_pitch_joint" joint="right_hip_pitch_joint"/>
<position class="hip_roll" name="right_hip_roll_joint" joint="right_hip_roll_joint"/>
<position class="hip_yaw" name="right_hip_yaw_joint" joint="right_hip_yaw_joint"/>
<position class="knee" name="right_knee_joint" joint="right_knee_joint"/>
<position class="ankle_pitch" name="right_ankle_pitch_joint" joint="right_ankle_pitch_joint"/>
<position class="ankle_roll" name="right_ankle_roll_joint" joint="right_ankle_roll_joint"/>
<position class="waist_yaw" name="waist_yaw_joint" joint="waist_yaw_joint"/>
<position class="waist_roll" name="waist_roll_joint" joint="waist_roll_joint"/>
<position class="waist_pitch" name="waist_pitch_joint" joint="waist_pitch_joint"/>
<position class="shoulder_pitch" name="left_shoulder_pitch_joint" joint="left_shoulder_pitch_joint"/>
<position class="shoulder_roll" name="left_shoulder_roll_joint" joint="left_shoulder_roll_joint"/>
<position class="shoulder_yaw" name="left_shoulder_yaw_joint" joint="left_shoulder_yaw_joint"/>
<position class="elbow" name="left_elbow_joint" joint="left_elbow_joint"/>
<position class="wrist_roll" name="left_wrist_roll_joint" joint="left_wrist_roll_joint"/>
<position class="wrist_pitch" name="left_wrist_pitch_joint" joint="left_wrist_pitch_joint"/>
<position class="wrist_yaw" name="left_wrist_yaw_joint" joint="left_wrist_yaw_joint"/>
<position class="shoulder_pitch" name="right_shoulder_pitch_joint" joint="right_shoulder_pitch_joint"/>
<position class="shoulder_roll" name="right_shoulder_roll_joint" joint="right_shoulder_roll_joint"/>
<position class="shoulder_yaw" name="right_shoulder_yaw_joint" joint="right_shoulder_yaw_joint"/>
<position class="elbow" name="right_elbow_joint" joint="right_elbow_joint"/>
<position class="wrist_roll" name="right_wrist_roll_joint" joint="right_wrist_roll_joint"/>
<position class="wrist_pitch" name="right_wrist_pitch_joint" joint="right_wrist_pitch_joint"/>
<position class="wrist_yaw" name="right_wrist_yaw_joint" joint="right_wrist_yaw_joint"/>
</actuator>
<sensor><velocimeter site="imu_in_pelvis" name="linvel"/><gyro site="imu_in_pelvis" name="gyro"/></sensor>
</mujoco>
`,sizes:[103,512,256,128,29]}};var{PI:u_,hypot:Il,atan2:wf,min:Ll,max:d_,cos:Wr,sin:Js}=Math,Qa=(s,e,t)=>Ll(t,d_(e,s)),Mf=s=>s*s*s*(10+s*(6*s-15)),I3=(s,e)=>[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],Vr=([s,e,t,n,i,r,a,l])=>[s,e,0,t,n,0,s,-e,0,t,n,0,0,0,i,r,a,0,l,0,0,0,r,-a,0,l,0,0,0],Ef=Vr([-.2,.03,.42,-.22,.02,.12,.16,.75]),L3={back:[[.55,Vr([-1.7,.12,2.3,-.2,.35,.5,.5,.7]),-1.35,0,0],[.55,Vr([-2.35,.14,2.5,-.5,.45,.7,.45,1.3]),-.45,.16,0],[.5,Vr([-2.3,.12,2.45,-.8,.3,-1.1,.2,.7]),.6,.33,1],[1.25,Ef,.02,.775,1]],front:[[.45,Vr([-.1,.06,.2,.3,0,.75,.35,-.3]),1.5,0,0],[.6,Vr([-1.55,.12,2.1,.3,0,-1.2,.2,1]),1.25,.36,0],[.5,Vr([-2.45,.12,2.4,-.8,.1,-1.35,.15,1]),.8,.33,1],[1.25,Ef,.02,.775,1]]},Sf=(s,e,t)=>[-s,e,t,s,e,t,-s,e,t,s,e,t],F3=[.1,.9,-1.8,-.1,.9,-1.8,.1,.9,-1.8,-.1,.9,-1.8];function wh(s){let{qpos:e,qvel:t}=s.data,[n,i,r,a]=[e[10],e[11],e[12],e[13]],l=[[1-2*(r*r+a*a),2*(i*r-n*a),2*(i*a+n*r)],[2*(i*r+n*a),1-2*(i*i+a*a),2*(r*a-n*i)],[2*(i*a-n*r),2*(r*a+n*i),1-2*(i*i+r*r)]];return{R:l,ax:c=>[l[0][c],l[1][c],l[2][c]],om:l.map(c=>c[0]*t[9]+c[1]*t[10]+c[2]*t[11]),z:e[9],v:[t[6],t[7],t[8]]}}function Tf(s,e,t,n,i,r){let a=Wr(e),l=Js(e),c=[a*Wr(t),l*Wr(t),-Js(t)],u=[-l,a,0],d=[a*Js(t),l*Js(t),Wr(t)],f=[0,0,0];[c,u,d].forEach((w,v)=>I3(s.ax(v),w).forEach((y,E)=>{f[E]+=.5*y}));let m=f.map((w,v)=>n*w-i*s.om[v]),g=Il(...m),_=Ll(1,r/(g||1));return m.map(w=>w*_)}function qr(s,e){let{actuator_gainprm:t,actuator_biasprm:n}=s.model,i=t.length/s.nu;s.kp0??=Array.from({length:s.nu},(r,a)=>t[a*i]);for(let r=0;r<s.nu;r++){let a=s.kp0[r]*(typeof e=="number"?e:e(r));t[r*i]=a,n[r*i+1]=-a}}function f_(s,e){let{subtree_com:t,xpos:n,xmat:i}=s.data,r=3*s.base;s.feet??=["left_ankle_roll_link","right_ankle_roll_link"].map(w=>s.names.indexOf(w));let a=[0,0];for(let w of s.feet)for(let v of[0,1])a[v]+=.5*(n[3*w+v]+.04*i[9*w+3*v]);let l=Wr(e),c=Js(e),u=[t[r]-a[0],t[r+1]-a[1]],d=[l*u[0]+c*u[1],-c*u[0]+l*u[1]],f=s.spec.dt,m=s.bal&&s.tick-s.bal.tick===1?s.bal:{C:[t[r],t[r+1]],v:[0,0]},g=[(t[r]-m.C[0])/f,(t[r+1]-m.C[1])/f],_=m.v.map((w,v)=>w+.12*(g[v]-w));return s.bal={C:[t[r],t[r+1]],v:_,tick:s.tick},{e:d,v:[l*_[0]+c*_[1],-c*_[0]+l*_[1]]}}function p_(s,e,t,n=1){let i=wh(s),r=f_(s,t),a=[...e],l=n*(5.2*r.e[0]+1.5*r.v[0]),c=n*(.9*r.e[1]+.3*r.v[1]),u=Math.asin(Qa(-i.R[2][0],-1,1)),d=Math.asin(Qa(i.R[2][1],-1,1));for(let f of[0,6])a[f+4]+=l,a[f]+=.5*n*u,a[f+1]+=c+.4*n*d,a[f+5]-=2*c;return{out:a,b:r,pitch:u,roll:d}}var Sh=class{constructor(e){this.w=e,this.t=-.35,this.i=0;let t=wh(e),n=t.ax(0),i=t.ax(2);if(e.kind==="g1"){let l=-n[2]<-.15;this.plan=L3[l?"back":"front"],this.route=l?"back":"front";let c=l?[-i[0],-i[1]]:[i[0],i[1]];this.yaw=Il(...c)>.3?wf(c[1],c[0]):wf(n[1],n[0]),this.th=l?-u_/2:u_/2}else{this.yaw=wf(n[1],n[0]),this.th=0;let l=i[2]<0,c=t.R[2][1];this.plan=[[.3,Sf(.05,1.5,-2.75),0,0,0],[l?.5:.35,Sf(.12,1.35,-2.7),0,0,0],[.2,Sf(.1,1.25,-2.6),0,0,0],[.5,F3,0,0,1]],this.side=Math.sign(c)||1}let a=e.data.qpos;this.from=Array.from(a.slice(14,14+e.nu)),this.z0=a[9],this.help=0,qr(e,.3),e.data.ctrl.set(this.from)}step(){let{w:e}=this,{dt:t,mass:n}=e.spec,i=e.data.xfrc_applied,r=6*e.base,a=wh(e),l=n*9.81;if(this.t+=t,this.t<0)return!1;let[c,u,d,f,m]=this.plan[this.i],g=Mf(Ll(1,this.t/c)),_=this.i===this.plan.length-1;(this.t===t||!this.stiff)&&(this.stiff=!0,qr(e,e.kind==="g1"?2.6:2));let w=this.from.map((y,E)=>y+g*(u[E]-y)),v=this.th+g*(d-this.th);if(e.kind==="g1"){Tf(a,this.yaw,v,260,26,95).forEach((z,k)=>{i[r+3+k]+=z});let E=this.z0+g*(f-this.z0),R=f>0?Qa(1100*(E-a.z)-90*a.v[2],0,.45*l):0;i[r+2]+=R;let M=f_(e,this.yaw),I=m*(this.i===this.plan.length-1?1:g),C=Wr(this.yaw),S=Js(this.yaw),T=[0,1].map(z=>Qa(I*(-900*M.e[z]-130*M.v[z]),-90,90));i[r]+=C*T[0]-S*T[1],i[r+1]+=S*T[0]+C*T[1],this.help=d_(this.help,Il(R,...T)/l),_&&g>.5&&(w=p_(e,w,this.yaw,(g-.5)*2).out)}else{let y=a.R[2][2],E=a.ax(0);if(y<-.3)for(let R of[0,1,2])i[r+3+R]+=9*this.side*E[R];if(y<.97&&Tf(a,this.yaw,0,40,3,17).forEach((M,I)=>{i[r+3+I]+=M}),this.i===1&&y<.9)return this.t>1.2?this.next():void e.data.ctrl.set(w)||!1}return e.data.ctrl.set(w),this.t>=c+(_?.25:0)?this.next():!1}next(){if(this.i===this.plan.length-1)return qr(this.w,1),!0;let{w:e}=this;return this.from=[...this.plan[this.i][1]],this.th=this.plan[this.i][2],this.z0=this.plan[this.i][3]||e.data.qpos[9],this.i++,this.t=0,!1}},Fl=class{constructor(e){this.w=e,this.t=0,this.from=Array.from(e.data.qpos.slice(14,14+e.nu)),this.yaw=e.pose.yaw}step(){let{w:e}=this;this.t+=e.spec.dt;let t=Mf(Ll(1,this.t/.7));this.t<.12&&qr(e,1+1.6*Ll(1,this.t/.1));let n=.012*Js(this.t*1.7),i=Ef.map((w,v)=>this.from[v]+t*(w-this.from[v]));i[14]+=t*n,i[16]+=t*n,i[23]-=t*n;let{out:r,b:a,pitch:l,roll:c}=p_(e,i,this.yaw,1);e.data.ctrl.set(r);let u=1-.8*Mf(Qa((this.t-.5)/1,0,1)),d=Wr(this.yaw),f=Js(this.yaw),m=e.data.xfrc_applied,g=6*e.base,_=[0,1].map(w=>Qa(u*(-1e3*a.e[w]-220*a.v[w]),-150*u,150*u));return m[g]+=d*_[0]-f*_[1],m[g+1]+=f*_[0]+d*_[1],Tf(wh(e),this.yaw,.02,200*u,20*u,45*u).forEach((w,v)=>{m[g+3+v]+=w}),this.off=Il(a.e[0]+.25*a.v[0],a.e[1]+.25*a.v[1])+.3*Il(l,c),this.t<.8?.5*this.off:this.off}};var{PI:eo,hypot:m_,atan2:g_,abs:Ai,min:__,max:Mh,cos:Dl,sin:Nl,exp:D3,tanh:N3}=Math,Af=s=>s-2*eo*Math.round(s/(2*eo)),Ri=(s,e,t)=>__(t,Mh(e,s)),k3={go1:{dt:.004,sub:5,z:.285,home:[.1,.9,-1.8,-.1,.9,-1.8,.1,.9,-1.8,-.1,.9,-1.8],walk:1.1,turn:3,near:.12,again:2.2,slope:1.8,mass:12.7,top:"trunk",rest:-.5,obs:s=>[...s.linvel,...s.gyro,...s.gravity,...s.q,...s.qd,...s.last,...s.cmd]},g1:{dt:.002,sub:10,z:.76,home:[-.312,0,0,.669,-.363,0,-.312,0,0,.669,-.363,0,0,0,.073,.2,.2,0,.6,0,0,0,.2,-.2,0,.6,0,0,0],walk:.85,turn:1,near:.3,again:2.4,slope:1.1,mass:33,top:"pelvis",rest:-eo/2,gait:1.5,obs:s=>[...s.linvel,...s.gyro,...s.gravity,...s.cmd,...s.q,...s.qd,...s.last,Dl(s.phase),Dl(s.phase+eo),Nl(s.phase),Nl(s.phase+eo)]}};function O3(s,e){let t=e[0],n=new Float32Array(s,0,2*t),i=new Uint16Array(s,8*t),r=u=>{let d=u&32768?-1:1,f=u>>10&31,m=u&1023;return d*(f?2**(f-15)*(1+m/1024):2**-24*m)},a=0,l=u=>{let d=new Float32Array(u);for(let f=0;f<u;f++)d[f]=r(i[a++]);return d},c=e.slice(1).map((u,d)=>({in:e[d],out:u,w:l(e[d]*u),b:l(u)}));return u=>{let d=Float32Array.from(u,(f,m)=>(f-n[m])*n[t+m]);return c.forEach((f,m)=>{let g=new Float32Array(f.out);for(let _=0,w=0;_<f.out;_++){let v=f.b[_];for(let y=0;y<f.in;y++)v+=f.w[w++]*d[y];g[_]=m<c.length-1?v/(1+D3(-v)):N3(v)}d=g}),d}}var Eh=class{constructor(e,t,n,{span:i=2}={}){Object.assign(this,{mj:e,kind:t,spec:k3[t],span:i}),this.policy=O3(n,xf[t].sizes),this.model=e.MjModel.from_xml_string(xf[t].xml),this.data=new e.MjData(this.model),this.names=Array.from({length:this.model.nbody},(r,a)=>this.model.body(a).name),this.base=this.names.indexOf(t==="go1"?"trunk":"pelvis"),this.ballBody=this.names.indexOf("ball"),this.nu=this.model.nu,this.aim=0,this.reset(0)}reset(e=0,t=this.spec.rest){let{spec:n,nu:i}=this;this.mj.mj_resetData(this.model,this.data);let{qpos:r,ctrl:a}=this.data;r.set([0,0,-5,1,0,0,0],0);let l=t/2;r.set([e,0,n.z,Dl(l),0,0,Nl(l),...n.home],7),a.set(n.home),Object.assign(this,{last:new Float32Array(i),phase:0,hold:e,shadow:null,tick:0,cmd:[0,0,0],ball:!1,drag:null,down:0,up:null,still:null,bal:null,waving:0,wave:0,mode:"idle",idle:0}),qr(this,1),this.aim=e,this.mj.mj_forward(this.model,this.data)}get pose(){let e=this.data.qpos,[t,n,i,r]=[e[10],e[11],e[12],e[13]];return{x:e[7],y:e[8],z:e[9],yaw:g_(2*(t*r+n*i),1-2*(i*i+r*r)),up:1-2*(n*n+i*i)}}throwBall(e,t=0){this.data.qpos.set([Ri(e,-this.span,this.span),0,.42,1,0,0,0],0),this.data.qvel.fill(0,0,6),this.data.qvel[0]=t,this.data.qvel[2]=.8,this.ball=!0,this.played=0}steer(){let e=this.pose,{spec:t}=this,n=this.data.qpos,i=Ri(this.aim,-this.span,this.span),r=1,a=t.near;this.ball&&(i=Ri(n[0]-Math.sign(n[0]-e.x)*.1,-this.span,this.span),r=1.35,a=.05,this.played+=.02,this.played>14&&(this.ball=null));let l=t.gait?.5*this.data.qvel[6]:0,c=i-e.x-(this.mode==="walk"?l:0),u=Ai(c)>(this.mode==="walk"?a:a*t.again);!u&&this.mode==="walk"&&(this.hold=e.x+l*.7),!u&&t.gait&&(c=(this.hold??=e.x)-e.x),this.mode=u?"walk":"idle",this.idle=u?0:this.idle+.02;let d=u?g_(Ri(-e.y*1.6,-.8,.8),Math.sign(c)):t.rest,f=Af(d-e.yaw),m=u?Mh(.1,Dl(f))**2:1,g=[u?Math.sign(c)*Ri(t.slope*Ai(c),.25,t.walk*r)*m:Ri(1.3*c,-.35,.35),Ri(-1.3*e.y,-.35,.35)];!t.gait&&!u&&(Ai(c)<a*t.again&&(g[0]=0),Ai(e.y)<.07&&(g[1]=0));let _=Dl(e.yaw),w=Nl(e.yaw),v=u||t.gait||Ai(f)>.14?Ri(2.4*f,-t.turn,t.turn):0,y=[Ri(_*g[0]+w*g[1],-.5,t.walk*r),Ri(-w*g[0]+_*g[1],-.4,.4),v],E=.12;this.cmd=this.cmd.map((R,M)=>{let I=R+E*(y[M]-R);return Ai(I)<.02&&y[M]===0?0:I})}act(){let{data:e,spec:t,nu:n}=this,{qpos:i,qvel:r,sensordata:a}=e,[l,c,u,d]=[i[10],i[11],i[12],i[13]];this.steer();let f={linvel:[a[0],a[1],a[2]],gyro:[a[3],a[4],a[5]],gravity:[-2*(c*d-l*u),-2*(u*d+l*c),-(1-2*(c*c+u*u))],q:t.home.map((w,v)=>i[14+v]-w),qd:Array.from({length:n},(w,v)=>r[12+v]),last:this.last,cmd:this.cmd,phase:this.phase},m=22,g=t.gait&&this.wave>.01;if(t.gait&&(this.shadow??=t.home.slice(m)),g)for(let w=m;w<n;w++)f.q[w]=this.shadow[w-m]-t.home[w],f.qd[w]=0;this.last=this.policy(t.obs(f)),t.gait&&(this.shadow=this.shadow.map((w,v)=>w+.3*(t.home[m+v]+.5*this.last[m+v]-w)));let{ctrl:_}=e;for(let w=0;w<n;w++)_[w]=t.home[w]+.5*this.last[w];t.gait&&(this.phase=Af(this.phase+2*eo*t.gait*.02),this.arm(),this.gesture())}arm(){this.waving=Mh(0,this.waving-.02),this.wave+=((this.waving>0?1:0)-this.wave)*.05}gesture(){if(this.wave<.01)return;let{ctrl:e}=this.data,t=this.tick*this.spec.dt;[-.5,-1.45,-1.1,.25+.45*Nl(9*t),0,0,0].forEach((n,i)=>{e[22+i]+=this.wave*(n-e[22+i])})}rest(){let{data:e,spec:t}=this,n=this.pose,i=e.qvel;this.feet??=["left_ankle_roll_link","right_ankle_roll_link"].map(a=>this.names.indexOf(a));let r=this.feet.every(a=>e.xpos[3*a+2]<.052);this.idle>.1&&!this.drag&&Ai(n.y)<.15&&r&&n.up>.98&&Ai(Af(n.yaw-t.rest))<.3&&m_(i[6],i[7])<.45&&(this.still=new Fl(this))}resume(){this.still=null,qr(this,1),this.last.fill(0),this.shadow=null,this.phase=0,this.cmd=[0,0,0],this.idle=0}step(){let{data:e,spec:t}=this,n=e.xfrc_applied;n.fill(0);let i=this.pose,{qpos:r,qvel:a}=e;if(this.up)this.up.step()&&(this.up=null,this.hold=r[7],this.down=0,this.last.fill(0),this.shadow=null,this.phase=0,this.cmd=[0,0,0],t.gait&&(this.still=new Fl(this)));else if(this.still){let c=this.tick%t.sub===0;c&&(this.steer(),this.arm()),this.still.step()>.13||this.drag||c&&(this.mode==="walk"||Ai(i.y)>.3&&this.still.t>1)?this.resume():this.gesture()}else this.tick%t.sub===0&&(this.act(),t.gait&&this.rest());if(this.tick++,this.drag){let{body:c,target:u}=this.drag,d=3*c,f=t.mass*55,m=t.mass*9,g=[a[6],a[7],a[8]],_=[0,1,2].map(y=>f*(u[y]-e.xipos[d+y])-m*g[y]);this.kind==="go1"&&_[2]>0&&(_[2]+=t.mass*9.81);let w=m_(..._),v=__(1,t.mass*(this.kind==="g1"?5:22)/w);_.forEach((y,E)=>{n[6*c+E]=y*v})}if(this.kind==="go1"&&(this.air=this.drag?.7:Mh(0,(this.air??0)-t.dt),this.air>0&&i.z>t.z+.03)){let[c,u,d,f]=[r[10],r[11],r[12],r[13]],m=6*this.base,g=[a[9],a[10],a[11]],_=[[1-2*(d*d+f*f),2*(u*d-c*f),2*(u*f+c*d)],[2*(u*d+c*f),1-2*(u*u+f*f),2*(d*f-c*u)],[2*(u*f-c*d),2*(d*f+c*u),i.up]],w=_.map(v=>v[0]*g[0]+v[1]*g[1]+v[2]*g[2]);n[m+3]+=45*_[1][2]-3.5*w[0],n[m+4]+=-45*_[0][2]-3.5*w[1],n[m+5]+=-3.5*w[2]}if(this.ball!==!1){let c=6*this.ballBody;n[c+1]=.12*(-22*r[1]-5*a[1]),Ai(r[0])>this.span+.2&&(n[c]=-Math.sign(r[0])*.8-.1*a[0])}let l=i.up<.45||i.z<t.z*.5;this.down=l&&!this.drag?this.down+t.dt:0,!this.up&&this.down>.45&&(this.still=null,this.up=new Sh(this)),Ai(i.y)>2.6&&this.reset(Ri(i.x,-this.span,this.span)),this.mj.mj_step(this.model,e)}};var to={xml:`<mujoco model="leap_rh">
<compiler angle="radian" autolimits="true"/>
<option timestep="0.002" integrator="implicitfast" cone="elliptic" impratio="10" iterations="10" ls_iterations="10"/>
<asset><mesh name="tip" vertex="0.00200284 -0.0199396 0.0266029 -0.00655634 -0.0196353 0.026619 -0.00594987 -0.0396312 0.0266643 0.00204074 -0.0397003 0.0265839 0.00553714 -0.0196683 0.02549 0.00958777 -0.0197057 0.0191328 0.0078534 -0.0197882 0.00540241 -0.00858267 -0.0195963 0.00309912 -0.00961735 -0.0195963 0.025147 0.00483515 -0.0399288 0.0259033 0.00840249 -0.0197395 0.0226958 -0.00837368 -0.0448847 0.0253221 -0.00945703 -0.0196143 0.00408046 0.00764774 -0.0400508 0.0237069 -0.00980585 -0.0434169 0.0250231 -0.0112503 -0.0219082 0.0214304 -0.010714 -0.020175 0.0145756 0.00415758 -0.0443167 0.0248677 0.00958521 -0.0197057 0.00979161 -0.00617729 -0.0197117 0.00235717 -0.00973773 -0.04368 0.00397149 -0.0110408 -0.0451613 0.0227919 0.00949864 -0.0397069 0.0197252 0.00343589 -0.0197755 0.00270224 0.00953552 -0.0407669 0.0144241 -0.00621469 -0.0398208 0.002353 -0.0111545 -0.0217225 0.00703861 -0.00825562 -0.044846 0.00378645 0.00086673 -0.0460593 0.024564 0.00347905 -0.0478307 0.0220982 0.0068659 -0.0443889 0.02251 0.0091972 -0.0402747 0.00808053 -0.0109382 -0.0482203 0.0196376 0.00526503 -0.0407761 0.00342663 0.00261135 -0.0398984 0.00243458 -0.0092378 -0.0484128 0.0218931 -0.010966 -0.0462303 0.00656714 0.00860123 -0.0442655 0.0188838 -0.0109843 -0.0485305 0.0107332 0.00828315 -0.0403726 0.00606755 0.00835531 -0.0445047 0.00992262 0.00109416 -0.043856 0.00316522 0.00026027 -0.049348 0.020307 -0.0101487 -0.0496906 0.0159898 -0.00867589 -0.0479687 0.0063242 0.00578903 -0.0477754 0.0145699 0.00594985 -0.0451858 0.00605652 0.00309258 -0.0470511 0.00582675 -0.00934063 -0.049241 0.0087552 0.000381281 -0.0500004 0.0136489 0.00326495 -0.0490167 0.00938014 0.000190605 -0.0498248 0.0103317"/><mesh name="thumb_tip" vertex="0.00200275 -0.0319395 -0.00239675 -0.00625275 -0.0317115 -0.00235875 -0.00238975 -0.05189 -0.00234675 0.00646325 -0.031788 -0.004053 -0.009458 -0.0315304 -0.00403713 0.003139 -0.05148 -0.002514 0.008937 -0.031788 -0.007154 0.009588 -0.0317055 -0.0191325 -0.009449 -0.031623 -0.0249695 -0.00766556 -0.0536662 -0.00271619 -0.0093305 -0.031695 -0.003555 0.00678525 -0.0516315 -0.004345 -0.00858019 -0.0567087 -0.00376859 -0.0099105 -0.0556452 -0.0041885 -0.006177 -0.0317115 -0.026643 0.00159589 -0.0575335 -0.00424127 0.0089485 -0.0519777 -0.0073905 0.009588 -0.0317055 -0.0098675 -0.0112175 -0.0576915 -0.006927 -0.0106395 -0.0336867 -0.0237889 -0.0112391 -0.033747 -0.0213736 -0.011265 -0.033908 -0.007986 0.00677077 -0.0553983 -0.00552957 0.00564875 -0.0317115 -0.0254138 0.00225437 -0.0318397 -0.0265775 -0.00875131 -0.0544327 -0.0257923 0.00948306 -0.0528781 -0.0101047 0.009593 -0.05148 -0.019153 -0.00668425 -0.0533125 -0.026399 0.0018905 -0.0516326 -0.0266191 0.00470694 -0.0592503 -0.00727662 0.008937 -0.031788 -0.021846 -0.0108374 -0.0576804 -0.0229782 -0.008826 -0.060044 -0.006433 0.00026 -0.061348 -0.008693 0.008981 -0.0516315 -0.0217335 0.00735825 -0.051707 -0.0241693 -0.00910804 -0.0577736 -0.0245153 -0.0107232 -0.0611614 -0.0149982 0.008591 -0.05617 -0.009367 0.00842738 -0.056493 -0.018872 0.00134884 -0.0569392 -0.0251976 -0.00919783 -0.0614221 -0.00934658 0.00672456 -0.0588536 -0.0103932 0.00704045 -0.0571366 -0.0215881 0.00265125 -0.061519 -0.0117202 -0.00911828 -0.0606159 -0.0214199 0.00510209 -0.0573767 -0.0236491 -0.008826 -0.0620958 -0.0145755 0.00559988 -0.0599286 -0.0179396 0.00173183 -0.0602385 -0.021844 0.000575562 -0.0618537 -0.0181157"/></asset>
<default>
<geom solref="0.005 1" friction="0.2" condim="3"/>
<position kp="2.6" kv="0.11" forcerange="-0.5 0.5"/>
<joint damping="0" armature="0.001" frictionloss="0.001"/>
<default class="visual">
<geom group="1" type="mesh" contype="0" conaffinity="0" density="0"/>
</default>
<default class="collision">
<geom/>
</default>
<default class="tip">
<geom type="mesh" mesh="tip" friction="0.7 0.003 0.0001" condim="4"/>
</default>
<default class="thumb_tip">
<geom type="mesh" mesh="thumb_tip" friction="0.7 0.003 0.0001" condim="4"/>
</default>
<default class="mcp">
<joint pos="0 0 0" axis="0 0 -1" limited="true" range="-0.314 2.23"/>
<position ctrlrange="-0.314 2.23"/>
</default>
<default class="rot">
<joint pos="0 0 0" axis="0 0 -1" limited="true" range="-1.047 1.047"/>
<position ctrlrange="-1.047 1.047"/>
</default>
<default class="pip">
<joint pos="0 0 0" axis="0 0 -1" limited="true" range="-0.506 1.885"/>
<position ctrlrange="-0.506 1.885"/>
</default>
<default class="dip">
<joint pos="0 0 0" axis="0 0 -1" limited="true" range="-0.366 2.042"/>
<position ctrlrange="-0.366 2.042"/>
</default>
<default class="thumb_cmc">
<joint pos="0 0 0" axis="0 0 -1" limited="true" range="-0.349 2.094"/>
<position ctrlrange="-0.349 2.094"/>
</default>
<default class="thumb_axl">
<joint pos="0 0 0" axis="0 0 -1" limited="true" range="-0.349 2.094"/>
<position ctrlrange="-0.349 2.094"/>
</default>
<default class="thumb_mcp">
<joint pos="0 0 0" axis="0 0 -1" limited="true" range="-0.47 2.443"/>
<position ctrlrange="-0.47 2.443"/>
</default>
<default class="thumb_ipl">
<joint pos="0 0 0" axis="0 0 -1" limited="true" range="-1.34 1.88"/>
<position ctrlrange="-1.34 1.88"/>
</default>
</default>
<contact>
<exclude body1="palm" body2="if_bs"/>
<exclude body1="palm" body2="mf_bs"/>
<exclude body1="palm" body2="rf_bs"/>
<exclude body1="palm" body2="th_mp"/>
<exclude body1="palm" body2="if_px"/>
<exclude body1="palm" body2="mf_px"/>
<exclude body1="palm" body2="rf_px"/>
<exclude body1="palm" body2="th_bs"/>
<exclude body1="palm" body2="if_md"/>
<exclude body1="palm" body2="mf_md"/>
<exclude body1="palm" body2="rf_md"/>
<exclude body1="palm" body2="th_px"/>
<exclude body1="if_bs" body2="mf_bs"/>
<exclude body1="if_bs" body2="rf_bs"/>
<exclude body1="mf_bs" body2="rf_bs"/>
<exclude body1="th_mp" body2="if_bs"/>
<exclude body1="th_mp" body2="mf_bs"/>
<exclude body1="th_mp" body2="rf_bs"/>
</contact>
<actuator>
<position name="if_mcp_act" joint="if_mcp" class="mcp"/>
<position name="if_rot_act" joint="if_rot" class="rot"/>
<position name="if_pip_act" joint="if_pip" class="pip"/>
<position name="if_dip_act" joint="if_dip" class="dip"/>
<position name="mf_mcp_act" joint="mf_mcp" class="mcp"/>
<position name="mf_rot_act" joint="mf_rot" class="rot"/>
<position name="mf_pip_act" joint="mf_pip" class="pip"/>
<position name="mf_dip_act" joint="mf_dip" class="dip"/>
<position name="rf_mcp_act" joint="rf_mcp" class="mcp"/>
<position name="rf_rot_act" joint="rf_rot" class="rot"/>
<position name="rf_pip_act" joint="rf_pip" class="pip"/>
<position name="rf_dip_act" joint="rf_dip" class="dip"/>
<position name="th_cmc_act" joint="th_cmc" class="thumb_cmc"/>
<position name="th_axl_act" joint="th_axl" class="thumb_axl"/>
<position name="th_mcp_act" joint="th_mcp" class="thumb_mcp"/>
<position name="th_ipl_act" joint="th_ipl" class="thumb_ipl"/>
</actuator>
<worldbody><geom name="floor" type="plane" size="0 0 1"/>
<body name="palm" pos="0 0 0.15"><freejoint name="palm"/>
<inertial pos="-0.049542 -0.042914 -0.010227" quat="0.565586 0.427629 -0.574956 0.408254" mass="0.237"
diaginertia="0.000407345 0.000304759 0.000180736"/>
<geom name="palm_collision_1" size="0.011 0.013 0.017" pos="-0.009 0.008 -0.011" type="box" class="collision"/>
<geom name="palm_collision_2" size="0.011 0.013 0.017" pos="-0.009 -0.037 -0.011" type="box" class="collision"/>
<geom name="palm_collision_3" size="0.011 0.013 0.017" pos="-0.009 -0.082 -0.011" type="box" class="collision"/>
<geom name="palm_collision_4" size="0.029 0.01 0.023" pos="-0.066 -0.078 -0.0115" quat="0.989016 0 0 -0.147806"
type="box" class="collision"/>
<geom name="palm_collision_5" size="0.01 0.06 0.015" pos="-0.03 -0.035 -0.003" type="box" class="collision"/>
<geom name="palm_collision_6" size="0.005 0.06 0.01" pos="-0.032 -0.035 -0.024" quat="0.923956 0 0.382499 0"
type="box" class="collision"/>
<geom name="palm_collision_7" size="0.012 0.058 0.023" pos="-0.048 -0.033 -0.0115" type="box" class="collision"/>
<geom name="palm_collision_8" size="0.022 0.026 0.023" pos="-0.078 -0.053 -0.0115" type="box" class="collision"/>
<geom name="palm_collision_9" size="0.002 0.018 0.017" pos="-0.098 -0.009 -0.006" type="box" class="collision"/>
<geom name="palm_collision_10" size="0.022 0.028 0.002" pos="-0.078 -0.003 0.01" type="box" class="collision"/>
<body name="if_bs" pos="-0.007 0.023 -0.0187" quat="0.500003 0.5 0.5 -0.499997">
<inertial pos="-0.022516 0.033882 0.016359" quat="0.388092 0.677951 -0.247713 0.573067" mass="0.044"
diaginertia="1.74972e-05 1.61504e-05 7.21342e-06"/>
<joint name="if_mcp" class="mcp"/>
<geom name="if_bs_collision_1" size="0.01 0.003 0.017" pos="0 0.018 0.0147" type="box" class="collision"/>
<geom name="if_bs_collision_2" size="0.014 0.02 0.01" pos="-0.027 0.042 0.015" type="box" class="collision"/>
<geom name="if_bs_collision_3" size="0.017 0.003 0.01" pos="-0.0262 0.02 0.0146" type="box" class="collision"/>
<geom name="if_bs_collision_4" size="0.01 0.012 0.004" pos="-0.0295 0.035 0.029" type="box" class="collision"/>
<geom name="if_bs_collision_5" size="0.007 0.01 0.002" pos="0 0.005 0.03" type="box" class="collision"/>
<geom name="if_bs_collision_6" size="0.007 0.01 0.002" pos="0 0.005 -0.001" type="box" class="collision"/>
<body name="if_px" pos="-0.0122 0.0381 0.0145" quat="0.500003 -0.5 -0.499997 0.5">
<inertial pos="0.0075 -0.0002 -0.011" quat="0 0.707107 0 0.707107" mass="0.032"
diaginertia="4.8853e-06 4.3733e-06 3.0933e-06"/>
<joint name="if_rot" class="rot"/>
<geom name="if_px_collision" size="0.017 0.013 0.011" pos="0.0075 -0.0002 -0.011" type="box"
class="collision"/>
<body name="if_md" pos="0.015 0.0143 -0.013" quat="0.500003 0.5 -0.5 0.499997">
<inertial pos="0.0054215 -0.029148 0.015" quat="0.687228 0.687228 0.166487 0.166487" mass="0.037"
diaginertia="8.28004e-06 8.1598e-06 5.39516e-06"/>
<joint name="if_pip" class="pip"/>
<geom name="if_md_collision_1" size="0.008 0.003 0.013" pos="0 -0.02 0.015" type="box" class="collision"/>
<geom name="if_md_collision_2" size="0.01 0.002 0.017" pos="0 -0.016 0.015" type="box" class="collision"/>
<geom name="if_md_collision_3" size="0.007 0.01 0.002" pos="0 -0.0045 0.03" type="box" class="collision"/>
<geom name="if_md_collision_4" size="0.007 0.01 0.002" pos="0 -0.0045 0" type="box" class="collision"/>
<geom name="if_md_collision_5" size="0.017 0.011 0.013" pos="0.0075 -0.035 0.015" type="box"
class="collision"/>
<body name="if_ds" pos="0 -0.0361 0.0002">
<inertial pos="-0.0008794 -0.027019 0.014594" quat="0.702905 0.710643 -0.0212937 -0.0214203" mass="0.016"
diaginertia="3.71863e-06 3.02396e-06 1.6518e-06"/>
<joint name="if_dip" class="dip"/>
<geom name="if_ds_collision_1" size="0.01 0.003 0.015" pos="0 -0.017 0.015" type="box" class="collision"/>
<geom name="if_ds_collision_2" size="0.007 0.011 0.002" pos="0 -0.006 0.03" type="box" class="collision"/>
<geom name="if_ds_collision_3" size="0.007 0.011 0.002" pos="0 -0.006 -0.001" type="box"
class="collision"/>
<geom name="if_tip" class="tip"/>
</body>
</body>
</body>
</body>
<body name="mf_bs" pos="-0.0071 -0.0224 -0.0187" quat="0.500003 0.5 0.5 -0.499997">
<inertial pos="-0.022516 0.033882 0.016359" quat="0.388092 0.677951 -0.247713 0.573067" mass="0.044"
diaginertia="1.74972e-05 1.61504e-05 7.21342e-06"/>
<joint name="mf_mcp" class="mcp"/>
<geom name="mf_bs_collision_1" size="0.01 0.003 0.017" pos="0 0.018 0.0147" type="box" class="collision"/>
<geom name="mf_bs_collision_2" size="0.014 0.02 0.01" pos="-0.027 0.042 0.015" type="box" class="collision"/>
<geom name="mf_bs_collision_3" size="0.017 0.003 0.01" pos="-0.0262 0.02 0.0146" type="box" class="collision"/>
<geom name="mf_bs_collision_4" size="0.01 0.012 0.004" pos="-0.0295 0.035 0.029" type="box" class="collision"/>
<geom name="mf_bs_collision_5" size="0.007 0.01 0.002" pos="0 0.005 0.03" type="box" class="collision"/>
<geom name="mf_bs_collision_6" size="0.007 0.01 0.002" pos="0 0.005 -0.001" type="box" class="collision"/>
<body name="mf_px" pos="-0.0122 0.0381 0.0145" quat="0.500003 -0.5 -0.499997 0.5">
<inertial pos="0.0075 -0.0002 -0.011" quat="0 0.707107 0 0.707107" mass="0.032"
diaginertia="4.8853e-06 4.3733e-06 3.0933e-06"/>
<joint name="mf_rot" class="rot"/>
<geom name="mf_px_collision" size="0.017 0.013 0.011" pos="0.0075 -0.0002 -0.011" type="box"
class="collision"/>
<body name="mf_md" pos="0.015 0.0143 -0.013" quat="0.500003 0.5 -0.5 0.499997">
<inertial pos="0.0054215 -0.029148 0.015" quat="0.687228 0.687228 0.166487 0.166487" mass="0.037"
diaginertia="8.28004e-06 8.1598e-06 5.39516e-06"/>
<joint name="mf_pip" class="pip"/>
<geom name="mf_md_collision_1" size="0.008 0.003 0.013" pos="0 -0.02 0.015" type="box" class="collision"/>
<geom name="mf_md_collision_2" size="0.01 0.002 0.017" pos="0 -0.016 0.015" type="box" class="collision"/>
<geom name="mf_md_collision_3" size="0.007 0.01 0.002" pos="0 -0.0045 0.03" type="box" class="collision"/>
<geom name="mf_md_collision_4" size="0.007 0.01 0.002" pos="0 -0.0045 0" type="box" class="collision"/>
<geom name="mf_md_collision_5" size="0.017 0.011 0.013" pos="0.0075 -0.035 0.015" type="box"
class="collision"/>
<body name="mf_ds" pos="0 -0.0361 0.0002">
<inertial pos="-0.0008794 -0.027019 0.014594" quat="0.702905 0.710643 -0.0212937 -0.0214203" mass="0.016"
diaginertia="3.71863e-06 3.02396e-06 1.6518e-06"/>
<joint name="mf_dip" class="dip"/>
<geom name="mf_ds_collision_1" size="0.01 0.003 0.015" pos="0 -0.017 0.015" type="box" class="collision"/>
<geom name="mf_ds_collision_2" size="0.007 0.011 0.002" pos="0 -0.006 0.03" type="box" class="collision"/>
<geom name="mf_ds_collision_3" size="0.007 0.011 0.002" pos="0 -0.006 -0.001" type="box"
class="collision"/>
<geom name="mf_tip" class="tip"/>
</body>
</body>
</body>
</body>
<body name="rf_bs" pos="-0.00709 -0.0678 -0.0187" quat="0.500003 0.5 0.5 -0.499997">
<inertial pos="-0.022516 0.033882 0.016359" quat="0.388092 0.677951 -0.247713 0.573067" mass="0.044"
diaginertia="1.74972e-05 1.61504e-05 7.21342e-06"/>
<joint name="rf_mcp" class="mcp"/>
<geom name="rf_bs_collision_1" size="0.01 0.003 0.017" pos="0 0.018 0.0147" type="box" class="collision"/>
<geom name="rf_bs_collision_2" size="0.014 0.02 0.01" pos="-0.027 0.042 0.015" type="box" class="collision"/>
<geom name="rf_bs_collision_3" size="0.017 0.003 0.01" pos="-0.0262 0.02 0.0146" type="box" class="collision"/>
<geom name="rf_bs_collision_4" size="0.01 0.012 0.004" pos="-0.0295 0.035 0.029" type="box" class="collision"/>
<geom name="rf_bs_collision_5" size="0.007 0.01 0.002" pos="0 0.005 0.03" type="box" class="collision"/>
<geom name="rf_bs_collision_6" size="0.007 0.01 0.002" pos="0 0.005 -0.001" type="box" class="collision"/>
<body name="rf_px" pos="-0.0122 0.0381 0.0145" quat="0.500003 -0.5 -0.499997 0.5">
<inertial pos="0.0075 -0.0002 -0.011" quat="0 0.707107 0 0.707107" mass="0.032"
diaginertia="4.8853e-06 4.3733e-06 3.0933e-06"/>
<joint name="rf_rot" class="rot"/>
<geom name="rf_px_collision" size="0.017 0.013 0.011" pos="0.0075 -0.0002 -0.011" type="box"
class="collision"/>
<body name="rf_md" pos="0.015 0.0143 -0.013" quat="0.500003 0.5 -0.5 0.499997">
<inertial pos="0.0054215 -0.029148 0.015" quat="0.687228 0.687228 0.166487 0.166487" mass="0.037"
diaginertia="8.28004e-06 8.1598e-06 5.39516e-06"/>
<joint name="rf_pip" class="pip"/>
<geom name="rf_md_collision_1" size="0.008 0.003 0.013" pos="0 -0.02 0.015" type="box" class="collision"/>
<geom name="rf_md_collision_2" size="0.01 0.002 0.017" pos="0 -0.016 0.015" type="box" class="collision"/>
<geom name="rf_md_collision_3" size="0.007 0.01 0.002" pos="0 -0.0045 0.03" type="box" class="collision"/>
<geom name="rf_md_collision_4" size="0.007 0.01 0.002" pos="0 -0.0045 0" type="box" class="collision"/>
<geom name="rf_md_collision_5" size="0.017 0.011 0.013" pos="0.0075 -0.035 0.015" type="box"
class="collision"/>
<body name="rf_ds" pos="0 -0.03609 0.0002">
<inertial pos="-0.0008794 -0.027019 0.014594" quat="0.702905 0.710643 -0.0212937 -0.0214203" mass="0.016"
diaginertia="3.71863e-06 3.02396e-06 1.6518e-06"/>
<joint name="rf_dip" class="dip"/>
<geom name="rf_ds_collision_1" size="0.01 0.003 0.015" pos="0 -0.017 0.015" type="box" class="collision"/>
<geom name="rf_ds_collision_2" size="0.007 0.011 0.002" pos="0 -0.006 0.03" type="box" class="collision"/>
<geom name="rf_ds_collision_3" size="0.007 0.011 0.002" pos="0 -0.006 -0.001" type="box"
class="collision"/>
<geom name="rf_tip" class="tip"/>
</body>
</body>
</body>
</body>
<body name="th_mp" pos="-0.0693 -0.0012 -0.0216" quat="0.707109 0 0.707105 0">
<inertial pos="0.0075 -0.0002 -0.011" quat="0 0.707107 0 0.707107" mass="0.032"
diaginertia="4.8853e-06 4.3733e-06 3.0933e-06"/>
<joint name="th_cmc" class="thumb_cmc"/>
<geom name="th_mp_collision" size="0.017 0.013 0.011" pos="-0.0075 -0.0002 -0.011" type="box"
class="collision"/>
<body name="th_bs" pos="0 0.0143 -0.013" quat="0.500003 0.5 -0.5 0.499997">
<inertial pos="0 0 -0.0070806" quat="0.707107 0.707107 0 0" mass="0.003"
diaginertia="6.1932e-07 5.351e-07 2.1516e-07"/>
<joint name="th_axl" class="thumb_axl"/>
<geom name="th_bs_collision_1" size="0.009 0.0165 0.002" pos="0 0 -0.0015" type="box" class="collision"/>
<geom name="th_bs_collision_2" size="0.007 0.002 0.01" pos="0 -0.015 -0.013" type="box" class="collision"/>
<geom name="th_bs_collision_3" size="0.007 0.002 0.01" pos="0 0.015 -0.013" type="box" class="collision"/>
<body name="th_px" pos="0 0.0145 -0.017" quat="0.707109 -0.707105 0 0">
<inertial pos="-0.0020593 0.015912 -0.013733" quat="0.698518 0.697382 -0.104933 0.121324" mass="0.038"
diaginertia="9.87104e-06 9.32653e-06 4.36203e-06"/>
<joint name="th_mcp" class="thumb_mcp"/>
<geom name="th_px_collision_1" size="0.01 0.02 0.012" pos="0 0.0105 -0.014" type="box" class="collision"/>
<geom name="th_px_collision_2" size="0.01 0.002 0.016" pos="0 0.031 -0.015" type="box" class="collision"/>
<geom name="th_px_collision_3" size="0.007 0.01 0.002" pos="0 0.042 0.001" type="box" class="collision"/>
<geom name="th_px_collision_4" size="0.007 0.01 0.002" pos="0 0.042 -0.029" type="box" class="collision"/>
<geom name="th_px_collision_5" size="0.005 0.012 0.009" pos="-0.0135 0.0175 -0.011656" type="box"
class="collision"/>
<body name="th_ds" pos="0 0.0466 0.0002" quat="1.32679e-06 0 0 1">
<inertial pos="0.00096191 -0.024203 -0.014419" quat="0.35287 0.311272 -0.632839 0.614904" mass="0.049"
diaginertia="2.08591e-05 2.0402e-05 4.71335e-06"/>
<joint name="th_ipl" class="thumb_ipl"/>
<geom name="th_ds_collision_1" size="0.01 0.018 0.012" pos="0 -0.0085 -0.015" type="box"
class="collision"/>
<geom name="th_ds_collision_2" size="0.01 0.002 0.015" pos="0 -0.029 -0.014" type="box"
class="collision"/>
<geom name="th_ds_collision_3" size="0.004 0.012 0.009" pos="0.015 -0.0175 -0.0115" type="box"
class="collision"/>
<geom name="th_tip" class="thumb_tip"/>
</body>
</body>
</body>
</body>
</body>
</worldbody>
</mujoco>
`,chains:{if:{joints:[{pos:[-.007,.023,-.0187],quat:[.500003,.5,.5,-.499997],axis:[0,0,-1],range:[-.314,2.23]},{pos:[-.0122,.0381,.0145],quat:[.500003,-.5,-.499997,.5],axis:[0,0,-1],range:[-1.047,1.047]},{pos:[.015,.0143,-.013],quat:[.500003,.5,-.5,.499997],axis:[0,0,-1],range:[-.506,1.885]},{pos:[0,-.0361,2e-4],quat:null,axis:[0,0,-1],range:[-.366,2.042]}],tip:[-8e-4,-.039,.0146]},mf:{joints:[{pos:[-.0071,-.0224,-.0187],quat:[.500003,.5,.5,-.499997],axis:[0,0,-1],range:[-.314,2.23]},{pos:[-.0122,.0381,.0145],quat:[.500003,-.5,-.499997,.5],axis:[0,0,-1],range:[-1.047,1.047]},{pos:[.015,.0143,-.013],quat:[.500003,.5,-.5,.499997],axis:[0,0,-1],range:[-.506,1.885]},{pos:[0,-.0361,2e-4],quat:null,axis:[0,0,-1],range:[-.366,2.042]}],tip:[-8e-4,-.039,.0146]},rf:{joints:[{pos:[-.00709,-.0678,-.0187],quat:[.500003,.5,.5,-.499997],axis:[0,0,-1],range:[-.314,2.23]},{pos:[-.0122,.0381,.0145],quat:[.500003,-.5,-.499997,.5],axis:[0,0,-1],range:[-1.047,1.047]},{pos:[.015,.0143,-.013],quat:[.500003,.5,-.5,.499997],axis:[0,0,-1],range:[-.506,1.885]},{pos:[0,-.03609,2e-4],quat:null,axis:[0,0,-1],range:[-.366,2.042]}],tip:[-8e-4,-.039,.0146]},th:{joints:[{pos:[-.0693,-.0012,-.0216],quat:[.707109,0,.707105,0],axis:[0,0,-1],range:[-.349,2.094]},{pos:[0,.0143,-.013],quat:[.500003,.5,-.5,.499997],axis:[0,0,-1],range:[-.349,2.094]},{pos:[0,.0145,-.017],quat:[.707109,-.707105,0,0],axis:[0,0,-1],range:[-.47,2.443]},{pos:[0,.0466,2e-4],quat:[132679e-11,0,0,1],axis:[0,0,-1],range:[-1.34,1.88]}],tip:[-8e-4,-.0511,-.0145]}},parts:[{body:"palm",mesh:"palm",pos:[-.02,.02575,-.0347],quat:[1,0,0,0]},{body:"if_bs",mesh:"base",pos:[.0084,.0077,.01465],quat:[1,0,0,0]},{body:"if_px",mesh:"proximal",pos:[.0096,2e-4,7e-4],quat:[.500003,-.5,-.5,-.499997]},{body:"if_md",mesh:"medial",pos:[.0211,-.0084,.0097],quat:[267949e-13,-1,0,0]},{body:"if_ds",mesh:"distal",pos:[.0132,-.0061,.0144],quat:[267949e-13,1,0,0]},{body:"if_ds",mesh:"tip",pos:[0,0,0],quat:[1,0,0,0]},{body:"mf_bs",mesh:"base",pos:[.0084,.0077,.01465],quat:[1,0,0,0]},{body:"mf_px",mesh:"proximal",pos:[.0096,3e-4,7e-4],quat:[.500003,-.5,-.5,-.499997]},{body:"mf_md",mesh:"medial",pos:[.0211,-.0084,.0097],quat:[132679e-11,-1,0,0]},{body:"mf_ds",mesh:"distal",pos:[.0132,-.0061,.0145],quat:[132679e-11,1,0,0]},{body:"mf_ds",mesh:"tip",pos:[0,0,0],quat:[1,0,0,0]},{body:"rf_bs",mesh:"base",pos:[.0084,.0077,.01465],quat:[1,0,0,0]},{body:"rf_px",mesh:"proximal",pos:[.0096,3e-4,7e-4],quat:[.500003,-.5,-.5,-.499997]},{body:"rf_md",mesh:"medial",pos:[.0211,-.0084,.0097],quat:[132679e-11,-1,0,0]},{body:"rf_ds",mesh:"distal",pos:[.0132,-.0061,.0145],quat:[132679e-11,1,0,0]},{body:"rf_ds",mesh:"tip",pos:[0,0,0],quat:[1,0,0,0]},{body:"th_mp",mesh:"proximal",pos:[-.0053,3e-4,78e-5],quat:[.500003,-.5,-.5,-.499997]},{body:"th_bs",mesh:"thumb_base",pos:[.01196,0,-.0158],quat:[.707109,.707105,0,0]},{body:"th_px",mesh:"thumb_proximal",pos:[.0439,.0579,-.0086],quat:[1,0,0,0]},{body:"th_ds",mesh:"thumb_distal",pos:[.0625,.0784,.0489],quat:[1,0,0,0]},{body:"th_ds",mesh:"thumb_tip",pos:[0,0,0],quat:[1,0,0,0]}],tipRadius:.011};var{PI:Ul,hypot:I4,atan2:b_,abs:kl,min:x_,max:Ol,cos:Zs,sin:ns,sign:Th,exp:L4}=Math,Qn=(s,e,t)=>x_(t,Ol(e,s)),U3=s=>s-2*Ul*Math.round(s/(2*Ul)),v_=s=>s*s*(3-2*s),B3=["if","mf","rf","th"],Is=[-.03,-.036],y_={f:[.9,0,.6,.3],th:[1.75,0,-.15,-.7]},z3=6,G3={feet:[[-.0072,.0392],[.0292,-.0406],[-.0155,-.111],[-.1131,-.0307]],phase:[0,.4629,.972,.426],rate:1.666,duty:.633,lift:.016,height:.1365,level:.589,press:0,lean:.0054,sway:[0,0,0,0]},Rf=(s,e)=>[s[0]*e[0]-s[1]*e[1]-s[2]*e[2]-s[3]*e[3],s[0]*e[1]+s[1]*e[0]+s[2]*e[3]-s[3]*e[2],s[0]*e[2]-s[1]*e[3]+s[2]*e[0]+s[3]*e[1],s[0]*e[3]+s[1]*e[2]-s[2]*e[1]+s[3]*e[0]],Qs=(s,e)=>{let[t,n,i,r]=s,a=2*(i*e[2]-r*e[1]),l=2*(r*e[0]-n*e[2]),c=2*(n*e[1]-i*e[0]);return[e[0]+t*a+i*c-r*l,e[1]+t*l+r*a-n*c,e[2]+t*c+n*l-i*a]},H3=(s,e)=>[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],Cf=class{constructor(e){let t=to.chains[e];this.joints=t.joints,this.tip=t.tip,this.rest=y_[e]??y_.f,this.q=[...this.rest]}tipAt(e=this.q){let t=[0,0,0],n=[1,0,0,0],i=[],r=[];this.joints.forEach((l,c)=>{let u=Qs(n,l.pos);t=[t[0]+u[0],t[1]+u[1],t[2]+u[2]],l.quat&&(n=Rf(n,l.quat)),i.push(t),r.push(Qs(n,l.axis));let d=e[c]/2,f=ns(d);n=Rf(n,[Zs(d),l.axis[0]*f,l.axis[1]*f,l.axis[2]*f])});let a=Qs(n,this.tip);return{p:[t[0]+a[0],t[1]+a[1],t[2]+a[2]],at:i,ax:r}}solve(e,t=3){let{q:n,rest:i,joints:r}=this;for(let a=0;a<t;a++){let{p:l,at:c,ax:u}=this.tipAt(),d=c.map((M,I)=>H3(u[I],[l[0]-M[0],l[1]-M[1],l[2]-M[2]])),f=n.map((M,I)=>.05*(i[I]-M)),m=[0,1,2].map(M=>e[M]-l[M]-d.reduce((I,C,S)=>I+C[M]*f[S],0)),g=[0,1,2].map(M=>[0,1,2].map(I=>d.reduce((C,S)=>C+S[M]*S[I],0)+(M===I?3e-5:0))),[_,w,v]=g,y=_[0]*(w[1]*v[2]-w[2]*v[1])-_[1]*(w[0]*v[2]-w[2]*v[0])+_[2]*(w[0]*v[1]-w[1]*v[0]),E=M=>{let I=g.map((C,S)=>C.map((T,z)=>z===M?m[S]:T));return(I[0][0]*(I[1][1]*I[2][2]-I[1][2]*I[2][1])-I[0][1]*(I[1][0]*I[2][2]-I[1][2]*I[2][0])+I[0][2]*(I[1][0]*I[2][1]-I[1][1]*I[2][0]))/y},R=[E(0),E(1),E(2)];for(let M=0;M<4;M++)n[M]=Qn(n[M]+Qn(d[M][0]*R[0]+d[M][1]*R[1]+d[M][2]*R[2]+f[M],-.4,.4),...r[M].range)}return n}},Ah=class{constructor(e,{span:t=.6,gait:n=G3}={}){Object.assign(this,{mj:e,span:t,gait:n,spec:{dt:.002,top:"palm",z:n.height}}),this.model=e.MjModel.from_xml_string(to.xml),this.data=new e.MjData(this.model),this.names=Array.from({length:this.model.nbody},(i,r)=>this.model.body(r).name),this.palm=this.names.indexOf("palm"),this.digits=B3.map(i=>new Cf(i)),this.reset(0)}reset(e=0,t=0){let{data:n,gait:i}=this;this.mj.mj_resetData(this.model,n),this.digits.forEach(l=>{l.q=[...l.rest]}),Object.assign(this,{tick:0,phase:0,cmd:[0,0,0],aim:e,go:0,idle:0,drag:null,down:0,mode:"idle",act:null,off:[0,0,0],raise:[0,0,0,0],fell:0});let r=Zs(t),a=ns(t);n.qpos.set([e-r*Is[0]+a*Is[1],-a*Is[0]-r*Is[1],i.height+.002,Zs(t/2),0,0,ns(t/2)],0),this.plant(30,!0),this.digits.forEach((l,c)=>n.qpos.set(l.q,7+4*c)),this.mj.mj_forward(this.model,n)}get pose(){let e=this.data.qpos,t=[e[3],e[4],e[5],e[6]],n=Qs(t,[1,0,0]),i=Qs(t,[0,0,1]),r=Qs(t,[0,1,0]),a=Qs(t,[...Is,0]);return{x:e[0]+a[0],y:e[1]+a[1],z:e[2],yaw:b_(n[1],n[0]),up:i[2],pitch:n[2],roll:r[2],r:t}}plant(e=3,t=!1){let{gait:n,cmd:i,go:r}=this,a=this.pose,l=n.duty/n.rate,{ctrl:c}=this.data,u=z3*.008,d=2*Ul*this.phase,f=this.off[0]+r*n.sway[0]*ns(d+n.sway[1]),m=this.off[1]+r*n.sway[2]*ns(d+n.sway[3]);this.digits.forEach((g,_)=>{let[w,v]=n.feet[_],y=(this.phase+n.phase[_])%1,E=i[0]-i[2]*(v-Is[1]),R=i[1]+i[2]*(w-Is[0]),M,I=0;if(y<n.duty)M=.5-y/n.duty;else{let O=(y-n.duty)/(1-n.duty);M=-.5+v_(O),I=ns(Ul*O)**1.2*n.lift*r}let C=w+M*E*l-f,S=v+M*R*l-m,T=I+Ol(0,this.raise[_]),z=Qn(n.level*((C-Is[0])*(a.pitch-n.lean)+(S-Is[1])*a.roll),-.02,.02),k=[C,S,-(n.height+this.off[2]-to.tipRadius)+T-(T?0:n.press)+z],G=this.act?.free?.[_]??g.solve(k,e);for(let O=0;O<4;O++){let W=4*_+O;c[W]=t?G[O]:c[W]+Qn(G[O]-c[W],-u,u)}})}steer(e){let t=this.pose,n=Qn(this.aim,-this.span,this.span)-t.x,i=this.mode==="walk",r=kl(n)>(i?.025:.09);this.mode=r?"walk":"idle",this.idle=r||this.act?0:this.idle+e;let a=Zs(t.yaw)>=0?1:-1,l=r&&Th(n)!==a&&kl(n)<.16,c=r?l?-Th(n):Th(n):a,u=U3(b_(Qn((l?4:-4)*t.y,-.6,.6)*(r?1:0),c)-(r?0:.35*c)-t.yaw),d=Zs(t.yaw),f=ns(t.yaw),m=this.speed,g=r?Th(n)*Qn(3*kl(n),.03,l?m.back:m.ahead)*Ol(0,Zs(u))**3:0,_=kl(u)>(this.go>.5?.06:.3)?Qn(2.5*u,-m.turn,m.turn):0,w=[d*g,-f*g*.3,_],v=r||_;this.cmd=this.cmd.map((y,E)=>y+x_(1,5*e)*(w[E]-y)),this.go=Qn(this.go+(v?4:-2.5)*e,0,1)}speed={ahead:.12,back:.05,turn:.9};wave(){!this.act&&!this.drag&&!this.down&&(this.act={t:0})}perform(e){let t=this.act,n=(l,c)=>v_(Qn((t.t-l)/(c-l),0,1));if(t.t+=e,this.go>.02){t.t=0;return}let i=n(0,.35)-n(2.7,3.1),r=n(.35,.65)-n(2.35,2.7);this.off=[-.006*i,-.022*i,0],this.raise[0]=r>0?1e-6:0;let a=this.digits[0];if(r>0){t.from??=[...a.q];let l=[-.18-.12*ns(9*t.t+.8),.4*ns(9*t.t),-.3,-.2];t.free={0:t.from.map((c,u)=>c+r*(l[u]-c))}}else t.free=null;t.t>3.15&&(this.act=null,this.off=[0,0,0],this.raise[0]=0)}step(){let{gait:e,data:t,spec:{dt:n}}=this;if(this.tick%4===0){let a=4*n,l=this.pose;if(this.raw||(this.drag?(this.act=null,this.off=[0,0,0],this.raise.fill(0),this.go=Ol(0,this.go-4*a),this.idle=0):this.act?(this.go=Ol(0,this.go-3*a),this.perform(a)):this.steer(a)),this.phase=(this.phase+e.rate*a*(this.go>.02?1:0))%1,this.plant(),this.down=l.up<.6&&!this.drag?this.down+a:0,this.down>1.2||kl(l.y)>.3){let c=this.fell+1;this.reset(Qn(l.x,-this.span,this.span),Zs(l.yaw)>=0?0:Ul),this.fell=c}}let i=t.xfrc_applied,r=6*this.palm;for(let a=0;a<6;a++)i[r+a]=0;if(this.drag?.target){let{target:a}=this.drag,{qvel:l}=t,c=this.pose.r,u=this.pose,d=[u.x,u.y,u.z],f=u.yaw/2,m=Rf([Zs(f),0,0,ns(f)],[c[0],-c[1],-c[2],-c[3]]),g=m[0]<0?-2:2,_=Qs(c,[l[3],l[4],l[5]]);for(let w=0;w<3;w++)i[r+w]=Qn(150*(a[w]-d[w])-14*l[w]+(w===2?7.3:0),-16,16),i[r+3+w]=Qn(1.6*g*m[w+1]-.09*_[w],-.8,.8)}this.tick++,this.mj.mj_step(this.model,t)}};var w_={go1:[{body:"trunk",mesh:"trunk",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"FR_hip",mesh:"hip",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"FR_thigh",mesh:"thigh_mirror",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"FR_calf",mesh:"calf",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"FL_hip",mesh:"hip",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"FL_thigh",mesh:"thigh",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"FL_calf",mesh:"calf",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"RR_hip",mesh:"hip",pos:[0,0,0],quat:[0,0,0,-1],dark:!1},{body:"RR_thigh",mesh:"thigh_mirror",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"RR_calf",mesh:"calf",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"RL_hip",mesh:"hip",pos:[0,0,0],quat:[0,0,1,0],dark:!1},{body:"RL_thigh",mesh:"thigh",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"RL_calf",mesh:"calf",pos:[0,0,0],quat:[1,0,0,0],dark:!0}],g1:[{body:"pelvis",mesh:"pelvis",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"pelvis",mesh:"pelvis_contour_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_hip_pitch_link",mesh:"left_hip_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"left_hip_roll_link",mesh:"left_hip_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_hip_yaw_link",mesh:"left_hip_yaw_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_knee_link",mesh:"left_knee_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_ankle_pitch_link",mesh:"left_ankle_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_ankle_roll_link",mesh:"left_ankle_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"right_hip_pitch_link",mesh:"right_hip_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"right_hip_roll_link",mesh:"right_hip_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_hip_yaw_link",mesh:"right_hip_yaw_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_knee_link",mesh:"right_knee_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_ankle_pitch_link",mesh:"right_ankle_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_ankle_roll_link",mesh:"right_ankle_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"waist_yaw_link",mesh:"waist_yaw_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"waist_roll_link",mesh:"waist_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"torso_link",mesh:"torso_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"torso_link",mesh:"logo_link",pos:[.0039635,0,-.044],quat:[1,0,0,0],dark:!0},{body:"torso_link",mesh:"head_link",pos:[.0039635,0,-.044],quat:[1,0,0,0],dark:!0},{body:"left_shoulder_pitch_link",mesh:"left_shoulder_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_shoulder_roll_link",mesh:"left_shoulder_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_shoulder_yaw_link",mesh:"left_shoulder_yaw_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_elbow_link",mesh:"left_elbow_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_wrist_roll_link",mesh:"left_wrist_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_wrist_pitch_link",mesh:"left_wrist_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_wrist_yaw_link",mesh:"left_wrist_yaw_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_wrist_yaw_link",mesh:"left_rubber_hand",pos:[.0415,.003,0],quat:[1,0,0,0],dark:!1},{body:"right_shoulder_pitch_link",mesh:"right_shoulder_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_shoulder_roll_link",mesh:"right_shoulder_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_shoulder_yaw_link",mesh:"right_shoulder_yaw_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_elbow_link",mesh:"right_elbow_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_wrist_roll_link",mesh:"right_wrist_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_wrist_pitch_link",mesh:"right_wrist_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_wrist_yaw_link",mesh:"right_wrist_yaw_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_wrist_yaw_link",mesh:"right_rubber_hand",pos:[.0415,-.003,0],quat:[1,0,0,0],dark:!1}]};var V3={...w_,hand:to.parts.map(s=>({...s,dark:/base|medial|thumb_proximal/.test(s.mesh),tip:/tip/.test(s.mesh)}))},W3={go1:{ppm:122,light:"#cbd6e6",dark:"#1b2a45"},g1:{ppm:72,light:"#d5deeb",dark:"#18243c"},hand:{ppm:100,light:"#d5deeb",dark:"#18243c",scale:3}},q3=14;async function S_(s,e,t,n){let i=W3[e],r=i.scale??1,a=s.querySelector("canvas"),l=s.querySelector("[data-hint]"),[c,u,d]=await Promise.all([t,e==="hand"?null:fetch(`${n}${e}.policy.bin`).then(ne=>ne.arrayBuffer()),new Ja().setMeshoptDecoder(xh).loadAsync(`${n}${e}.glb`)]),f=e==="hand"?new Ah(c):new Eh(c,e,u),m=new $s({canvas:a,antialias:!0,alpha:!0});m.toneMapping=Ts,m.shadowMap.enabled=!0,m.shadowMap.type=Es;let g=new Gi;g.environment=Pl(m),g.environmentIntensity=.75;let _=new rn(10,1,1,60);_.up.set(0,0,1);let w=new xi("#fff8f0",1.9);w.castShadow=!0,w.shadow.mapSize.setScalar(1024),w.shadow.radius=4,w.shadow.normalBias=.01,Object.assign(w.shadow.camera,{left:-1.2,right:1.2,top:1.2,bottom:-1.2,near:.5,far:8}),g.add(w,w.target);let v=new _t(new Bn(30,6),new Ar({color:"#1b2a3a",opacity:.2}));v.receiveShadow=!0,g.add(v);let y={light:new Ht({color:i.light,roughness:.42,metalness:.25,clearcoat:.2}),dark:new Zt({color:i.dark,roughness:.45,metalness:.2}),tip:new Zt({color:"#1267dc",roughness:.6,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-30})},E=Object.fromEntries(d.scene.children.map(ne=>[ne.name,ne])),R=new Map;for(let ne of V3[e]){let ge=f.names.indexOf(ne.body);if(!R.has(ge)){let $e=new kt;$e.scale.setScalar(r),g.add($e),R.set(ge,$e)}let Ae=new kt,Fe=E[ne.mesh].clone(!0);Ae.position.set(...ne.pos),Ae.quaternion.set(ne.quat[1],ne.quat[2],ne.quat[3],ne.quat[0]),Fe.traverse($e=>{$e.isMesh&&($e.material=ne.tip?y.tip:ne.dark?y.dark:y.light,$e.castShadow=$e.receiveShadow=!0,$e.userData.body=ge)}),Ae.add(Fe),R.get(ge).add(Ae)}let M=new _t(new Er(.075,5),new Ht({color:"#f0701a",roughness:.45,clearcoat:.3})),I=new _t(new Tr(.0745,.006,8,48),new Zt({color:"#ffffff",roughness:.5}));M.add(I),M.castShadow=!0,f.ballBody&&(g.add(M),R.set(f.ballBody,M));let C=Za({go1:.42,g1:.2,hand:.34}[e],.18,.16,.3);C.position.z=.002,g.add(C);let S=1,T=1,z=+s.dataset.ppm||i.ppm,k=.1,G=()=>{let ne=a.getBoundingClientRect();if(!ne.width)return;S=ne.width,T=ne.height,m.setPixelRatio(Math.min(2,devicePixelRatio)),m.setSize(S,T,!1);let ge=T/z,Ae=(T/2-q3)/z,Fe=ge/2/Math.tan(_.fov*Math.PI/360);_.aspect=S/T,_.position.set(0,-Fe*Math.cos(k),Ae+Fe*Math.sin(k)),_.lookAt(0,0,Ae),_.updateProjectionMatrix(),_.updateMatrixWorld(),_.near=Fe-3,_.far=Fe+4,_.updateProjectionMatrix(),f.span=Math.max(.3,S/2/z-(e==="g1"?.35:.42))/r},O=new Ms,W=new sn(new V(0,1,0),0),Q=ne=>{let ge=a.getBoundingClientRect();return new Ue((ne.clientX-ge.left)/ge.width*2-1,1-(ne.clientY-ge.top)/ge.height*2)},ie=ne=>(O.setFromCamera(Q(ne),_),O.ray.intersectPlane(W,new V)?.divideScalar(r)),X=ne=>{let ge=ie(ne),Ae=f.pose;return ge?e==="hand"?Math.abs(ge.x-Ae.x)<.13&&ge.z<Ae.z+.07&&ge.z>Ae.z-.16:e==="go1"?Math.abs(ge.x-Ae.x)<.4&&Math.abs(ge.z-Ae.z+.08)<.28:Math.abs(ge.x-Ae.x)<.32&&ge.z<1.45:!1},j=()=>{let{xpos:ne,xquat:ge}=f.data;for(let[$e,Qe]of R)Qe.position.set(r*ne[3*$e],r*ne[3*$e+1],r*ne[3*$e+2]),Qe.quaternion.set(ge[4*$e+1],ge[4*$e+2],ge[4*$e+3],ge[4*$e]);let Ae=f.pose,Fe=r*Ae.x;w.position.set(Fe-1.4,-1.9,3.2),w.target.position.set(Fe,0,.35),C.position.x=Fe,C.position.y=r*Ae.y,C.rotation.z=Ae.yaw,C.material.opacity=.3*Math.exp(-Math.max(0,r*(Ae.z-f.spec.z))/.12),M.visible=f.ball!==!1},ce=()=>{j(),m.render(g,_)};new ResizeObserver(()=>{G(),ce()}).observe(a),G();let ae=0,fe=()=>{if(G(),he)return f.reset(f.span*.4);f.reset((S/2/z+.1)/r,Math.PI),f.aim=f.span*(.1+.5*Math.random())},q=ne=>{if(clearTimeout(ae),pe){ae=setTimeout(q,600,ne);return}s.dataset.away="",ae=setTimeout(()=>{ne.append(s),fe(),ce(),delete s.dataset.away},260)},pe=null,Te=-1e9,te=()=>{l&&(l.style.opacity=0)};addEventListener("pointermove",ne=>{if(pe){let Ae=ie(ne);Ae&&e==="hand"&&!f.drag&&Math.hypot(ne.clientX-pe.x,ne.clientY-pe.y)>5&&(f.drag={}),Ae&&f.drag&&(f.drag.target=[Ae.x+(pe.dx??0),0,Math.max(e==="hand"?f.spec.z:.12,Ae.z+pe.dz)],pe.moved=Math.max(pe.moved,Math.hypot(ne.clientX-pe.x,ne.clientY-pe.y)));return}if(ne.pointerType==="touch")return;let ge=a.getBoundingClientRect();ne.clientY>ge.top-420&&ne.clientY<ge.bottom+420&&(f.aim=ie(ne)?.x??f.aim,Te=performance.now())}),a.addEventListener("pointermove",ne=>{pe||(a.style.cursor=X(ne)?"grab":e==="g1"?"":"pointer")}),a.addEventListener("touchstart",ne=>{X(ne.touches[0])&&ne.preventDefault()},{passive:!1}),a.addEventListener("pointerdown",ne=>{if(ne.button)return;de();let ge=X(ne),Ae=ie(ne);if(ge){let Fe=f.names.indexOf(f.spec.top),$e=3*Fe;pe={x:ne.clientX,y:ne.clientY,moved:0,dz:f.data.xipos[$e+2]-Ae.z,t:performance.now()},e==="hand"?Object.assign(pe,{dx:f.pose.x-Ae.x,dz:f.pose.z-Ae.z}):f.drag={body:Fe,target:Array.from(f.data.xipos.slice($e,$e+3))},a.style.cursor="grabbing";try{a.setPointerCapture(ne.pointerId)}catch{}}else e==="go1"&&Ae?(f.throwBall(Ae.x,(Math.random()-.5)*1.6),te()):Ae&&(f.aim=Ae.x)});let xe=()=>{pe&&(e==="hand"&&!f.drag&&f.wave(),pe.moved<6&&e==="g1"&&(f.waving=2.6),te(),pe=null,f.drag=null,a.style.cursor="")};a.addEventListener("pointerup",xe),a.addEventListener("pointercancel",xe);let Re=0,We=0,Ie=0,Le=!1,et=!1,he=matchMedia("(prefers-reduced-motion: reduce)").matches,Pe=ne=>{for(Re=requestAnimationFrame(Pe),Ie+=Math.min(.05,(ne-We)/1e3||.016),We=ne,e!=="g1"&&ne-Te>7e3&&f.idle>2.5&&(f.aim=(Math.random()*2-1)*f.span,Te=ne-4e3+3e3*Math.random());Ie>=f.spec.dt;)f.step(),Ie-=f.spec.dt;ce()},dt=()=>{let ne=Le&&!document.hidden&&!he;ne&&!Re?(We=performance.now(),Re=requestAnimationFrame(Pe)):!ne&&Re&&(cancelAnimationFrame(Re),Re=0)},de=()=>{he=!1,dt()};return new IntersectionObserver(([ne])=>{Le=ne.isIntersecting,Le&&!et&&(et=!0,e==="g1"&&setTimeout(()=>{f.waving=2.6},900),e==="hand"&&setTimeout(()=>f.wave(),2600)),dt()},{threshold:.4}).observe(a),document.addEventListener("visibilitychange",dt),e!=="g1"&&fe(),ce(),s.dataset.ready="",{w:f,draw:ce,perch:q}}var M_="#1267dc",j3=["link0","link1","link2","link3","link4","link5","link6","link7","hand","finger","finger"],tr=[.5,0],Pf=.72,X3=.035,{PI:Ci,sin:zl,cos:jr,hypot:If,min:er,max:Bl,exp:q4,sqrt:K3,atan2:$3}=Math,Lf=Array.from({length:11},(s,e)=>{let t=Ci/2+e*Ci/5,n=e%2?.42:1;return[n*jr(t),n*zl(t)]}),E_=[s=>{let e=2*Ci*s;return[.95*zl(e)**3,(13*jr(e)-5*jr(2*e)-2*jr(3*e)-jr(4*e))/16]},s=>{let e=er(9.999,s*10),t=Math.floor(e),n=e-t;return[0,1].map(i=>Lf[t][i]+n*(Lf[t+1][i]-Lf[t][i]))},s=>{let e=2*Ci*s;return[1.25*zl(e),.62*zl(2*e)]},s=>{let e=2*Ci*s,t=.62+.32*jr(5*e);return[t*zl(e),t*jr(e)]}],Y3=([s,e])=>[tr[0]-.125*e,tr[1]+.15*s];async function T_(s,e){let t=s.querySelector("canvas"),n=new ts(t,{lite:!0}),i=await Gr(`${e}panda.glb`),r=Hr(),{scene:a}=n;n.shot={at:[.27,0,.25],az:.42,el:.64,h:1.1,w:1.05};let l=j3.map(Te=>{let te=i[Te].clone(!0);te.traverse(Re=>{Re.isMesh&&(Re.material=r[Re.material.name]??r.white,Re.castShadow=Re.receiveShadow=!0)});let xe=new kt;return xe.add(te),a.add(xe),xe}),c=new _t(new Hi(.011,.011,.13,16),new Zt({color:M_,roughness:.4}));c.rotation.x=Ci/2,c.position.z=.103,c.castShadow=!0;let u=new _t(new Sr(.011,.026,16),new Zt({color:"#23262a",roughness:.5}));u.rotation.x=Ci/2,u.position.z=.181,l[8].add(c,u);let d=.194-.103,f=document.createElement("canvas");f.width=f.height=512;let m=f.getContext("2d");m.lineCap="round",m.strokeStyle=M_;let g=new vi(f);g.colorSpace=en,g.anisotropy=4;let _=new _t(new Bn(Pf,Pf),new tn({map:g,transparent:!0,depthWrite:!1}));_.position.set(tr[0],tr[1],.0012),_.rotation.z=Ci/2,_.renderOrder=2,a.add(_);let w=[0,-.55,0,-2.45,0,1.9,Ci/4],v=[...tr,.16],y=[0,0,0],E=0,R=-.3,M=0,I=[],C=[...tr,1],S=null,T=0,z=(Te,te)=>{let xe=If(Te,te)||1,Re=er(1,.7/xe)*Bl(1,.38/xe);return[er(.68,Bl(.32,Te*Re)),Bl(-.3,er(.3,te*Re))]},k=Te=>{E+=Te;let te,xe=!1,Re=160;if(S)te=S,xe=!0;else if(T>0)T-=Te,te=[v[0],v[1]];else{let de=R;R+=Te/4.2,R>1.45&&(R=-.25,M=(M+1)%E_.length),te=Y3(E_[M](er(1,Bl(0,R)))),xe=R>=0&&R<=1.02&&de>=0,Re=R<0?40:420,R>1.05&&(te=[.42,.2*(M%2?1:-1)])}let We=d+(xe?5e-4:X3+.05*(S?0:1));for(let de=0;de<4;de++){let ne=Te/4,ge=[te[0],te[1],We];y=y.map(($e,Qe)=>{let yt=Qe===2?260:Re;return $e+ne*(yt*(ge[Qe]-v[Qe])-2*K3(yt)*$e)});let Ae=If(y[0],y[1]),Fe=er(1,1.6/(Ae||1));v=v.map(($e,Qe)=>$e+ne*y[Qe]*(Qe<2?Fe:1))}let Ie=$3(v[1],v[0]);for(let de=0;de<3;de++)w=Qi(w,v,Cs(-Ci/2),[Ie,-.4,0,-2.2,0,1.9,Ie+Ci/4],{bias:.03}).q;mh(w,.011).forEach(({p:de,r:ne},ge)=>{l[ge].position.set(...de),l[ge].quaternion.set(ne[1],ne[2],ne[3],ne[0])});let Le=v[2]<d+.006,et=If(v[0]-C[0],v[1]-C[1]);for(Le&&(et>.003||!C[2])?(I.push([v[0],v[1],E,C[2]?1:0]),C=[v[0],v[1],1]):Le||(C[2]=0);I.length&&E-I[0][2]>6;)I.shift();m.clearRect(0,0,512,512);let he=512/Pf,Pe=de=>256+(de[1]-tr[1])*he,dt=de=>256+(de[0]-tr[0])*he;for(let de=1;de<I.length;de++){let ne=I[de];ne[3]&&(m.lineWidth=15*(1-Bl(0,E-ne[2]-4.6)/1.4),!(m.lineWidth<=.2)&&(m.beginPath(),m.moveTo(Pe(I[de-1]),dt(I[de-1])),m.lineTo(Pe(ne),dt(ne)),m.stroke()))}g.needsUpdate=!0},G=()=>n.renderer.render(a,n.camera),O=()=>{let Te=t.getBoundingClientRect();Te.width&&n.resize(Te.width,Te.height,er(2,devicePixelRatio))};if(matchMedia("(prefers-reduced-motion: reduce)").matches)for(let Te=0;Te<300;Te++)k(.016);else k(.001);O(),new ResizeObserver(()=>{O(),G()}).observe(t);let W=new sn(new V(0,0,1),0),Q=Te=>{let te=t.getBoundingClientRect();n.aim((Te.clientX-te.left)/te.width*2-1,1-(Te.clientY-te.top)/te.height*2);let xe=n.ray.ray.intersectPlane(W,new V);S=xe?z(xe.x,xe.y):null,pe()},ie=()=>{S&&(S=null,T=1.2,R=-.3)};t.addEventListener("pointerdown",Q),t.addEventListener("pointermove",Q);for(let Te of["pointerleave","pointercancel"])t.addEventListener(Te,ie);t.addEventListener("pointerup",Te=>{Te.pointerType==="touch"&&ie()});let X=0,j=0,ce=!1,ae=matchMedia("(prefers-reduced-motion: reduce)").matches,fe=Te=>{X=requestAnimationFrame(fe);let te=er(.05,(Te-j)/1e3||.016);j=Te,k(te),G()},q=()=>{let Te=ce&&!document.hidden&&!ae;Te&&!X?(j=performance.now(),X=requestAnimationFrame(fe)):!Te&&X&&(cancelAnimationFrame(X),X=0)},pe=()=>{ae=!1,q()};return new IntersectionObserver(([Te])=>{ce=Te.isIntersecting,q()},{threshold:.2}).observe(t),document.addEventListener("visibilitychange",q),G(),s.dataset.ready="",{view:n,step:k,draw:G,get state(){return{p:v,ink:I.length,doodle:M,pointer:S}}}}var{PI:Ih,hypot:Xr,min:Ff,max:Ph,cos:Gl,sin:Hl,sqrt:X4,abs:Kr,atan2:A_}=Math,Rh=(s,e,t)=>Ff(t,Ph(e,s)),J3=s=>s-2*Ih*Math.round(s/(2*Ih)),On=.034,io=.034,kn=[.45,0],R_=[[[0,.857*On],[4*On,On]],[[0,-1.143*On],[On,3*On]]],Fh=.009,Z3=[.13,.215],no=[.17,.27],Ch=.018,Q3=R_.map(([s,e],t)=>`<geom name="t${t}" type="box" pos="${s.join(" ")} 0" size="${e[0]/2} ${e[1]/2} ${io/2}" mass="${t?.09:.12}" friction="0.42 0.003 0.0001" condim="4"/>`).join(""),eT=`<mujoco><option timestep="0.002" integrator="implicitfast" cone="elliptic"/><worldbody><geom type="plane" size="0 0 1" friction="0.42 0.003 0.0001" condim="4"/>
<body name="tee" pos="${kn.join(" ")} ${io/2}"><freejoint/>${Q3}</body>
<body name="tip" gravcomp="1"><joint name="x" type="slide" axis="1 0 0"/><joint name="y" type="slide" axis="0 1 0"/><joint name="z" type="slide" axis="0 0 1"/><geom name="tip" type="sphere" size="${Fh}" mass="0.3" friction="0.35 0.003 0.0001" condim="3"/></body></worldbody>
<actuator><position joint="x" kp="500" kv="26" forcerange="-9 9"/><position joint="y" kp="500" kv="26" forcerange="-9 9"/><position joint="z" kp="400" kv="24" forcerange="-9 9"/></actuator></mujoco>`,Lh=class{constructor(e,t=0){this.mj=e,this.model=e.MjModel.from_xml_string(eT),this.data=new e.MjData(this.model),this.rnd=t?()=>(t=t*16807%2147483647)/2147483647:Math.random;let{qpos:n,ctrl:i}=this.data,r=.5;n.set([...kn,io/2,Gl(r/2),0,0,Hl(r/2),kn[0]-.13,.12,.1],0),i.set([kn[0]-.13,.12,.1]),Object.assign(this,{goal:[kn[0]-.13,.12,.1],pointer:null,guess:null,from:null,touch:0,rest:0,off:null,plan:null,t:0,tick:0,pushes:0}),e.mj_forward(this.model,this.data)}get tee(){let e=this.data.qpos;return{x:e[0],y:e[1],a:2*A_(e[6],e[3])}}get tip(){let e=this.data.qpos;return[e[7],e[8],e[9]]}free(e,t,n){let{x:i,y:r,a}=this.tee,l=Gl(a),c=Hl(a),u=l*(e-i)+c*(t-r),d=-c*(e-i)+l*(t-r);return R_.every(([f,m])=>Xr(Ph(0,Kr(u-f[0])-m[0]/2),Ph(0,Kr(d-f[1])-m[1]/2))>n)}auto(e){let t=this.plan,n=this.tip,i=this.tee;if(!t){let l=A_(kn[1]-i.y,kn[0]-i.x),c=Xr(kn[0]-i.x,kn[1]-i.y),u=null;for(let d=0;d<24&&!u;d++){let f=c>.05?l+(this.rnd()-.5)*1.2:2*Ih*this.rnd(),m=(this.pushes%3===2?.004:.048)*(this.rnd()<.5?-1:1),g=[-Hl(f),Gl(f)],_=[i.x-Gl(f)*.125+g[0]*m,i.y-Hl(f)*.125+g[1]*m],w=[_[0]+Gl(f)*.185,_[1]+Hl(f)*.185];[_,w].every(v=>Kr(v[0]-kn[0])<no[0]&&Kr(v[1])<no[1])&&this.free(..._,.02)&&(u={at:_,to:w,step:"over",t:0})}this.plan=u??{at:[kn[0]-.12,.2],to:null,step:"over",t:0};return}t.t+=e;let r=(l,c,u)=>Xr(n[0]-l[0],n[1]-l[1])<u&&Kr(n[2]-c)<u,a=l=>{t.step=l,t.t=0};if(t.step==="over")this.goal=[...n[2]>.07?t.at:n.slice(0,2),.09],r(t.at,.09,.012)?t.to?a("down"):this.plan=null:t.t>4&&(this.plan=null);else if(t.step==="down")this.goal=[...t.at,Ch],r(t.at,Ch,.006)?a("push"):t.t>2&&(this.plan=null);else if(t.step==="push"){let l=Ff(1,t.t/1.15),c=l*l*(3-2*l);this.goal=[t.at[0]+c*(t.to[0]-t.at[0]),t.at[1]+c*(t.to[1]-t.at[1]),Ch],t.t>1.3&&(a("look"),this.pushes++)}else t.t>1.5&&(this.plan=null,this.goal=[...n.slice(0,2),.09])}follow(){let e=this.tip,[t,n]=[Rh(this.pointer[0],kn[0]-no[0],kn[0]+no[0]),Rh(this.pointer[1],-no[1],no[1])];this.low=this.low?e[2]<.06||this.free(e[0],e[1],.012):this.free(e[0],e[1],.012)&&Xr(t-e[0],n-e[1])<.05,this.goal=[t,n,this.low?Ch:.085]}step(){let{data:e,model:t}=this,n=.002;if(this.tick++%5===0){this.pointer?(this.plan=null,this.follow()):(this.low=!1,this.auto(5*n));let{ctrl:c}=e,u=this.goal.map((m,g)=>m-c[g]),d=Xr(u[0],u[1]),f=Ff(1,.62*5*n/(d||1));c[0]+=u[0]*f,c[1]+=u[1]*f,c[2]+=Rh(u[2],-.7*5*n,.7*5*n),this.compare(5*n)}let{qvel:i,xfrc_applied:r}=e;r.fill(0);let a=this.tee,l=[a.x-kn[0],a.y-kn[1]];[0,1].forEach(c=>{let u=Kr(l[c])-Z3[c]-(this.touch>0?.03:0);u>0&&(r[6+c]=-Math.sign(l[c])*(1.1+6*u)-2.5*i[c])}),this.mj.mj_step(t,e)}compare(e){let{data:t}=this,n=!1,i=this.ids??=[this.model.geom("tip").id,this.model.geom("t0").id,this.model.geom("t1").id],r=t.contact;for(let c=0,u=r.size();c<u;c++){let d=r.get(c),f=d.geom1,m=d.geom2;(f===i[0]&&(m===i[1]||m===i[2])||m===i[0]&&(f===i[1]||f===i[2]))&&(n=!0),d.delete()}r.delete();let a=this.tip,l=this.tee;this.touch=n?.35:Ph(0,this.touch-e),n&&(!this.from||this.rest>.45)&&(this.from={tip:a,t:l},this.guess={...l},this.best=0),this.rest=n?0:this.rest+e,n&&(this.guess={x:this.from.t.x+a[0]-this.from.tip[0],y:this.from.t.y+a[1]-this.from.tip[1],a:this.from.t.a}),this.fade=this.guess?Rh(1-(this.rest-(this.pointer?.9:1.7))/.4,0,1):0,this.guess&&!this.fade&&(this.guess=this.from=null),this.off=this.guess&&{mm:1e3*Xr(l.x-this.guess.x,l.y-this.guess.y),deg:Kr(J3(l.a-this.guess.a))*180/Ih,went:1e3*Xr(l.x-this.from.t.x,l.y-this.from.t.y)}}};var tT=["link0","link1","link2","link3","link4","link5","link6","link7","hand","finger","finger"],Df=.125,{PI:Dh,min:C_,atan2:nT}=Math,Nh=[[-2,1.357],[-2,.357],[-.5,.357],[-.5,-2.643],[.5,-2.643],[.5,.357],[2,.357],[2,1.357]];function kh(s=0,e=yi){let t=new e,n=Nh.length;return Nh.forEach(([i,r],a)=>{let l=Nh[(a+n-1)%n],c=Nh[(a+1)%n],u=(g,_)=>{let w=Math.hypot(_[0]-g[0],_[1]-g[1]);return[-(_[1]-g[1])/w,(_[0]-g[0])/w]},[d,f]=[u(l,[i,r]),u([i,r],c)],m=[i*On-s*(d[0]+f[0]),r*On-s*(d[1]+f[1])];t[a?"lineTo":"moveTo"](...m)}),t.closePath(),t}async function P_(s,e,t){let n=s.querySelector("canvas"),i=s.closest("figure")?.querySelector("[data-readout]"),r=new ts(n,{lite:!0,desk:{...Br,color:"#e6efff"}}),{scene:a}=r;r.shot={at:[.43,0,.05],az:.16,el:.86,h:.43,w:.62};let[l,c]=await Promise.all([Gr(`${t}panda.glb`),e]),u=Hr(),d=new Lh(c),f=tT.map(Le=>{let et=l[Le].clone(!0),he=new kt;return et.traverse(Pe=>{Pe.isMesh&&(Pe.material=u[Pe.material.name]??u.white,Pe.castShadow=Pe.receiveShadow=!0)}),he.add(et),a.add(he),he}),m=new _t(new qo(Fh,Df+.02,6,20),new Zt({color:"#23262a",roughness:.45}));m.rotation.x=Dh/2,m.castShadow=!0;let g=new kt;g.add(m),a.add(g);let _=.0035,w=new _t(new bs(kh(-_),{depth:io-2*_,bevelEnabled:!0,bevelThickness:_,bevelSize:_,bevelSegments:4}),new Ht({color:"#1267dc",roughness:.38,clearcoat:.3,clearcoatRoughness:.35}));w.position.z=-io/2+_,w.castShadow=w.receiveShadow=!0;let v=new kt;v.add(w),a.add(v);let y=[[4*On,On,.857*On],[On,3*On,-1.143*On]].map(([Le,et,he])=>{let Pe=Za(Le-.006,et-.006,.018,.4);return Pe.position.y=he,Pe}),E=new kt;E.add(...y),a.add(E);let R=kh(.001);R.holes.push(kh(-.0035,_s));let M=new kt,I=(Le,et)=>{let he=new _t(Le,new tn({color:"#f0701a",transparent:!0,depthWrite:!1}));return he.position.z=et,he.renderOrder=3,M.add(he),he},C=I(new Na(kh()),.0014),S=I(new Na(R),.0016);a.add(M);let T=[0,-.4,0,-2.4,0,2,Dh/4],z="",k=0,G=(Le,et)=>{Le.position.x=et.x,Le.position.y=et.y,Le.rotation.z=et.a},O=(Le=2)=>{let{qpos:et}=d.data,he=d.tip,Pe=nT(he[1],he[0]),dt=[he[0],he[1],he[2]+Df];for(let Ae=0;Ae<Le;Ae++)T=Qi(T,dt,Cs(-Dh/2),[Pe,-.3,0,-2.4,0,2.1,Pe+Dh/4],{bias:.03,maxStep:.2}).q;if(mh(T,Fh).forEach(({p:Ae,r:Fe},$e)=>{f[$e].position.set(...Ae),f[$e].quaternion.set(Fe[1],Fe[2],Fe[3],Fe[0])}),g.position.set(he[0],he[1],he[2]-.005+(Df+.02)/2),v.position.set(et[0],et[1],et[2]),v.quaternion.set(et[4],et[5],et[6],et[3]),G(E,d.tee),M.visible=!!d.guess,d.guess&&(G(M,d.guess),C.material.opacity=.16*d.fade,S.material.opacity=.95*d.fade),!i)return;let{off:de}=d,ne=performance.now(),ge=de&&de.went>6?`Guess off by ${Math.round(de.mm)} mm, ${Math.round(de.deg)}\xB0`:"";ge!==z&&(ne-k>110||!ge)&&(i.textContent=ge,i.parentElement.toggleAttribute("data-live",!!ge),z=ge,k=ne)},W=()=>r.renderer.render(a,r.camera),Q=()=>{let Le=n.getBoundingClientRect();Le.width&&r.resize(Le.width,Le.height,C_(2,devicePixelRatio))},ie=matchMedia("(prefers-reduced-motion: reduce)").matches,X=0,j=0,ce=0,ae=!1,fe=ie,q=0;if(ie)for(;!(d.plan?.step==="look"&&d.plan.t>.5);)d.step();O(80),Q(),new ResizeObserver(()=>{Q(),W()}).observe(n);let pe=new sn(new V(0,0,1),0),Te=new V,te=Le=>{let et=n.getBoundingClientRect();r.aim((Le.clientX-et.left)/et.width*2-1,1-(Le.clientY-et.top)/et.height*2),r.ray.ray.intersectPlane(pe,Te)&&(d.pointer=[Te.x,Te.y],q=0),Ie()},xe=()=>{d.pointer&&(q=1.1)};n.addEventListener("pointerdown",te),n.addEventListener("pointermove",te);for(let Le of["pointerleave","pointercancel"])n.addEventListener(Le,xe);n.addEventListener("pointerup",Le=>{Le.pointerType==="touch"&&xe()});let Re=Le=>{X=requestAnimationFrame(Re);let et=C_(.05,(Le-j)/1e3||.016);for(j=Le,ce+=et,q>0&&(q-=et)<=0&&(d.pointer=null);ce>=.002;)d.step(),ce-=.002;O(),W()},We=()=>{let Le=ae&&!document.hidden&&!fe;Le&&!X?(j=performance.now(),X=requestAnimationFrame(Re)):!Le&&X&&(cancelAnimationFrame(X),X=0)},Ie=()=>{fe=!1,We()};return new IntersectionObserver(([Le])=>{ae=Le.isIntersecting,We()},{threshold:.2}).observe(n),document.addEventListener("visibilitychange",We),W(),s.dataset.ready="",{sim:d,view:r,draw:W,pose:O}}var Yr=.6,jl=.25,Fs=.024,{PI:ql,hypot:Oh,min:Wl,max:D_,cos:Nf,sin:kf,abs:i5}=Math,Ls=(s,e,t)=>Wl(t,D_(e,s)),is=.008,ei=.75,Vl=[-.066,.066],$r=.034,Uh=[0,.45],I_=[.12,.08],iT=14,L_=s=>s*s*s*(s*(6*s-15)+10);function sT(){let s=(r,a)=>Dr.slice(Dr.indexOf(r),Dr.lastIndexOf(a)+a.length),e=s('<body name="link0"',"</body>"),t=(r,a)=>r.replace(/\b(name|joint1?|joint2|tendon)="([^"]+)"/g,(l,c,u)=>`${c}="${a}.${u}"`),n=r=>["a","b"].map(r).join(""),i=r=>Dr.match(new RegExp(`<${r}>([\\s\\S]*?)</${r}>`))[1];return`<mujoco><compiler angle="radian" autolimits="true"/><option timestep="0.002" integrator="implicitfast" cone="elliptic" impratio="10"/>${s("<default>","</default>")}${s("<asset>","</asset>")}
<worldbody><geom name="table" type="box" pos="0 0 -0.02" size="0.85 0.3 0.02" contype="1" conaffinity="3" friction="0.7 0.004 0.0002"/>
<body name="baton" pos="0 0 0.4"><freejoint/><geom name="baton" type="box" size="${Fs/2} ${Fs/2} ${jl/2}" mass="0.12" contype="1" conaffinity="3" condim="4" friction="1.1 0.03 0.0002" solref="0.006 1" solimp="0.95 0.99 0.001"/></body>
${n(r=>t(e,r).replace("<body ",`<body pos="${r==="a"?-Yr:Yr} 0 0" quat="${r==="a"?"1 0 0 0":"0 0 0 1"}" `))}</worldbody>
<tendon>${n(r=>t(i("tendon"),r))}</tendon><equality>${n(r=>t(i("equality"),r))}</equality><actuator>${n(r=>t(i("actuator"),r)).replaceAll('ctrlrange="0 0.04"','ctrlrange="-0.04 0.04"')}</actuator></mujoco>`}var F_=s=>{let[,e,t]=Cs(-ql/2),n=-(ql/2-s)/2,i=Nf(n),r=kf(n);return[-r*t,i*e,i*t,-r*e]},Bh=class{constructor(e){this.mj=e,this.model=e.MjModel.from_xml_string(sT()),this.data=new e.MjData(this.model),this.names=Array.from({length:this.model.nbody},(t,n)=>this.model.body(n).name),this.arms=[-1,1].map((t,n)=>({side:t,k:n,at:7+9*n,act:8*n,q:[0,-.3,0,-2.3,0,2.7,ql/4]})),this.place(0)}local(e,[t,n]){return[-e.side*t+Yr,0,n]}place(e){this.mj.mj_resetData(this.model,this.data),Object.assign(this,{giver:e,phase:"show",t:0,tick:0,time:0,drag:null,pointer:null,give:[0,0,0],giveV:[0,0,0],meet:[...Uh],load:0,limit:0,misses:0,passes:0,drops:0,sure:0,lost:0});for(let a of this.arms){a.p=this.show(a),a.pitch=ei,a.path=null,a.q=[0,-.3,0,-2.3,0,2.7,ql/4];for(let l=0;l<400;l++)a.q=Qi(a.q,a.p,F_(ei),this.rest(a),{bias:.05}).q}let{qpos:t,ctrl:n}=this.data,i=this.arms[e],r=Vl[e];for(let a of this.arms){a.q.forEach((c,u)=>{t[a.at+u]=n[a.act+u]=c});let l=a===i?Fs/2+5e-4:$r;t[a.at+7]=t[a.at+8]=l,n[a.act+7]=a===i?0:$r}t.set([this.out(i,i.p)[0],0,i.p[2]-r,1,0,0,0],0),this.mj.mj_forward(this.model,this.data)}out(e,t){return[-e.side*(t[0]-Yr),t[2]]}rest(e){return[0,-.2,0,-2.2,0,2.8,ql/4]}show(e){return[.43,0,e.k===0?.45:.55]}get baton(){let e=this.data.qpos;return{p:[e[0],e[1],e[2]],q:[e[3],e[4],e[5],e[6]],up:[2*(e[4]*e[6]+e[3]*e[5]),2*(e[5]*e[6]-e[3]*e[4]),1-2*(e[4]**2+e[5]**2)]}}half(e){let{p:t,up:n}=this.baton,i=Vl[e.k],r=this.local(e,[t[0]+i*n[0],t[2]+i*n[2]]);return r[1]=-e.side*(t[1]+i*n[1]),r}grip(e){let{qpos:t,actuator_force:n}=this.data;return{w:t[e.at+7],f:-n[e.act+7]}}go(e){this.phase=e,this.t=0;for(let t of this.arms)t.path=null}glide(e,t,n,i=0){e.path??={from:[...e.p]};let r=Wl(1,this.t/n),a=L_(r),l=i*4*a*(1-a);return e.p=e.p.map((c,u)=>e.path.from[u]+a*(t[u]-e.path.from[u])+(u===2?l:0)),r>=1}plan(){let e=this.arms[this.giver],t=this.arms[1-this.giver],{t:n}=this;if(this.phase==="show"||this.phase==="offer"||this.phase==="reach"&&n<.4){let m=this.phase==="show"?.6:.16;this.meet=this.meet.map((g,_)=>g+Ls(Ls(this.pointer?.[_]??Uh[_],Uh[_]-I_[_],Uh[_]+I_[_])-g,-m*is,m*is))}let{up:i}=this.baton,r=m=>Ls(ei-m.side*Math.atan2(i[0],i[2]),ei-.3,ei+.3),a=(m,g)=>{m.pitch+=Ls(g-m.pitch,-.8*is,.8*is)};this.phase==="show"||this.phase==="offer"?(a(e,Ls(e.pitch+.5*(ei-r(e)),ei-.4,ei+.4)),a(t,this.phase==="show"?ei:r(t))):this.phase==="reach"&&a(t,r(t));let l=this.local(e,[this.meet[0],this.meet[1]+Vl[e.k]]),c=l.map((m,g)=>m+this.give[g]*(g<2?-e.side:1)),u=m=>{let g=this.half(t);return[g[0]-m*Nf(ei),g[1],g[2]+m*kf(ei)]},d=10+3.4*this.load,f=()=>{e.p=c};if(this.phase==="show")e.w=-d,t.w=$r,this.glide(t,this.show(t),1.1),this.glide(e,this.show(e).map((m,g)=>m+this.give[g]*(g<2?-e.side:1)),1.1)&&n>1.25&&this.go("offer");else if(this.phase==="offer"){if(e.w=-d,t.w=$r,this.glide(e,c,1.1,.03)&&n>1.15&&this.go("reach"),n>.45){let m=n;this.t-=.45,this.glide(t,u(.1),.9),this.t=m}}else if(this.phase==="reach"){if(f(),e.w=-d,t.w=$r,this.glide(t,u(.1*(1-L_(Ls((n-.15)/.55,0,1)))),.3),n>.8){let m=this.tcp(t),g=this.half(t);Oh(m[0]-g[0],m[1]-g[1],m[2]-g[2])<.012&&this.go("close")}}else if(this.phase==="close"){f(),e.w=-d;let m=this.grip(t),g=m.w>.006&&m.w<.02&&m.f>1.5;this.sure=g?this.sure+is:D_(0,this.sure-3*is),t.p=u(this.sure>.15?.006:0),t.w=-d,this.sure>.42&&!this.drag&&this.go("release"),n>2.5&&!this.sure&&(this.misses++,this.go("reach"))}else if(this.phase==="release")f(),t.w=-d,t.path??={from:[...t.p]},t.p=t.path.from,e.w=Wl($r,Fs/2+.09*n),n>.3&&(this.giver=t.k,this.passes++,this.misses=0,this.go("part"));else if(this.phase==="part"){e.w=-d,t.w=$r;let m=[t.p[0]-.24*is*Nf(ei),t.p[1],t.p[2]+.24*is*kf(ei)];n<.4&&(t.p=m),e.path??={from:e.p.map((g,_)=>g-this.give[_]*(_<2?-e.side:1))},e.p=e.path.from.map((g,_)=>g+this.give[_]*(_<2?-e.side:1)),n>.42&&this.go("show")}for(let m of this.arms)m.p=[Ls(m.p[0],.37,.76),m.p[1],Ls(m.p[2],.3,.68)];this.t+=is}tcp(e){return Sl(Array.from(this.data.qpos.subarray(e.at,e.at+7))).p}step(){let{model:e}=this;if(this.tick++%4===0){this.plan();let{ctrl:l}=this.data;for(let d of this.arms){for(let m=0;m<2;m++)d.q=Qi(d.q,d.p,F_(d.pitch),this.rest(d),{bias:.01}).q;d.q.forEach((m,g)=>{l[d.act+g]=m});let f=this.grip(d).w;l[d.act+7]=d.w>0?d.w:Ls(f+d.w/1600,-.04,.04)}let{p:c}=this.baton,u=this.phase!=="release"&&this.phase!=="part"?Oh(...this.half(this.arms[this.giver]).map((d,f)=>d-this.tcp(this.arms[this.giver])[f])):0;if(this.lost=c[2]<.13||this.misses>1||this.phase==="reach"&&this.t>5&&!this.drag||u>.05||Number.isNaN(c[0])?this.lost+is:0,this.lost>.8){let d=this.drops+1,f=this.passes,m=this.pointer;this.place(this.giver),this.drops=d,this.passes=f,this.pointer=m}}let{xfrc_applied:t,qvel:n}=this.data,i=6;for(let l=0;l<6;l++)t[i+l]=0;let r=[0,0,0];if(this.drag){let{p:l,up:c}=this.baton,u=Vl[this.giver]+.12*(this.drag.s-Vl[this.giver]),d=c.map(_=>_*u),f=[0,1,2].map(_=>n[_]);r=this.drag.target.map((_,w)=>90*(_-l[w]-d[w])-4*f[w]);let m=Oh(...r),g=Wl(1,this.limit/(m||1));this.limit=Wl(iT,this.limit+.09),r=r.map(_=>_*g),[...r,d[1]*r[2]-d[2]*r[1],d[2]*r[0]-d[0]*r[2],d[0]*r[1]-d[1]*r[0]].forEach((_,w)=>{t[i+w]=_})}else this.limit=0;let a=Oh(...r);this.load+=(a-this.load)*(a>this.load?.08:.01);for(let l=0;l<3;l++)this.giveV[l]+=.002*(r[l]-190*this.give[l]-26*this.giveV[l])/.9,this.give[l]+=.002*this.giveV[l];this.mj.mj_step(e,this.data),this.time+=.002}get says(){return this.drag&&this.load>2?"Holding on tighter":{show:"Got it",offer:"Here, take it",reach:"Not letting go yet",close:"Do you have it?",release:"Letting go",part:"Letting go"}[this.phase]}};var{PI:rT,min:Of,max:N_,hypot:aT}=Math;async function k_(s,e,t){let n=s.querySelector("canvas"),i=s.closest("figure")?.querySelector("[data-readout]"),r=new ts(n,{lite:!0,desk:{x:0,y:0,hx:.86,hy:.24,t:.04},bases:[-Yr,Yr]}),{scene:a}=r;r.shot={at:[0,0,.32],az:-rT/2+.1,el:.17,h:.97,w:1.5};let[l,c]=await Promise.all([Gr(`${t}panda.glb`),e]),u=Hr(),d=new Bh(c),f=[];d.names.forEach((q,pe)=>{let Te=l[q.slice(2)]??(/_finger$/.test(q)?l.finger:null);if(!Te)return;let te=Te.clone(!0),xe=new kt;te.traverse(Re=>{Re.isMesh&&(Re.material=u[Re.material.name]??u.white,Re.castShadow=Re.receiveShadow=!0)}),xe.add(te),a.add(xe),f.push([xe,pe])});let m=q=>new Ht({color:q,roughness:.36,clearcoat:.3,clearcoatRoughness:.35,emissive:q,emissiveIntensity:.28}),g=new kt,_=new _t(new Pn(Fs,Fs,jl,4,.005),m("#1267dc")),w=new _t(new Pn(Fs+.0016,Fs+.0016,.03,3,.004),m("#f0701a"));for(let q of[_,w])q.castShadow=q.receiveShadow=!0,g.add(q);a.add(g),f.push([g,d.names.indexOf("baton")]);let v="",y=null,E=new sn(new V(0,1,0),0),R=new V,M=()=>{let{xpos:q,xquat:pe}=d.data;for(let[te,xe]of f)te.position.set(q[3*xe],q[3*xe+1],q[3*xe+2]),te.quaternion.set(pe[4*xe+1],pe[4*xe+2],pe[4*xe+3],pe[4*xe]);let Te=d.says;i&&Te!==v&&(i.textContent=v=Te,i.parentElement.toggleAttribute("data-live",!0))},I=()=>r.renderer.render(a,r.camera),C=()=>{let q=n.getBoundingClientRect();q.width&&r.resize(q.width,q.height,Of(2,devicePixelRatio))},S=q=>{let pe=n.getBoundingClientRect();return r.aim((q.clientX-pe.left)/pe.width*2-1,1-(q.clientY-pe.top)/pe.height*2),r.ray.ray.intersectPlane(E,R)?[R.x,0,R.z]:null},T=q=>{let{p:pe,up:Te}=d.baton,te=q.map((Re,We)=>Re-pe[We]),xe=N_(-jl/2,Of(jl/2,te[0]*Te[0]+te[2]*Te[2]));return aT(te[0]-xe*Te[0],te[2]-xe*Te[2])<(matchMedia("(pointer: coarse)").matches?.12:.07)?{s:xe}:null};n.addEventListener("pointerdown",q=>{let pe=q.button?null:S(q),Te=pe&&T(pe);if(Te){y=Te,d.drag={...Te,target:pe};try{n.setPointerCapture(q.pointerId)}catch{}n.style.cursor="grabbing",fe()}}),n.addEventListener("touchstart",q=>{let pe=S(q.touches[0]);pe&&T(pe)&&q.preventDefault()},{passive:!1}),n.addEventListener("pointermove",q=>{let pe=S(q);pe&&(y?d.drag.target=pe:(d.pointer=[pe[0],pe[2]],n.style.cursor=T(pe)?"grab":""),fe())});let z=()=>{y=d.drag=null,n.style.cursor=""};n.addEventListener("pointerup",z),n.addEventListener("pointercancel",()=>{z(),d.pointer=null}),n.addEventListener("pointerleave",()=>{y||(d.pointer=null)});let k=matchMedia("(prefers-reduced-motion: reduce)").matches,G=0,O=0,W=0,Q=!1,ie=k,X=0,j=!1;if(k)for(;d.phase!=="close";)d.step();M(),C(),new ResizeObserver(()=>{C(),I()}).observe(n);let ce=q=>{G=requestAnimationFrame(ce);let pe=Of(.05,(q-O)/1e3||.016);O=q,W+=pe,X=pe>.045?X+1:N_(0,X-.5),X>40&&!j&&(j=!0,r.renderer.setPixelRatio(1));let Te=d.drops;for(;W>=.002;)d.step(),W-=.002;M(),I(),d.drops!==Te&&n.animate([{opacity:0},{opacity:1}],500)},ae=()=>{let q=Q&&!document.hidden&&!ie;q&&!G?(O=performance.now(),G=requestAnimationFrame(ce)):!q&&G&&(cancelAnimationFrame(G),G=0)},fe=()=>{ie=!1,ae()};return new IntersectionObserver(([q])=>{Q=q.isIntersecting,ae()},{threshold:.2}).observe(n),document.addEventListener("visibilitychange",ae),I(),s.dataset.ready="",{sim:d,view:r,draw:I,sync:M}}var{PI:ir,hypot:Jr,sin:so,cos:O_,atan2:oT,abs:In,min:Zr,max:Hf,sign:Uf,sqrt:c5,exp:U_,random:Bf}=Math,Vn=(s,e,t)=>Zr(t,Hf(e,s)),zf=s=>s-2*ir*Math.round(s/(2*ir)),zh=9.81,Gh=1e3,Gf={mass:13.5,inertia:[.26,.23,.37],volume:.0134,lift:.01,added:[6.36,7.12,18.68,.189,.135,.222],linear:[13.7,0,33,0,.8,0],quadratic:[141,217,190,1.19,.47,1.5],thrust:30.4,lag:.0287},B_=Math.SQRT1_2,oo=[...[[1,-1],[1,1],[-1,-1],[-1,1]].map(([s,e])=>({at:[.156*s,.111*e,-.085],to:[B_*s,-B_*e,0]})),...[[1,-1],[1,1],[-1,-1],[-1,1]].map(([s,e])=>({at:[.12*s,.218*e,0],to:[0,0,1]}))],rr=[.31,0,-.1],lT=[-.2,0,.06],sr=.048,nr=(s,e)=>[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],ao=(s,e)=>{let[t,n,i,r]=s,a=2*(i*e[2]-r*e[1]),l=2*(r*e[0]-n*e[2]),c=2*(n*e[1]-i*e[0]);return[e[0]+t*a+i*c-r*l,e[1]+t*l+r*a-n*c,e[2]+t*c+n*l-i*a]},ro=(s,e)=>ao([s[0],-s[1],-s[2],-s[3]],e),cT=(()=>{let s=Array.from({length:6},(t,n)=>oo.map(({at:i,to:r})=>n<3?r[n]:nr(i,r)[n-3])),e=s.map((t,n)=>[...s.map(i=>t.reduce((r,a,l)=>r+a*i[l],0)),...s.map((i,r)=>+(n===r))]);for(let t=0;t<6;t++){let n=t;for(let r=t;r<6;r++)In(e[r][t])>In(e[n][t])&&(n=r);[e[t],e[n]]=[e[n],e[t]];let i=e[t][t];e[t]=e[t].map(r=>r/i);for(let r=0;r<6;r++)if(r!==t){let a=e[r][t];e[r]=e[r].map((l,c)=>l-a*e[t][c])}}return oo.map((t,n)=>s.map((i,r)=>s.reduce((a,l,c)=>a+l[n]*e[c][6+r],0)))})(),Hh=class{constructor({span:e=3,deep:t=.95}={}){Object.assign(this,{span:e,deep:t,dt:.005}),this.wave={n:0,x0:0,dx:1,h:[],v:[]},this.basin(2*e+1.6),this.reset(e*.45)}basin(e,t=220){In(this.wave.width-e)<.01||(this.wave={width:e,n:t,x0:-e/2,dx:e/(t-1),h:new Float32Array(t),v:new Float32Array(t)})}height(e,t=Vn((e-this.wave.x0)/this.wave.dx,0,this.wave.n-1.001)){let{h:n}=this.wave,i=t|0,r=this.t;return n[i]+(t-i)*(n[i+1]-n[i])+.011*so(2.3*e-1.5*r)+.007*so(3.7*e+1.1*r+1)}splash(e,t,n=.07){let{h:i,v:r,x0:a,dx:l,n:c}=this.wave,u=(e-a)/l,d=n/l;for(let f=Hf(1,u-3*d|0);f<Zr(c-1,u+3*d);f++)r[f]+=t*U_(-(((f-u)/d)**2))}reset(e=0){Object.assign(this,{t:0,p:[e,0,-.45],q:[O_(-.2),0,0,so(-.2)],v:[0,0,0],w:[0,0,0],f:Array(8).fill(0),sum:[0,0,0],ball:null,held:!1,jaw:1,look:null,goal:[e,-.45],face:1,drag:null,idle:0,wet:1,pull:0});let t=28;this.buoy={x:e-1.1,v:0},this.rope=Array.from({length:t},(n,i)=>{let r=i/(t-1);return{p:[e-1.1+.9*r,.1*so(ir*r),-.42*r-.35*so(ir*r)],o:null}}),this.rope.forEach(n=>{n.o=[...n.p]}),this.link=.074;for(let n=0;n<300;n++)this.step()}get yaw(){let e=ao(this.q,[1,0,0]);return oT(e[1],e[0])}point(e){let t=ao(this.q,e);return[this.p[0]+t[0],this.p[1]+t[1],this.p[2]+t[2]]}drop(e,t){e=Vn(e,-this.span-.2,this.span+.2);let n=this.height(e);this.held=!1,this.ball={p:[e,0,n+.1],v:[0,0,-1.6],rest:Vn(t,-this.deep,-.36),in:!1,age:0},this.look=null}plan(){let{p:e,ball:t}=this,n=this.goal[0],i=this.goal[1],r=0,a=.45,l=.55;if(this.idle+=this.dt*4,this.drag)this.idle=0;else if(t&&!this.held){let u=t.p[0]-e[0];In(u)>.1&&(this.face=Uf(u)),a=.32;let d=this.face>0?-a:ir+a,f=In(zf(d-this.yaw))<.12&&In(t.p[2]-e[2]-rr[2])<.05,m=rr[0]+(f?0:.2);n=t.p[0]-m*O_(d),r=t.p[1]-m*so(d),i=t.p[2]-rr[2],l=In(u)>.75?.7:f?.22:.4,this.idle=0,this.goal=[n,i]}else if(this.look){let u=this.look[0]-e[0];In(u)>.2&&(this.face=Uf(u)),n=this.look[0]-this.face*.5,i=this.look[1]+.05,l=.65,this.idle=0,this.goal=[n,i]}else this.idle>7?(this.idle=7*Bf()-2,n=(Bf()*2-1)*this.span*.85,i=-.28-Bf()*(this.deep-.35),In(n-e[0])>.15&&(this.face=Uf(n-e[0])),this.goal=[n,i]):l=.32;let c=Zr(1,In(n-e[0])/.8);(!t||this.held)&&(a+=(1-c)*.25),this.want={p:[Vn(n,-this.span,this.span),r,Vn(i,-this.deep,-.22)],yaw:this.face>0?-a:ir+a,fast:l}}steer(){let{p:e,q:t,v:n,w:i,want:r,sum:a}=this,l=this.dt*4,c=r.p.map((k,G)=>k-e[G]),u=Jr(...c),d=ao(t,n),f=Zr(r.fast,1.5*u)/(u||1),m=Vn(1-In(zf(r.yaw-this.yaw))/1.6,.15,1);for(let k=0;k<3;k++)a[k]=Vn(a[k]+(this.drag||u>.15?0:25*l*c[k]),-8,8);let g=ro(t,c.map((k,G)=>75*(k*f*m-d[G])+a[G])),_=ro(t,[0,0,1]),w=Vn(zf(r.yaw-this.yaw),-.9,.9),{linear:v,quadratic:y,mass:E,volume:R}=Gf,M=ro(t,c.map(k=>k*f*m)),I=ro(t,[0,0,(E-Gh*R)*zh]),C=[-12*_[1]-3*i[0],12*_[0]-3*i[1],9*w-4*i[2]],S=[...g.map((k,G)=>k+I[G]+v[G]*M[G]+y[G]*M[G]*In(M[G])),...C],T=cT.map(k=>k.reduce((G,O,W)=>G+O*S[W],0)),z=Hf(1,...T.map(k=>In(k)/Gf.thrust));this.cmd=T.map(k=>k/z)}step(){let{dt:e,q:t,v:n,w:i,p:r,f:a,wave:l}=this,c=Gf;this.t+=e,(this.n=(this.n??0)+1)%4===1&&(this.plan(),this.steer());let d=this.height(r[0]),f=Vn((d-(r[2]-.13))/.26,0,1);In(f-this.wet)>1e-5&&this.splash(r[0],-9*(f-this.wet),.16),this.wet=f;let m=1-U_(-e/c.lag),g=[0,0,0],_=[0,0,0],w=ro(t,[0,0,1]),v=Gh*c.volume*zh*f;oo.forEach(({at:q,to:pe},Te)=>{a[Te]+=m*(this.cmd[Te]-a[Te]);let te=a[Te]*Zr(1,1.3*f),xe=nr(q,pe);for(let Re=0;Re<3;Re++)g[Re]+=te*pe[Re],_[Re]+=te*xe[Re]});let y=nr([0,0,c.lift],w);for(let q=0;q<3;q++)g[q]+=(v-c.mass*zh)*w[q],_[q]+=v*y[q];for(let q=0;q<3;q++)g[q]-=f*(c.linear[q]+c.quadratic[q]*In(n[q]))*n[q],_[q]-=f*(c.linear[q+3]+c.quadratic[q+3]*In(i[q]))*i[q];if(this.pull=0,this.drag){let{local:q,target:pe}=this.drag,Te=this.point(q),te=nr(i,q),xe=ao(t,n.map((he,Pe)=>he+te[Pe])),Re=pe.map((he,Pe)=>420*(he-Te[Pe])-60*xe[Pe]),We=Jr(...Re),Ie=Zr(1,230/(We||1)),Le=ro(t,Re.map(he=>he*Ie)),et=nr(q,Le);for(let he=0;he<3;he++)g[he]+=Le[he],_[he]+=.5*et[he];this.pull=We*Ie}let E=[0,1,2].map(q=>c.mass+f*c.added[q]),R=[0,1,2].map(q=>c.inertia[q]+f*c.added[q+3]),M=E.map((q,pe)=>q*n[pe]),I=R.map((q,pe)=>q*i[pe]),C=nr(M,i),S=nr(I,i),T=nr(M,n);for(let q=0;q<3;q++)n[q]+=e*(g[q]+C[q])/E[q],i[q]+=e*(_[q]+S[q]+T[q])/R[q];let z=ao(t,n);for(let q=0;q<3;q++)r[q]+=e*z[q];let[k,G,O,W]=t,Q=e/2;t[0]-=Q*(G*i[0]+O*i[1]+W*i[2]),t[1]+=Q*(k*i[0]+O*i[2]-W*i[1]),t[2]+=Q*(k*i[1]+W*i[0]-G*i[2]),t[3]+=Q*(k*i[2]+G*i[1]-O*i[0]);let ie=Jr(...t);for(let q=0;q<4;q++)t[q]/=ie;this.toy(),this.line();let{h:X,v:j,dx:ce,n:ae}=l,fe=(1.15/ce)**2;for(let q=1;q<ae-1;q++)j[q]+=e*(fe*(X[q-1]-2*X[q]+X[q+1])-.9*j[q]-1.5*X[q]);for(let q=1;q<ae-1;q++)X[q]=Vn(X[q]+e*j[q],-.09,.09);X[0]=X[1],X[ae-1]=X[ae-2]}toy(){let{ball:e,dt:t}=this;if(this.jaw+=((this.held?.32:1)-this.jaw)*Zr(1,9*t),!e)return;e.age+=t;let n=this.point(rr);if(this.held){e.v=e.p.map((d,f)=>(n[f]-d)/t),e.p=n;return}let i=Gh*4*ir*sr**3/3,r=Vn((this.height(e.p[0])-e.p[2]+sr)/(2*sr),0,1),a=Jr(...e.v),l=ir*sr*sr;r>0&&!e.in&&(e.in=!0,this.splash(e.p[0],-1.3,.06),this.plop={x:e.p[0],n:14});let c=r*(.5*Gh*.47*l*a+.7),u=i*(1+.5*r);for(let d=0;d<3;d++){let f=d<2?0:(r-1)*i*zh+r*.9*Vn(e.rest-e.p[2],-.25,.25);e.v[d]+=t*(f-c*e.v[d])/u,e.p[d]+=t*e.v[d]}e.in&&Jr(n[0]-e.p[0],n[1]-e.p[1],n[2]-e.p[2])<.045&&!this.drag&&(this.held=!0,this.idle=3)}line(){let{rope:e,buoy:t,dt:n,link:i}=this,r=e.length-1,a=1-2.5*n,l=this.point(lT);for(let f=1;f<r;f++){let{p:m,o:g}=e[f];for(let _=0;_<3;_++){let w=(m[_]-g[_])*a;g[_]=m[_],m[_]+=w}m[2]>this.height(m[0])-.02?m[2]-=.06*(m[2]-this.height(m[0])+.02):m[2]+=n*n*-.12}let c=0;for(let f=0;f<12;f++){e[0].p[0]=t.x,e[0].p[1]=0,e[0].p[2]=this.height(t.x)-.05,e[r].p=[...l];for(let m=0;m<r;m++){let g=e[m].p,_=e[m+1].p,w=[_[0]-g[0],_[1]-g[1],_[2]-g[2]],v=Jr(...w);if(v<=i)continue;let y=(v-i)/v,E=m===0?0:m+1===r?1:.5,R=1-E;m===0&&(c+=w[0]*y);for(let M=0;M<3;M++)g[M]+=w[M]*y*E,m+1<r&&(_[M]-=w[M]*y*R)}}let u=r*i-Jr(l[0]-t.x,l[2]),d=Vn(this.p[0]-.9*this.face,-this.span,this.span);t.v+=n*(260*Vn(c,-.02,.02)+.05*(d-t.x)-1.1*t.v+(u<0?6*(l[0]-t.x)*-u:0)),t.x+=n*t.v}};var Vf=s=>new V(...new ct(s).convertLinearToSRGB().toArray());function hT(){let s=new kt,e=(c,u=.5,d=.1)=>new Zt({color:c,roughness:u,metalness:d}),t={foam:new Ht({color:"#eef4fc",roughness:.38,clearcoat:.35}),frame:e("#14233f",.45,.2),metal:e("#c3d0e2",.28,.85),blue:e("#2f8bff",.4),lens:e("#050b16",.12,.3),lamp:new tn({color:"#fffbe8"}),glass:new Ht({color:"#dcecff",roughness:.04,transparent:!0,opacity:.32,clearcoat:1})},n=(c,u,d=[0,0,0],f=[0,0,0],m=s)=>{let g=new _t(c,u);return g.position.set(...d),g.rotation.set(...f),m.add(g),g},i=(c,u,d=28)=>new Hi(c,c,u,d),r=[0,0,Math.PI/2];for(let c of[-1,1]){let u=new yi;u.moveTo(-.225,-.125),u.lineTo(.225,-.125),u.lineTo(.215,.055),u.lineTo(-.215,.055),u.closePath();for(let[f,m,g,_]of[[-.135,-.035,.1,.09],[0,-.05,.1,.07],[.135,-.035,.1,.09]]){let w=new _s;w.absellipse(f,m,g/2,_/2,0,2*Math.PI),u.holes.push(w)}n(new bs(u,{depth:.012,bevelEnabled:!1,curveSegments:20}),t.frame,[0,c*.15+.006,0],[Math.PI/2,0,0]),n(new Pn(.44,.115,.075,5,.026),t.foam,[0,c*.098,.088]),n(new Pn(.15,.012,.028,3,.005),t.blue,[0,c*.157,.09]),n(new Pn(.33,.07,.016,3,.006),t.frame,[0,c*.185,.034]);let d=n(i(.021,.04),t.frame,[.225,c*.112,-.03],r);n(new wr(.017,24),t.lamp,[0,-.0205,0],[Math.PI/2,0,0],d)}n(new Pn(.4,.3,.01,2,.004),t.frame,[0,0,-.12]),n(i(.058,.3),t.foam,[0,0,.012],r),n(i(.061,.018),t.metal,[.155,0,.012],r),n(i(.061,.018),t.metal,[-.155,0,.012],r),n(new Vi(.056,32,16,0,2*Math.PI,0,Math.PI/2),t.glass,[.163,0,.012],[0,0,-Math.PI/2]),n(new Pn(.03,.036,.036,3,.006),t.lens,[.172,0,.012]),n(i(.012,.012),t.metal,[.19,0,.012],r),n(i(.042,.24),t.metal,[-.02,0,-.082],r);let a=oo.map(({at:c,to:u})=>{let d=new kt;d.position.set(...c),d.quaternion.setFromUnitVectors(new V(0,0,1),new V(...u)),s.add(d);let f=new Qo([[.041,-.02],[.0385,0],[.041,.02],[.047,.018],[.0475,-.016],[.041,-.02]].map(g=>new Ue(...g)),36);n(f,t.frame,[0,0,0],[Math.PI/2,0,0],d),n(i(.0165,.06,20),t.frame,[0,0,-.012],[Math.PI/2,0,0],d);for(let g=0;g<3;g++)n(new oi(.076,.006,.003),t.frame,[0,0,-.018],[0,0,g*Math.PI/3],d);let m=new kt;d.add(m);for(let g=0;g<3;g++){let _=new kt;_.rotation.z=g*2*Math.PI/3,m.add(_),n(new Pn(.026,.015,.0025,2,.001),t.blue,[.024,0,.006],[.5,0,0],_)}return m});n(i(.013,.1),t.metal,[.225,0,rr[2]],r),n(i(.019,.03),t.frame,[.262,0,rr[2]],r);let l=[-1,1].map(c=>{let u=new kt;return u.position.set(.27,0,rr[2]+c*.012),s.add(u),n(new Pn(.05,.016,.01,2,.003),t.frame,[.022,0,c*.006],[0,-c*.5,0],u),n(new Pn(.045,.016,.01,2,.003),t.frame,[.062,0,c*.013],[0,c*.35,0],u),u});return{g:s,spin:a,jaws:l}}var uT=`
uniform vec3 c0, c1, c2; uniform float t, ppm, deep, veil; varying vec2 w; varying float d;
void main() {
  float k = clamp(d / deep, 0., 1.); vec3 c = k < .42 ? mix(c0, c1, k / .42) : mix(c1, c2, (k - .42) / .58);
  float s = w.x + d * .55, r = .5 + .5 * sin(2.1 * s + .21 * t + 1.3 * sin(.7 * s - .13 * t)); r *= .55 + .45 * sin(5.3 * s - .3 * t); // light falling in from above
  c += vec3(.16, .2, .2) * max(0., r) * exp(-2.6 * k); float line = 1. - smoothstep(1.2, 2.4, d * ppm); c = mix(c, vec3(.86, .94, 1.), line * .9);
  gl_FragColor = vec4(c, mix(1., .2 + .16 * k, veil) * (veil > .5 ? 1. - line : 1.));
}`;async function z_(s){let e=s.querySelector("canvas"),t=getComputedStyle(s),n=new $s({canvas:e,antialias:!0,alpha:!0});n.toneMapping=Ts,n.sortObjects=!0;let i=new Gi;i.environment=Pl(n),i.environmentIntensity=.75;let r=new rn(7,1,1,60);r.up.set(0,0,1);let a=new xi("#e9f4ff",2.4);a.position.set(-1.5,-3,5),i.add(a,new il("#cfe6ff","#0a3f8f",.7));let l=new Hh,c=hT();c.g.traverse(Ee=>{Ee.renderOrder=3}),i.add(c.g);let u=260,d=new Float32Array(u*2*3),f=new Float32Array(u*2),m=[];for(let Ee=0;Ee<u-1;Ee++)m.push(2*Ee,2*Ee+1,2*Ee+2,2*Ee+2,2*Ee+1,2*Ee+3);let g=new Kt;g.setAttribute("position",new on(d,3)),g.setAttribute("dd",new on(f,1)),g.setIndex(m);let _={c0:{value:Vf(t.getPropertyValue("--sea-top")||"#8cc4ff")},c1:{value:Vf(t.getPropertyValue("--sea-mid")||"#1a6fe0")},c2:{value:Vf(t.getPropertyValue("--sea-low")||"#062a5e")},t:{value:0},ppm:{value:150},deep:{value:1.3}},w=[0,1].map(Ee=>{let Ke=new _t(g,new Jn({uniforms:{..._,veil:{value:Ee}},transparent:!!Ee,depthTest:!1,depthWrite:!1,side:An,vertexShader:"attribute float dd; varying vec2 w; varying float d; void main() { w = position.xz; d = dd; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:uT}));return Ke.frustumCulled=!1,Ke.renderOrder=Ee?6:-10,i.add(Ke),Ke}),v=new _t(new Sr(.2,.95,40,1,!0).translate(0,-.475,0).rotateZ(Math.PI/2),new Jn({transparent:!0,depthWrite:!1,blending:ll,side:An,vertexShader:"varying float u; varying float f; void main() { u = position.x / .95; vec4 p = modelViewMatrix * vec4(position, 1.); vec3 n = normalize(normalMatrix * normal); f = abs(dot(n, normalize(-p.xyz))); gl_Position = projectionMatrix * p; }",fragmentShader:"varying float u; varying float f; void main() { float a = pow(1. - u, 1.6) * pow(f, 1.8) * .55 * smoothstep(0., .06, u); gl_FragColor = vec4(vec3(1., .97, .86) * a, a); }"}));v.position.set(.24,0,-.03),v.rotation.y=.06,v.renderOrder=7,c.g.add(v);let y=new _t(new Er(sr,5),new Ht({color:"#f0701a",roughness:.42,clearcoat:.3}));y.renderOrder=3,y.add(new _t(new Tr(sr*.995,.004,8,40),new Zt({color:"#fff",roughness:.5}))),i.add(y);let E=new kt,R=new Ht({color:"#f0701a",roughness:.4,clearcoat:.3}),M=new Zt({color:"#f4f8ff",roughness:.4});for(let[Ee,Ke,Se]of[[new Vi(.062,32,20),R,0],[new Hi(.0635,.0635,.018,32),M,.002],[new Hi(.0055,.0055,.13,12),M,.11],[new Vi(.013,16,12),R,.178]]){let at=new _t(Ee,Ke);Ee.type==="CylinderGeometry"&&(at.rotation.x=Math.PI/2),at.position.z=Se,at.renderOrder=3,E.add(at)}i.add(E);let I=l.rope.length,C=4,S=(I-1)*C+1,T=new Kt,z=new Float32Array(S*6),k=[];for(let Ee=0;Ee<S-1;Ee++)k.push(2*Ee,2*Ee+1,2*Ee+2,2*Ee+2,2*Ee+1,2*Ee+3);T.setAttribute("position",new on(z,3)),T.setIndex(k);let G=new _t(T,new tn({color:"#e4f0ff",side:An,transparent:!0,opacity:.85}));G.frustumCulled=!1,G.renderOrder=2,i.add(G);let O=(Ee,Ke,Se)=>{let at=document.createElement("canvas"),Ye=at.getContext("2d");at.width=at.height=32;let tt=Ye.createRadialGradient(16,16,2,16,16,15);tt.addColorStop(0,"#fff"),tt.addColorStop(.55,"rgba(255,255,255,.7)"),tt.addColorStop(1,"rgba(255,255,255,0)"),Ye.fillStyle=tt,Ye.fillRect(0,0,32,32);let U=new Kt;U.setAttribute("position",new on(new Float32Array(Ee*3),3));let F=new xr(U,new qs({map:new vi(at),size:Ke,sizeAttenuation:!1,transparent:!0,opacity:Se,depthWrite:!1,color:"#e6f2ff"}));return F.frustumCulled=!1,F.renderOrder=5,i.add(F),F},W=O(130,3,.42),Q=O(90,6,.8),ie=Array.from({length:130},()=>[Math.random(),Math.random(),Math.random()]),X=Array.from({length:90},()=>({p:[0,0,-99],v:[0,0,0],life:0})),j=0,ce=(Ee,Ke,Se=1.2)=>{let at=X[j=(j+1)%90],Ye=()=>(Math.random()-.5)*.05;at.p=[Ee[0]+Ye(),Ee[1]+Ye(),Ee[2]+Ye()],at.v=Ke.map(tt=>tt+Ye()*3),at.life=Se*(.6+.6*Math.random())},ae=1,fe=1,q=+s.dataset.ppm||168,pe=56,Te=.07,te=()=>{let Ee=e.getBoundingClientRect();if(!Ee.width)return;ae=Ee.width,fe=Ee.height,pe=parseFloat(t.getPropertyValue("--level"))||56;let Ke=parseFloat(t.getPropertyValue("--floor"))||60,Se=Math.min(ae>1600?1.5:2,devicePixelRatio);n.setPixelRatio(Se),n.setSize(ae,fe,!1),W.material.size=3*Se,Q.material.size=5*Se;let at=fe/q,Ye=(pe-fe/2)/q,tt=at/2/Math.tan(r.fov*Math.PI/360);r.aspect=ae/fe,r.near=tt-3,r.far=tt+4,r.position.set(0,-tt*Math.cos(Te),Ye+tt*Math.sin(Te)),r.lookAt(0,0,Ye),r.updateProjectionMatrix(),r.updateMatrixWorld(),_.ppm.value=q,_.deep.value=(fe-pe)/q,l.deep=Math.max(.5,(fe-pe-Ke)/q),l.span=Math.max(.5,Math.min(ae,1300)/2/q-.4),l.basin(ae/q+.4)},xe=new Ms,Re=new sn(new V(0,1,0),0),We=new Ue,Ie=Ee=>{let Ke=e.getBoundingClientRect();return xe.setFromCamera(We.set((Ee.clientX-Ke.left)/Ke.width*2-1,1-(Ee.clientY-Ke.top)/Ke.height*2),r),xe.ray.intersectPlane(Re,new V)},Le=Ee=>Ee&&Math.abs(Ee.x-l.p[0])<.32&&Math.abs(Ee.z-l.p[2])<.24,et=Ee=>{let{p:Ke,q:Se,wave:at,t:Ye}=l;c.g.position.set(...Ke),c.g.quaternion.set(Se[1],Se[2],Se[3],Se[0]),_.t.value=Ye,c.spin.forEach((ze,H)=>{let se=l.f[H];ze.rotation.z+=Math.sign(se)*Math.min(.9,Math.sqrt(Math.abs(se))*9*Ee+(Math.abs(se)>.05?1.5*Ee:0))}),c.jaws.forEach((ze,H)=>{ze.rotation.y=(H?-1:1)*.55*l.jaw});let tt=-ae/2/q-.1,U=-tt,F=-(fe-pe)/q-.2;for(let ze=0;ze<u;ze++){let H=tt+(U-tt)*ze/(u-1),se=l.height(H);d.set([H,0,se,H,0,F],6*ze),f[2*ze]=0,f[2*ze+1]=se-F}g.attributes.position.needsUpdate=g.attributes.dd.needsUpdate=!0,y.visible=!!l.ball,l.ball&&(y.position.set(...l.ball.p),l.held?y.quaternion.copy(c.g.quaternion):y.rotation.y+=.8*Ee);let oe=(l.height(l.buoy.x+.08)-l.height(l.buoy.x-.08))/.16;E.position.set(l.buoy.x,0,l.height(l.buoy.x)+.012),E.rotation.y=-1.4*oe-.25*l.buoy.v;let Ne=l.rope,we=ze=>Ne[Math.max(0,Math.min(I-1,ze))].p,Ve=ze=>{let H=Math.floor(ze/C),se=ze%C/C,[Me,$,ee,Ge]=[we(H-1),we(H),we(H+1),we(H+2)];return[0,1,2].map(it=>.5*(2*$[it]+(ee[it]-Me[it])*se+(2*Me[it]-5*$[it]+4*ee[it]-Ge[it])*se*se+(3*$[it]-Me[it]-3*ee[it]+Ge[it])*se**3))},Be=Ve(0),_e=0,be=1,He=.8/q;for(let ze=0;ze<S;ze++){let H=Ve(Math.min(S-1,ze+1)),se=H[0]-Be[0],Me=H[2]-Be[2],$=Math.hypot(se,Me);$>1e-5&&(_e=-Me/$,be=se/$),z.set([Be[0]+He*_e,Be[1],Be[2]+He*be,Be[0]-He*_e,Be[1],Be[2]-He*be],6*ze),Be=H}if(T.attributes.position.needsUpdate=!0,Ee){if(oo.forEach(({at:se,to:Me},$)=>{let ee=l.f[$];if(Math.abs(ee)>9&&l.wet>.3&&Math.random()<Math.abs(ee)*Ee*.9){let Ge=l.point(se),it=l.point(se.map((Ce,ft)=>Ce-.5*Math.sign(ee)*Me[ft])).map((Ce,ft)=>Ce-Ge[ft]);ce(Ge,it,.7)}}),l.plop){for(;l.plop.n>0;l.plop.n--)ce([l.plop.x,0,-.06],[0,0,-.45*Math.random()],1.1);l.plop=null}Math.abs(l.wet-he)>.01&&l.wet<.97&&ce([Ke[0]+(Math.random()-.5)*.4,0,-.05],[0,0,-.2],.9),he=l.wet;let ze=W.geometry.attributes.position,H=Q.geometry.attributes.position;ie.forEach((se,Me)=>{se[0]=(se[0]+Ee*(.0022+.003*se[2]))%1,se[1]=(se[1]+Ee*.004*se[2])%1;let $=-.05+(F+.05)*se[1];ze.setXYZ(Me,tt+(U-tt)*se[0]+.03*Math.sin(Ye*.6+9*se[2]),.4*se[2],$)}),ze.needsUpdate=!0,X.forEach((se,Me)=>{se.life-=Ee;for(let $=0;$<3;$++)se.p[$]+=Ee*se.v[$],se.v[$]*=1-2.2*Ee;se.v[2]+=Ee*.55,(se.life<0||se.p[2]>l.height(se.p[0])-.012)&&(se.p[2]=-99),H.setXYZ(Me,...se.p)}),H.needsUpdate=!0}},he=1,Pe=(Ee=0)=>{et(Ee),n.render(i,r)};te(),l.reset(Math.min(1.7,l.span*.55)),new ResizeObserver(()=>{te(),Pe()}).observe(e);let dt=null,de=null;e.addEventListener("pointermove",Ee=>{let Ke=Ie(Ee);if(!Ke)return;if(dt){l.drag.target=[Ke.x+dt.d[0],0,Math.min(.32,Ke.z+dt.d[1])];return}if(Ee.pointerType==="touch")return;let Se=l.height(Ke.x),at=Ke.z>Se;de!==null&&at!==de&&l.splash(Ke.x,at?.5:-.5,.05),de=at,e.style.cursor=Le(Ke)?"grab":at?"":"pointer",!at&&!Le(Ke)?l.look=[Ke.x,Ke.z]:l.look=null}),e.addEventListener("pointerleave",()=>{l.look=null,de=null}),e.addEventListener("touchstart",Ee=>{Le(Ie(Ee.touches[0]))&&Ee.preventDefault()},{passive:!1}),e.addEventListener("pointerdown",Ee=>{let Ke=Ie(Ee);if(!(Ee.button||!Ke))if(Le(Ke)){zt();let Se=new V(Ke.x,0,Ke.z),at=c.g.worldToLocal(Se.clone()).toArray().map(tt=>Wa.clamp(tt,-.2,.2)),Ye=l.point(at);dt={d:[Ye[0]-Ke.x,Ye[2]-Ke.z]},l.look=null,l.drag={local:at,target:Ye},e.style.cursor="grabbing";try{e.setPointerCapture(Ee.pointerId)}catch{}}else dt=null}),e.addEventListener("click",Ee=>{let Ke=Ie(Ee);ne||!Ke||Le(Ke)||Ke.z>l.height(Ke.x)+.05||(zt(),l.drop(Ke.x,Ke.z))});let ne=!1,ge=()=>{ne=!!dt,setTimeout(()=>{ne=!1},50),dt&&(l.goal=[l.p[0],l.p[2]]),dt=null,l.drag=null,e.style.cursor=""};e.addEventListener("pointerup",ge),e.addEventListener("pointercancel",ge);let Ae=0,Fe=0,$e=0,Qe=!1,yt=!1,bt=matchMedia("(prefers-reduced-motion: reduce)").matches,Mt=Ee=>{Ae=requestAnimationFrame(Mt);let Ke=Math.min(.05,(Ee-Fe)/1e3||.016);for(Fe=Ee,$e+=Ke;$e>=l.dt;)l.step(),$e-=l.dt;Pe(Ke)},K=()=>{let Ee=Qe&&!document.hidden&&!bt;Ee&&!Ae?(Fe=performance.now(),Ae=requestAnimationFrame(Mt)):!Ee&&Ae&&(cancelAnimationFrame(Ae),Ae=0)},zt=()=>{bt=!1,K()};return new IntersectionObserver(([Ee])=>{Qe=Ee.isIntersecting,K(),Qe&&!yt&&!bt&&Ee.intersectionRatio>.7&&(yt=!0,setTimeout(()=>{!l.ball&&!l.drag&&l.drop(l.p[0]-Math.min(1.5,l.span*.8),-.6)},1600))},{threshold:[.05,.75]}).observe(e),document.addEventListener("visibilitychange",K),Pe(.016),s.dataset.ready="",{sim:l,draw:Pe}}var dT={observe:s=>s.drag?"Following your hand":s.done?"Done. Try moving a block":"Looking for the next block",reach:(s,e)=>`Reaching for ${e}`,grasp:(s,e)=>`Grasping ${e}`,carry:(s,e)=>s.job.parked?`Moving ${e} out of the way`:`Placing ${e}`,release:(s,e)=>s.job.parked?`Moving ${e} out of the way`:`Placing ${e}`,recover:()=>"Lost the block, trying again"},fT,Vh=s=>fT??=Ip({locateFile:e=>e.endsWith(".wasm")?`${s}mujoco.wasm`:e});function M5(s,{base:e="./",...t}={}){let n=s.dataset.robot??"franka";return n==="sketch"?T_(s,e):n==="rov"?z_(s):n==="push"?P_(s,Vh(e),e):n==="pair"?k_(s,Vh(e),e):n==="sort"||n==="stack"?G_(s,{base:e,word:"012",mini:!0,desk:n==="stack"?s.closest(".demo"):null}):n==="franka"?G_(s,{base:e,...t}):S_(s,n,Vh(e),e)}function pT(s,e,t,n){let i=[...s.querySelectorAll("[data-task]")],r=Object.fromEntries([...s.querySelectorAll("[data-step]")].map(g=>[g.dataset.step,g])),a=null,l=0,c=0,u=0,d=!1,f=g=>{e.task(i[g].dataset.task),i.forEach((_,w)=>_.setAttribute("aria-pressed",w===g)),u=g,c=0};i.forEach((g,_)=>g.addEventListener("click",()=>{d=!0,f(_),n()})),f(0);let m=()=>({reach:e.t<.35?"plan":"pick",grasp:"pick",carry:"place",release:"place",recover:"look"})[e.state]??(e.done||e.job?"check":"look");return g=>{let _=m();d||=!!e.drag,c=e.done&&!e.drag?c||g:0,_!==a&&g-l>240&&(r[a]?.removeAttribute("aria-current"),r[_]?.setAttribute("aria-current","step"),a=_,l=g,s.style.setProperty("--block",e.job&&(_==="pick"||_==="place")?t[e.job.block]:"transparent")),c&&!d&&g-c>4500&&f((u+1)%i.length)}}async function G_(s,{word:e="YINUO",base:t,mini:n=!1,desk:i=null}){let r=s.querySelector("canvas"),a=s.querySelector("[data-status]"),l=s.querySelector("[data-shuffle]"),c=n||matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency??8)<=4,u=new ts(r,{lite:c});n&&(u.colors=["#1267dc","#f0701a","#22a7c9"],u.shot={at:[.28,0,.27],az:.34,el:.46,h:1.02,w:1});let d=e_(await Vh(t),[...e]);await u.load(`${t}panda.glb`,d);let f=i&&pT(i,d,u.colors,()=>ie()),m=Math.min(devicePixelRatio,c&&!n?1.5:2),g=()=>{let X=r.getBoundingClientRect();X.width&&u.resize(X.width,X.height,m)};new ResizeObserver(()=>{g(),u.draw(0,null)}).observe(r),g();let _=null,w=null,v=null,y=X=>{let j=r.getBoundingClientRect();return[(X.clientX-j.left)/j.width*2-1,1-(X.clientY-j.top)/j.height*2]},E=new V(0,0,1),R=()=>{if(!(!w||!v)){if(w.kind==="block"){w.h+=(.12-w.h)*.16;let X=u.onPlane(...v,E,new V(0,0,w.h));if(!X)return;let j=Math.hypot(X.x,X.y),ce=Math.min(1,.72/j)*Math.max(1,.35/j);d.drag.target=[Math.min(.66,Math.max(.24,X.x*ce)),Math.max(-.48,Math.min(.48,X.y*ce)),w.h]}else if(w.kind==="arm"){let X=u.onPlane(...v,w.normal,w.through);X&&(d.drag.target=X.toArray())}}},M=X=>{let j=v=y(X),ce=u.pick(...j);if(ce?.block!=null)w={kind:"block",h:d.blocks[ce.block].p[2]},d.drag={block:ce.block,target:[...d.blocks[ce.block].p]};else if(ce?.body!=null&&ce.body>d.armBody){let ae=3*ce.body,fe=9*ce.body,{xpos:q,xmat:pe}=d.data,Te=ce.point.toArray().map((te,xe)=>te-q[ae+xe]);w={kind:"arm",normal:u.camera.getWorldDirection(new V),through:ce.point.clone()},d.drag={body:ce.body,local:[0,1,2].map(te=>pe[fe+te]*Te[0]+pe[fe+3+te]*Te[1]+pe[fe+6+te]*Te[2]),target:ce.point.toArray()}}else n?w={kind:"tap",x:X.clientX,y:X.clientY}:w={kind:"orbit",x:X.clientX,y:X.clientY,az:u.orbit.taz,el:u.orbit.tel};return R(),w.kind};r.addEventListener("pointerdown",X=>{if(!X.button){if(M(X)==="orbit"&&X.pointerType==="touch"){w=null;return}try{r.setPointerCapture(X.pointerId)}catch{}w.kind!=="tap"&&(r.style.cursor="grabbing"),ie()}}),r.addEventListener("touchstart",X=>{let j=X.touches[0];u.pick(...y(j))&&X.preventDefault()},{passive:!1}),r.addEventListener("pointermove",X=>{if(v=y(X),w?.kind==="orbit")u.orbit.taz=Math.max(-.75,Math.min(1.05,w.az-(X.clientX-w.x)*.005)),u.orbit.tel=Math.max(.2,Math.min(1.05,w.el+(X.clientY-w.y)*.004));else if(!w){let j=u.pick(...v);_=j?.block??null,r.style.cursor=j&&(j.block!=null||j.body>d.armBody)?"grab":n?"pointer":"",d.gaze=v}});let I=()=>{w=null,d.drag=null,r.style.cursor=""};r.addEventListener("pointerup",X=>{w?.kind==="tap"&&Math.hypot(X.clientX-w.x,X.clientY-w.y)<8&&d.scatter(),I()}),r.addEventListener("pointercancel",I),r.addEventListener("pointerleave",()=>{w||(_=null,d.gaze=null)}),l?.addEventListener("click",()=>{d.scatter(),ie()});let C=0,S=0,T=0,z=!1,k=0,G="",O=matchMedia("(prefers-reduced-motion: reduce)").matches,W=X=>{C=requestAnimationFrame(W);let j=Math.min(.05,(X-S)/1e3||.016);for(S=X,T+=j,R();T>=.002;)d.step(),T-=.002;u.sync(d),u.draw(j,w?.kind==="block"?d.drag?.block:_),f?.(X),k=j>.045?k+1:Math.max(0,k-.5),k>40&&m>1&&(m=Math.max(1,m-.5),k=0,g());let ce=d.drag?.body!=null?"Going along with your push":dT[d.state](d,d.letters[d.job?.block]);a&&ce!==G&&(a.textContent=G=ce)},Q=()=>{let X=z&&!document.hidden&&!O;X&&!C?(S=performance.now(),C=requestAnimationFrame(W)):!X&&C&&(cancelAnimationFrame(C),C=0)},ie=()=>{O=!1,Q()};return new IntersectionObserver(([X])=>{z=X.isIntersecting,Q()},{threshold:.05}).observe(r),document.addEventListener("visibilitychange",Q),u.draw(0,null),s.dataset.ready="",{sim:d,view:u}}export{M5 as mount};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
