var h1=(async function(r={}){var e,t=r,n=typeof window=="object",i=typeof WorkerGlobalScope<"u",s=typeof process=="object"&&process.versions?.node&&process.type!="renderer",a=!n&&!s&&!i;if(s){let{createRequire:o}=await import("module");var l=o(import.meta.url)}var h=[],u="./this.program",d=(o,c)=>{throw c},p=import.meta.url,m="";function _(o){return t.locateFile?t.locateFile(o,m):m+o}var b,M;if(s){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var y=process.versions.node,v=y.split(".").slice(0,3);if(v=v[0]*1e4+v[1]*100+v[2].split("-")[0]*1,v<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+y+")");var T=l("fs");p.startsWith("file:")&&(m=l("path").dirname(l("url").fileURLToPath(p))+"/"),M=c=>{c=z(c)?new URL(c):c;var f=T.readFileSync(c);return E(Buffer.isBuffer(f)),f},b=async(c,f=!0)=>{c=z(c)?new URL(c):c;var g=T.readFileSync(c,f?void 0:"utf8");return E(f?Buffer.isBuffer(g):typeof g=="string"),g},process.argv.length>1&&(u=process.argv[1].replace(/\\/g,"/")),h=process.argv.slice(2),d=(c,f)=>{throw process.exitCode=c,f}}else if(a){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||i){try{m=new URL(".",p).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");i&&(M=o=>{var c=new XMLHttpRequest;return c.open("GET",o,!1),c.responseType="arraybuffer",c.send(null),new Uint8Array(c.response)}),b=async o=>{if(z(o))return new Promise((f,g)=>{var x=new XMLHttpRequest;x.open("GET",o,!0),x.responseType="arraybuffer",x.onload=()=>{if(x.status==200||x.status==0&&x.response){f(x.response);return}g(x.status)},x.onerror=g,x.send(null)});var c=await fetch(o,{credentials:"same-origin"});if(c.ok)return c.arrayBuffer();throw new Error(c.status+" : "+c.url)}}else throw new Error("environment detection error");var P=console.log.bind(console),A=console.error.bind(console);E(!a,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var N;typeof WebAssembly!="object"&&A("no native wasm support detected");var I=!1,S;function E(o,c){o||Te("Assertion failed"+(c?": "+c:""))}var z=o=>o.startsWith("file://");function k(){var o=Gh();E((o&3)==0),o==0&&(o+=4),Fe[o>>2]=34821223,Fe[o+4>>2]=2310721022,Fe[0]=1668509029}function V(){if(!I){var o=Gh();o==0&&(o+=4);var c=Fe[o>>2],f=Fe[o+4>>2];(c!=34821223||f!=2310721022)&&Te(`Stack overflow! Stack cookie has been overwritten at ${ye(o)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${ye(f)} ${ye(c)}`),Fe[0]!=1668509029&&Te("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class B extends Error{}class j extends B{}class ee extends B{constructor(c){super(c),this.excPtr=c;let f=Xd(c);this.name=f[0],this.message=f[1]}}var re=!0;(()=>{var o=new Int16Array(1),c=new Int8Array(o.buffer);if(o[0]=25459,c[0]!==115||c[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function Z(o){Object.getOwnPropertyDescriptor(t,o)||Object.defineProperty(t,o,{configurable:!0,set(){Te(`Attempt to set \`Module.${o}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function X(o){return()=>E(!1,`call to '${o}' via reference taken before Wasm module initialization`)}function ce(o){Object.getOwnPropertyDescriptor(t,o)&&Te(`\`Module.${o}\` was supplied but \`${o}\` not included in INCOMING_MODULE_JS_API`)}function oe(o){return o==="FS_createPath"||o==="FS_createDataFile"||o==="FS_createPreloadedFile"||o==="FS_unlink"||o==="addRunDependency"||o==="FS_createLazyFile"||o==="FS_createDevice"||o==="removeRunDependency"}function ge(o,c){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,o)&&Object.defineProperty(globalThis,o,{configurable:!0,get(){c()}})}function Ee(o,c){ge(o,()=>{Be(`\`${o}\` is not longer defined by emscripten. ${c}`)})}Ee("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),Ee("asm","Please use wasmExports instead");function Ve(o){ge(o,()=>{var c=`\`${o}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,f=o;f.startsWith("_")||(f="$"+o),c+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${f}')`,oe(o)&&(c+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Be(c)}),De(o)}function De(o){Object.getOwnPropertyDescriptor(t,o)||Object.defineProperty(t,o,{configurable:!0,get(){var c=`'${o}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;oe(o)&&(c+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Te(c)}})}var se,Me,Ne,We,Pe,Xe,wt,ve,Fe,_t,K,he,_e,Ie=!1;function Ce(){var o=Ne.buffer;We=new Int8Array(o),Xe=new Int16Array(o),Pe=new Uint8Array(o),wt=new Uint16Array(o),ve=new Int32Array(o),Fe=new Uint32Array(o),_t=new Float32Array(o),K=new Float64Array(o),he=new BigInt64Array(o),_e=new BigUint64Array(o)}E(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function ot(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)G(t.preRun.shift());Z("preRun"),de($e)}function Ye(){E(!Ie),Ie=!0,V(),!t.noFSInit&&!R.initialized&&R.init(),ae.init(),Dr.__wasm_call_ctors(),R.ignorePermissions=!1}function gt(){if(V(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Oe(t.postRun.shift());Z("postRun"),de(fe)}var mt=0,At=null,W={},Wt=null;function bt(o){mt++,t.monitorRunDependencies?.(mt),o?(E(!W[o]),W[o]=1,Wt===null&&typeof setInterval<"u"&&(Wt=setInterval(()=>{if(I){clearInterval(Wt),Wt=null;return}var c=!1;for(var f in W)c||(c=!0,A("still waiting on run dependencies:")),A(`dependency: ${f}`);c&&A("(end of list)")},1e4))):A("warning: run dependency added without ID")}function kt(o){if(mt--,t.monitorRunDependencies?.(mt),o?(E(W[o]),delete W[o]):A("warning: run dependency removed without ID"),mt==0&&(Wt!==null&&(clearInterval(Wt),Wt=null),At)){var c=At;At=null,c()}}function Te(o){t.onAbort?.(o),o="Aborted("+o+")",A(o),I=!0;var c=new WebAssembly.RuntimeError(o);throw Me?.(c),c}function Ct(o,c){return(...f)=>{E(Ie,`native function \`${o}\` called before runtime initialization`);var g=Dr[o];return E(g,`exported native function \`${o}\` not found`),E(f.length<=c,`native function \`${o}\` called with ${f.length} args but expects ${c}`),g(...f)}}var tt;function ut(){return t.locateFile?_("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function U(o){if(o==tt&&N)return new Uint8Array(N);if(M)return M(o);throw"both async and sync fetching of the wasm failed"}async function F(o){if(!N)try{var c=await b(o);return new Uint8Array(c)}catch{}return U(o)}async function ie(o,c){try{var f=await F(o),g=await WebAssembly.instantiate(f,c);return g}catch(x){A(`failed to asynchronously prepare wasm: ${x}`),z(tt)&&A(`warning: Loading from a file URI (${tt}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),Te(x)}}async function we(o,c,f){if(!o&&typeof WebAssembly.instantiateStreaming=="function"&&!z(c)&&!s)try{var g=fetch(c,{credentials:"same-origin"}),x=await WebAssembly.instantiateStreaming(g,f);return x}catch(w){A(`wasm streaming compile failed: ${w}`),A("falling back to ArrayBuffer instantiation")}return ie(c,f)}function be(){return{env:af,wasi_snapshot_preview1:af}}async function ke(){function o(C,L){return Dr=C.exports,Ne=Dr.memory,E(Ne,"memory not found in wasm exports"),Ce(),ac=Dr.__indirect_function_table,E(ac,"table not found in wasm exports"),fb(Dr),kt("wasm-instantiate"),Dr}bt("wasm-instantiate");var c=t;function f(C){return E(t===c,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),c=null,o(C.instance)}var g=be();if(t.instantiateWasm)return new Promise((C,L)=>{try{t.instantiateWasm(g,(O,Y)=>{C(o(O,Y))})}catch(O){A(`Module.instantiateWasm callback failed with error: ${O}`),L(O)}});tt??=ut();var x=await we(N,tt,g),w=f(x);return w}class ze{name="ExitStatus";constructor(c){this.message=`Program terminated with exit(${c})`,this.status=c}}var de=o=>{for(;o.length>0;)o.shift()(t)},fe=[],Oe=o=>fe.push(o),$e=[],G=o=>$e.push(o),ue=!0,ye=o=>(E(typeof o=="number"),o>>>=0,"0x"+o.toString(16).padStart(8,"0")),J=o=>Qd(o),Q=()=>tf(),Be=o=>{Be.shown||={},Be.shown[o]||(Be.shown[o]=1,s&&(o="warning: "+o),A(o))},st=typeof TextDecoder<"u"?new TextDecoder:void 0,xe=(o,c=0,f=NaN)=>{for(var g=c+f,x=c;o[x]&&!(x>=g);)++x;if(x-c>16&&o.buffer&&st)return st.decode(o.subarray(c,x));for(var w="";c<x;){var C=o[c++];if(!(C&128)){w+=String.fromCharCode(C);continue}var L=o[c++]&63;if((C&224)==192){w+=String.fromCharCode((C&31)<<6|L);continue}var O=o[c++]&63;if((C&240)==224?C=(C&15)<<12|L<<6|O:((C&248)!=240&&Be("Invalid UTF-8 leading byte "+ye(C)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),C=(C&7)<<18|L<<12|O<<6|o[c++]&63),C<65536)w+=String.fromCharCode(C);else{var Y=C-65536;w+=String.fromCharCode(55296|Y>>10,56320|Y&1023)}}return w},ct=(o,c)=>(E(typeof o=="number",`UTF8ToString expects a number (got ${typeof o})`),o?xe(Pe,o,c):""),Qe=(o,c,f,g)=>Te(`Assertion failed: ${ct(o)}, at: `+[c?ct(c):"unknown filename",f,g?ct(g):"unknown function"]),Ue=[],pt=0,en=o=>{var c=new ls(o);return c.get_caught()||(c.set_caught(!0),pt--),c.set_rethrown(!1),Ue.push(c),dc(o),sf(o)},On=()=>{if(!Ue.length)return 0;var o=Ue[Ue.length-1];return dc(o.excPtr),o.excPtr},jn=0,pa=()=>{Ae(0,0),E(Ue.length>0);var o=Ue.pop();Hh(o.excPtr),jn=0};class ls{constructor(c){this.excPtr=c,this.ptr=c-24}set_type(c){Fe[this.ptr+4>>2]=c}get_type(){return Fe[this.ptr+4>>2]}set_destructor(c){Fe[this.ptr+8>>2]=c}get_destructor(){return Fe[this.ptr+8>>2]}set_caught(c){c=c?1:0,We[this.ptr+12]=c}get_caught(){return We[this.ptr+12]!=0}set_rethrown(c){c=c?1:0,We[this.ptr+13]=c}get_rethrown(){return We[this.ptr+13]!=0}init(c,f){this.set_adjusted_ptr(0),this.set_type(c),this.set_destructor(f)}set_adjusted_ptr(c){Fe[this.ptr+16>>2]=c}get_adjusted_ptr(){return Fe[this.ptr+16>>2]}}var Cr=o=>Jd(o),hs=o=>{var c=jn?.excPtr;if(!c)return Cr(0),0;var f=new ls(c);f.set_adjusted_ptr(c);var g=f.get_type();if(!g)return Cr(0),c;for(var x of o){if(x===0||x===g)break;var w=f.ptr+16;if(rf(x,g,w))return Cr(x),c}return Cr(g),c},zi=()=>hs([]),ma=o=>hs([o]),Ko=(o,c)=>hs([o,c]),ga=()=>{var o=Ue.pop();o||Te("no exception to throw");var c=o.excPtr;throw o.get_rethrown()||(Ue.push(o),o.set_rethrown(!0),o.set_caught(!1),pt++),jn=new ee(c),jn},us=o=>{if(o){var c=new ls(o);Ue.push(c),c.set_rethrown(!0),ga()}},$o=(o,c,f)=>{var g=new ls(o);throw g.init(c,f),jn=new ee(o),pt++,jn},Yo=()=>pt,Pr=o=>{throw jn||(jn=new ee(o)),jn},zt={isAbs:o=>o.charAt(0)==="/",splitPath:o=>{var c=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return c.exec(o).slice(1)},normalizeArray:(o,c)=>{for(var f=0,g=o.length-1;g>=0;g--){var x=o[g];x==="."?o.splice(g,1):x===".."?(o.splice(g,1),f++):f&&(o.splice(g,1),f--)}if(c)for(;f;f--)o.unshift("..");return o},normalize:o=>{var c=zt.isAbs(o),f=o.slice(-1)==="/";return o=zt.normalizeArray(o.split("/").filter(g=>!!g),!c).join("/"),!o&&!c&&(o="."),o&&f&&(o+="/"),(c?"/":"")+o},dirname:o=>{var c=zt.splitPath(o),f=c[0],g=c[1];return!f&&!g?".":(g&&(g=g.slice(0,-1)),f+g)},basename:o=>o&&o.match(/([^\/]+|\/)\/*$/)[1],join:(...o)=>zt.normalize(o.join("/")),join2:(o,c)=>zt.normalize(o+"/"+c)},Jo=()=>{if(s){var o=l("crypto");return c=>o.randomFillSync(c)}return c=>crypto.getRandomValues(c)},_a=o=>{(_a=Jo())(o)},hr={resolve:(...o)=>{for(var c="",f=!1,g=o.length-1;g>=-1&&!f;g--){var x=g>=0?o[g]:R.cwd();if(typeof x!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!x)return"";c=x+"/"+c,f=zt.isAbs(x)}return c=zt.normalizeArray(c.split("/").filter(w=>!!w),!f).join("/"),(f?"/":"")+c||"."},relative:(o,c)=>{o=hr.resolve(o).slice(1),c=hr.resolve(c).slice(1);function f(Y){for(var te=0;te<Y.length&&Y[te]==="";te++);for(var le=Y.length-1;le>=0&&Y[le]==="";le--);return te>le?[]:Y.slice(te,le-te+1)}for(var g=f(o.split("/")),x=f(c.split("/")),w=Math.min(g.length,x.length),C=w,L=0;L<w;L++)if(g[L]!==x[L]){C=L;break}for(var O=[],L=C;L<g.length;L++)O.push("..");return O=O.concat(x.slice(C)),O.join("/")}},ba=[],ur=o=>{for(var c=0,f=0;f<o.length;++f){var g=o.charCodeAt(f);g<=127?c++:g<=2047?c+=2:g>=55296&&g<=57343?(c+=4,++f):c+=3}return c},va=(o,c,f,g)=>{if(E(typeof o=="string",`stringToUTF8Array expects a string (got ${typeof o})`),!(g>0))return 0;for(var x=f,w=f+g-1,C=0;C<o.length;++C){var L=o.codePointAt(C);if(L<=127){if(f>=w)break;c[f++]=L}else if(L<=2047){if(f+1>=w)break;c[f++]=192|L>>6,c[f++]=128|L&63}else if(L<=65535){if(f+2>=w)break;c[f++]=224|L>>12,c[f++]=128|L>>6&63,c[f++]=128|L&63}else{if(f+3>=w)break;L>1114111&&Be("Invalid Unicode code point "+ye(L)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),c[f++]=240|L>>18,c[f++]=128|L>>12&63,c[f++]=128|L>>6&63,c[f++]=128|L&63,C++}}return c[f]=0,f-x},D=(o,c,f)=>{var g=f>0?f:ur(o)+1,x=new Array(g),w=va(o,x,0,x.length);return c&&(x.length=w),x},q=()=>{if(!ba.length){var o=null;if(s){var c=256,f=Buffer.alloc(c),g=0,x=process.stdin.fd;try{g=T.readSync(x,f,0,c)}catch(w){if(w.toString().includes("EOF"))g=0;else throw w}g>0&&(o=f.slice(0,g).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(o=window.prompt("Input: "),o!==null&&(o+=`
`));if(!o)return null;ba=D(o,!0)}return ba.shift()},ae={ttys:[],init(){},shutdown(){},register(o,c){ae.ttys[o]={input:[],output:[],ops:c},R.registerDevice(o,ae.stream_ops)},stream_ops:{open(o){var c=ae.ttys[o.node.rdev];if(!c)throw new R.ErrnoError(43);o.tty=c,o.seekable=!1},close(o){o.tty.ops.fsync(o.tty)},fsync(o){o.tty.ops.fsync(o.tty)},read(o,c,f,g,x){if(!o.tty||!o.tty.ops.get_char)throw new R.ErrnoError(60);for(var w=0,C=0;C<g;C++){var L;try{L=o.tty.ops.get_char(o.tty)}catch{throw new R.ErrnoError(29)}if(L===void 0&&w===0)throw new R.ErrnoError(6);if(L==null)break;w++,c[f+C]=L}return w&&(o.node.atime=Date.now()),w},write(o,c,f,g,x){if(!o.tty||!o.tty.ops.put_char)throw new R.ErrnoError(60);try{for(var w=0;w<g;w++)o.tty.ops.put_char(o.tty,c[f+w])}catch{throw new R.ErrnoError(29)}return g&&(o.node.mtime=o.node.ctime=Date.now()),w}},default_tty_ops:{get_char(o){return q()},put_char(o,c){c===null||c===10?(P(xe(o.output)),o.output=[]):c!=0&&o.output.push(c)},fsync(o){o.output?.length>0&&(P(xe(o.output)),o.output=[])},ioctl_tcgets(o){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(o,c,f){return 0},ioctl_tiocgwinsz(o){return[24,80]}},default_tty1_ops:{put_char(o,c){c===null||c===10?(A(xe(o.output)),o.output=[]):c!=0&&o.output.push(c)},fsync(o){o.output?.length>0&&(A(xe(o.output)),o.output=[])}}},ne=o=>{Te("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},$={ops_table:null,mount(o){return $.createNode(null,"/",16895,0)},createNode(o,c,f,g){if(R.isBlkdev(f)||R.isFIFO(f))throw new R.ErrnoError(63);$.ops_table||={dir:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr,lookup:$.node_ops.lookup,mknod:$.node_ops.mknod,rename:$.node_ops.rename,unlink:$.node_ops.unlink,rmdir:$.node_ops.rmdir,readdir:$.node_ops.readdir,symlink:$.node_ops.symlink},stream:{llseek:$.stream_ops.llseek}},file:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr},stream:{llseek:$.stream_ops.llseek,read:$.stream_ops.read,write:$.stream_ops.write,mmap:$.stream_ops.mmap,msync:$.stream_ops.msync}},link:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr,readlink:$.node_ops.readlink},stream:{}},chrdev:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr},stream:R.chrdev_stream_ops}};var x=R.createNode(o,c,f,g);return R.isDir(x.mode)?(x.node_ops=$.ops_table.dir.node,x.stream_ops=$.ops_table.dir.stream,x.contents={}):R.isFile(x.mode)?(x.node_ops=$.ops_table.file.node,x.stream_ops=$.ops_table.file.stream,x.usedBytes=0,x.contents=null):R.isLink(x.mode)?(x.node_ops=$.ops_table.link.node,x.stream_ops=$.ops_table.link.stream):R.isChrdev(x.mode)&&(x.node_ops=$.ops_table.chrdev.node,x.stream_ops=$.ops_table.chrdev.stream),x.atime=x.mtime=x.ctime=Date.now(),o&&(o.contents[c]=x,o.atime=o.mtime=o.ctime=x.atime),x},getFileDataAsTypedArray(o){return o.contents?o.contents.subarray?o.contents.subarray(0,o.usedBytes):new Uint8Array(o.contents):new Uint8Array(0)},expandFileStorage(o,c){var f=o.contents?o.contents.length:0;if(!(f>=c)){var g=1024*1024;c=Math.max(c,f*(f<g?2:1.125)>>>0),f!=0&&(c=Math.max(c,256));var x=o.contents;o.contents=new Uint8Array(c),o.usedBytes>0&&o.contents.set(x.subarray(0,o.usedBytes),0)}},resizeFileStorage(o,c){if(o.usedBytes!=c)if(c==0)o.contents=null,o.usedBytes=0;else{var f=o.contents;o.contents=new Uint8Array(c),f&&o.contents.set(f.subarray(0,Math.min(c,o.usedBytes))),o.usedBytes=c}},node_ops:{getattr(o){var c={};return c.dev=R.isChrdev(o.mode)?o.id:1,c.ino=o.id,c.mode=o.mode,c.nlink=1,c.uid=0,c.gid=0,c.rdev=o.rdev,R.isDir(o.mode)?c.size=4096:R.isFile(o.mode)?c.size=o.usedBytes:R.isLink(o.mode)?c.size=o.link.length:c.size=0,c.atime=new Date(o.atime),c.mtime=new Date(o.mtime),c.ctime=new Date(o.ctime),c.blksize=4096,c.blocks=Math.ceil(c.size/c.blksize),c},setattr(o,c){for(let f of["mode","atime","mtime","ctime"])c[f]!=null&&(o[f]=c[f]);c.size!==void 0&&$.resizeFileStorage(o,c.size)},lookup(o,c){throw new R.ErrnoError(44)},mknod(o,c,f,g){return $.createNode(o,c,f,g)},rename(o,c,f){var g;try{g=R.lookupNode(c,f)}catch{}if(g){if(R.isDir(o.mode))for(var x in g.contents)throw new R.ErrnoError(55);R.hashRemoveNode(g)}delete o.parent.contents[o.name],c.contents[f]=o,o.name=f,c.ctime=c.mtime=o.parent.ctime=o.parent.mtime=Date.now()},unlink(o,c){delete o.contents[c],o.ctime=o.mtime=Date.now()},rmdir(o,c){var f=R.lookupNode(o,c);for(var g in f.contents)throw new R.ErrnoError(55);delete o.contents[c],o.ctime=o.mtime=Date.now()},readdir(o){return[".","..",...Object.keys(o.contents)]},symlink(o,c,f){var g=$.createNode(o,c,41471,0);return g.link=f,g},readlink(o){if(!R.isLink(o.mode))throw new R.ErrnoError(28);return o.link}},stream_ops:{read(o,c,f,g,x){var w=o.node.contents;if(x>=o.node.usedBytes)return 0;var C=Math.min(o.node.usedBytes-x,g);if(E(C>=0),C>8&&w.subarray)c.set(w.subarray(x,x+C),f);else for(var L=0;L<C;L++)c[f+L]=w[x+L];return C},write(o,c,f,g,x,w){if(E(!(c instanceof ArrayBuffer)),c.buffer===We.buffer&&(w=!1),!g)return 0;var C=o.node;if(C.mtime=C.ctime=Date.now(),c.subarray&&(!C.contents||C.contents.subarray)){if(w)return E(x===0,"canOwn must imply no weird position inside the file"),C.contents=c.subarray(f,f+g),C.usedBytes=g,g;if(C.usedBytes===0&&x===0)return C.contents=c.slice(f,f+g),C.usedBytes=g,g;if(x+g<=C.usedBytes)return C.contents.set(c.subarray(f,f+g),x),g}if($.expandFileStorage(C,x+g),C.contents.subarray&&c.subarray)C.contents.set(c.subarray(f,f+g),x);else for(var L=0;L<g;L++)C.contents[x+L]=c[f+L];return C.usedBytes=Math.max(C.usedBytes,x+g),g},llseek(o,c,f){var g=c;if(f===1?g+=o.position:f===2&&R.isFile(o.node.mode)&&(g+=o.node.usedBytes),g<0)throw new R.ErrnoError(28);return g},mmap(o,c,f,g,x){if(!R.isFile(o.node.mode))throw new R.ErrnoError(43);var w,C,L=o.node.contents;if(!(x&2)&&L&&L.buffer===We.buffer)C=!1,w=L.byteOffset;else{if(C=!0,w=ne(c),!w)throw new R.ErrnoError(48);L&&((f>0||f+c<L.length)&&(L.subarray?L=L.subarray(f,f+c):L=Array.prototype.slice.call(L,f,f+c)),We.set(L,w))}return{ptr:w,allocated:C}},msync(o,c,f,g,x){return $.stream_ops.write(o,c,0,g,f,!1),0}}},Ge=async o=>{var c=await b(o);return E(c,`Loading data file "${o}" failed (no arrayBuffer).`),new Uint8Array(c)},Je=(...o)=>R.createDataFile(...o),He=o=>{for(var c=o;;){if(!W[o])return o;o=c+Math.random()}},qe=[],nt=(o,c,f,g)=>{typeof Browser<"u"&&Browser.init();var x=!1;return qe.forEach(w=>{x||w.canHandle(c)&&(w.handle(o,c,f,g),x=!0)}),x},lt=(o,c,f,g,x,w,C,L,O,Y)=>{var te=c?hr.resolve(zt.join2(o,c)):o,le=He(`cp ${te}`);function pe(me){function Se(it){Y?.(),L||Je(o,c,it,g,x,O),w?.(),kt(le)}nt(me,te,Se,()=>{C?.(),kt(le)})||Se(me)}bt(le),typeof f=="string"?Ge(f).then(pe,C):pe(f)},Rt=o=>{var c={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},f=c[o];if(typeof f>"u")throw new Error(`Unknown file open mode: ${o}`);return f},Ze=(o,c)=>{var f=0;return o&&(f|=365),c&&(f|=146),f},xt=o=>ct(Yd(o)),$t={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},R={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(o){super(Ie?xt(o):""),this.errno=o;for(var c in $t)if($t[c]===o){this.code=c;break}}},FSStream:class{shared={};get object(){return this.node}set object(o){this.node=o}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(o){this.shared.flags=o}get position(){return this.shared.position}set position(o){this.shared.position=o}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(o,c,f,g){o||(o=this),this.parent=o,this.mount=o.mount,this.id=R.nextInode++,this.name=c,this.mode=f,this.rdev=g,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(o){o?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(o){o?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return R.isDir(this.mode)}get isDevice(){return R.isChrdev(this.mode)}},lookupPath(o,c={}){if(!o)throw new R.ErrnoError(44);c.follow_mount??=!0,zt.isAbs(o)||(o=R.cwd()+"/"+o);e:for(var f=0;f<40;f++){for(var g=o.split("/").filter(Y=>!!Y),x=R.root,w="/",C=0;C<g.length;C++){var L=C===g.length-1;if(L&&c.parent)break;if(g[C]!=="."){if(g[C]===".."){if(w=zt.dirname(w),R.isRoot(x)){o=w+"/"+g.slice(C+1).join("/");continue e}else x=x.parent;continue}w=zt.join2(w,g[C]);try{x=R.lookupNode(x,g[C])}catch(Y){if(Y?.errno===44&&L&&c.noent_okay)return{path:w};throw Y}if(R.isMountpoint(x)&&(!L||c.follow_mount)&&(x=x.mounted.root),R.isLink(x.mode)&&(!L||c.follow)){if(!x.node_ops.readlink)throw new R.ErrnoError(52);var O=x.node_ops.readlink(x);zt.isAbs(O)||(O=zt.dirname(w)+"/"+O),o=O+"/"+g.slice(C+1).join("/");continue e}}}return{path:w,node:x}}throw new R.ErrnoError(32)},getPath(o){for(var c;;){if(R.isRoot(o)){var f=o.mount.mountpoint;return c?f[f.length-1]!=="/"?`${f}/${c}`:f+c:f}c=c?`${o.name}/${c}`:o.name,o=o.parent}},hashName(o,c){for(var f=0,g=0;g<c.length;g++)f=(f<<5)-f+c.charCodeAt(g)|0;return(o+f>>>0)%R.nameTable.length},hashAddNode(o){var c=R.hashName(o.parent.id,o.name);o.name_next=R.nameTable[c],R.nameTable[c]=o},hashRemoveNode(o){var c=R.hashName(o.parent.id,o.name);if(R.nameTable[c]===o)R.nameTable[c]=o.name_next;else for(var f=R.nameTable[c];f;){if(f.name_next===o){f.name_next=o.name_next;break}f=f.name_next}},lookupNode(o,c){var f=R.mayLookup(o);if(f)throw new R.ErrnoError(f);for(var g=R.hashName(o.id,c),x=R.nameTable[g];x;x=x.name_next){var w=x.name;if(x.parent.id===o.id&&w===c)return x}return R.lookup(o,c)},createNode(o,c,f,g){E(typeof o=="object");var x=new R.FSNode(o,c,f,g);return R.hashAddNode(x),x},destroyNode(o){R.hashRemoveNode(o)},isRoot(o){return o===o.parent},isMountpoint(o){return!!o.mounted},isFile(o){return(o&61440)===32768},isDir(o){return(o&61440)===16384},isLink(o){return(o&61440)===40960},isChrdev(o){return(o&61440)===8192},isBlkdev(o){return(o&61440)===24576},isFIFO(o){return(o&61440)===4096},isSocket(o){return(o&49152)===49152},flagsToPermissionString(o){var c=["r","w","rw"][o&3];return o&512&&(c+="w"),c},nodePermissions(o,c){return R.ignorePermissions?0:c.includes("r")&&!(o.mode&292)||c.includes("w")&&!(o.mode&146)||c.includes("x")&&!(o.mode&73)?2:0},mayLookup(o){if(!R.isDir(o.mode))return 54;var c=R.nodePermissions(o,"x");return c||(o.node_ops.lookup?0:2)},mayCreate(o,c){if(!R.isDir(o.mode))return 54;try{var f=R.lookupNode(o,c);return 20}catch{}return R.nodePermissions(o,"wx")},mayDelete(o,c,f){var g;try{g=R.lookupNode(o,c)}catch(w){return w.errno}var x=R.nodePermissions(o,"wx");if(x)return x;if(f){if(!R.isDir(g.mode))return 54;if(R.isRoot(g)||R.getPath(g)===R.cwd())return 10}else if(R.isDir(g.mode))return 31;return 0},mayOpen(o,c){return o?R.isLink(o.mode)?32:R.isDir(o.mode)&&(R.flagsToPermissionString(c)!=="r"||c&576)?31:R.nodePermissions(o,R.flagsToPermissionString(c)):44},checkOpExists(o,c){if(!o)throw new R.ErrnoError(c);return o},MAX_OPEN_FDS:4096,nextfd(){for(var o=0;o<=R.MAX_OPEN_FDS;o++)if(!R.streams[o])return o;throw new R.ErrnoError(33)},getStreamChecked(o){var c=R.getStream(o);if(!c)throw new R.ErrnoError(8);return c},getStream:o=>R.streams[o],createStream(o,c=-1){return E(c>=-1),o=Object.assign(new R.FSStream,o),c==-1&&(c=R.nextfd()),o.fd=c,R.streams[c]=o,o},closeStream(o){R.streams[o]=null},dupStream(o,c=-1){var f=R.createStream(o,c);return f.stream_ops?.dup?.(f),f},doSetAttr(o,c,f){var g=o?.stream_ops.setattr,x=g?o:c;g??=c.node_ops.setattr,R.checkOpExists(g,63),g(x,f)},chrdev_stream_ops:{open(o){var c=R.getDevice(o.node.rdev);o.stream_ops=c.stream_ops,o.stream_ops.open?.(o)},llseek(){throw new R.ErrnoError(70)}},major:o=>o>>8,minor:o=>o&255,makedev:(o,c)=>o<<8|c,registerDevice(o,c){R.devices[o]={stream_ops:c}},getDevice:o=>R.devices[o],getMounts(o){for(var c=[],f=[o];f.length;){var g=f.pop();c.push(g),f.push(...g.mounts)}return c},syncfs(o,c){typeof o=="function"&&(c=o,o=!1),R.syncFSRequests++,R.syncFSRequests>1&&A(`warning: ${R.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var f=R.getMounts(R.root.mount),g=0;function x(C){return E(R.syncFSRequests>0),R.syncFSRequests--,c(C)}function w(C){if(C)return w.errored?void 0:(w.errored=!0,x(C));++g>=f.length&&x(null)}f.forEach(C=>{if(!C.type.syncfs)return w(null);C.type.syncfs(C,o,w)})},mount(o,c,f){if(typeof o=="string")throw o;var g=f==="/",x=!f,w;if(g&&R.root)throw new R.ErrnoError(10);if(!g&&!x){var C=R.lookupPath(f,{follow_mount:!1});if(f=C.path,w=C.node,R.isMountpoint(w))throw new R.ErrnoError(10);if(!R.isDir(w.mode))throw new R.ErrnoError(54)}var L={type:o,opts:c,mountpoint:f,mounts:[]},O=o.mount(L);return O.mount=L,L.root=O,g?R.root=O:w&&(w.mounted=L,w.mount&&w.mount.mounts.push(L)),O},unmount(o){var c=R.lookupPath(o,{follow_mount:!1});if(!R.isMountpoint(c.node))throw new R.ErrnoError(28);var f=c.node,g=f.mounted,x=R.getMounts(g);Object.keys(R.nameTable).forEach(C=>{for(var L=R.nameTable[C];L;){var O=L.name_next;x.includes(L.mount)&&R.destroyNode(L),L=O}}),f.mounted=null;var w=f.mount.mounts.indexOf(g);E(w!==-1),f.mount.mounts.splice(w,1)},lookup(o,c){return o.node_ops.lookup(o,c)},mknod(o,c,f){var g=R.lookupPath(o,{parent:!0}),x=g.node,w=zt.basename(o);if(!w)throw new R.ErrnoError(28);if(w==="."||w==="..")throw new R.ErrnoError(20);var C=R.mayCreate(x,w);if(C)throw new R.ErrnoError(C);if(!x.node_ops.mknod)throw new R.ErrnoError(63);return x.node_ops.mknod(x,w,c,f)},statfs(o){return R.statfsNode(R.lookupPath(o,{follow:!0}).node)},statfsStream(o){return R.statfsNode(o.node)},statfsNode(o){var c={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:R.nextInode,ffree:R.nextInode-1,fsid:42,flags:2,namelen:255};return o.node_ops.statfs&&Object.assign(c,o.node_ops.statfs(o.mount.opts.root)),c},create(o,c=438){return c&=4095,c|=32768,R.mknod(o,c,0)},mkdir(o,c=511){return c&=1023,c|=16384,R.mknod(o,c,0)},mkdirTree(o,c){var f=o.split("/"),g="";for(var x of f)if(x){(g||zt.isAbs(o))&&(g+="/"),g+=x;try{R.mkdir(g,c)}catch(w){if(w.errno!=20)throw w}}},mkdev(o,c,f){return typeof f>"u"&&(f=c,c=438),c|=8192,R.mknod(o,c,f)},symlink(o,c){if(!hr.resolve(o))throw new R.ErrnoError(44);var f=R.lookupPath(c,{parent:!0}),g=f.node;if(!g)throw new R.ErrnoError(44);var x=zt.basename(c),w=R.mayCreate(g,x);if(w)throw new R.ErrnoError(w);if(!g.node_ops.symlink)throw new R.ErrnoError(63);return g.node_ops.symlink(g,x,o)},rename(o,c){var f=zt.dirname(o),g=zt.dirname(c),x=zt.basename(o),w=zt.basename(c),C,L,O;if(C=R.lookupPath(o,{parent:!0}),L=C.node,C=R.lookupPath(c,{parent:!0}),O=C.node,!L||!O)throw new R.ErrnoError(44);if(L.mount!==O.mount)throw new R.ErrnoError(75);var Y=R.lookupNode(L,x),te=hr.relative(o,g);if(te.charAt(0)!==".")throw new R.ErrnoError(28);if(te=hr.relative(c,f),te.charAt(0)!==".")throw new R.ErrnoError(55);var le;try{le=R.lookupNode(O,w)}catch{}if(Y!==le){var pe=R.isDir(Y.mode),me=R.mayDelete(L,x,pe);if(me)throw new R.ErrnoError(me);if(me=le?R.mayDelete(O,w,pe):R.mayCreate(O,w),me)throw new R.ErrnoError(me);if(!L.node_ops.rename)throw new R.ErrnoError(63);if(R.isMountpoint(Y)||le&&R.isMountpoint(le))throw new R.ErrnoError(10);if(O!==L&&(me=R.nodePermissions(L,"w"),me))throw new R.ErrnoError(me);R.hashRemoveNode(Y);try{L.node_ops.rename(Y,O,w),Y.parent=O}catch(Se){throw Se}finally{R.hashAddNode(Y)}}},rmdir(o){var c=R.lookupPath(o,{parent:!0}),f=c.node,g=zt.basename(o),x=R.lookupNode(f,g),w=R.mayDelete(f,g,!0);if(w)throw new R.ErrnoError(w);if(!f.node_ops.rmdir)throw new R.ErrnoError(63);if(R.isMountpoint(x))throw new R.ErrnoError(10);f.node_ops.rmdir(f,g),R.destroyNode(x)},readdir(o){var c=R.lookupPath(o,{follow:!0}),f=c.node,g=R.checkOpExists(f.node_ops.readdir,54);return g(f)},unlink(o){var c=R.lookupPath(o,{parent:!0}),f=c.node;if(!f)throw new R.ErrnoError(44);var g=zt.basename(o),x=R.lookupNode(f,g),w=R.mayDelete(f,g,!1);if(w)throw new R.ErrnoError(w);if(!f.node_ops.unlink)throw new R.ErrnoError(63);if(R.isMountpoint(x))throw new R.ErrnoError(10);f.node_ops.unlink(f,g),R.destroyNode(x)},readlink(o){var c=R.lookupPath(o),f=c.node;if(!f)throw new R.ErrnoError(44);if(!f.node_ops.readlink)throw new R.ErrnoError(28);return f.node_ops.readlink(f)},stat(o,c){var f=R.lookupPath(o,{follow:!c}),g=f.node,x=R.checkOpExists(g.node_ops.getattr,63);return x(g)},fstat(o){var c=R.getStreamChecked(o),f=c.node,g=c.stream_ops.getattr,x=g?c:f;return g??=f.node_ops.getattr,R.checkOpExists(g,63),g(x)},lstat(o){return R.stat(o,!0)},doChmod(o,c,f,g){R.doSetAttr(o,c,{mode:f&4095|c.mode&-4096,ctime:Date.now(),dontFollow:g})},chmod(o,c,f){var g;if(typeof o=="string"){var x=R.lookupPath(o,{follow:!f});g=x.node}else g=o;R.doChmod(null,g,c,f)},lchmod(o,c){R.chmod(o,c,!0)},fchmod(o,c){var f=R.getStreamChecked(o);R.doChmod(f,f.node,c,!1)},doChown(o,c,f){R.doSetAttr(o,c,{timestamp:Date.now(),dontFollow:f})},chown(o,c,f,g){var x;if(typeof o=="string"){var w=R.lookupPath(o,{follow:!g});x=w.node}else x=o;R.doChown(null,x,g)},lchown(o,c,f){R.chown(o,c,f,!0)},fchown(o,c,f){var g=R.getStreamChecked(o);R.doChown(g,g.node,!1)},doTruncate(o,c,f){if(R.isDir(c.mode))throw new R.ErrnoError(31);if(!R.isFile(c.mode))throw new R.ErrnoError(28);var g=R.nodePermissions(c,"w");if(g)throw new R.ErrnoError(g);R.doSetAttr(o,c,{size:f,timestamp:Date.now()})},truncate(o,c){if(c<0)throw new R.ErrnoError(28);var f;if(typeof o=="string"){var g=R.lookupPath(o,{follow:!0});f=g.node}else f=o;R.doTruncate(null,f,c)},ftruncate(o,c){var f=R.getStreamChecked(o);if(c<0||(f.flags&2097155)===0)throw new R.ErrnoError(28);R.doTruncate(f,f.node,c)},utime(o,c,f){var g=R.lookupPath(o,{follow:!0}),x=g.node,w=R.checkOpExists(x.node_ops.setattr,63);w(x,{atime:c,mtime:f})},open(o,c,f=438){if(o==="")throw new R.ErrnoError(44);c=typeof c=="string"?Rt(c):c,c&64?f=f&4095|32768:f=0;var g,x;if(typeof o=="object")g=o;else{x=o.endsWith("/");var w=R.lookupPath(o,{follow:!(c&131072),noent_okay:!0});g=w.node,o=w.path}var C=!1;if(c&64)if(g){if(c&128)throw new R.ErrnoError(20)}else{if(x)throw new R.ErrnoError(31);g=R.mknod(o,f|511,0),C=!0}if(!g)throw new R.ErrnoError(44);if(R.isChrdev(g.mode)&&(c&=-513),c&65536&&!R.isDir(g.mode))throw new R.ErrnoError(54);if(!C){var L=R.mayOpen(g,c);if(L)throw new R.ErrnoError(L)}c&512&&!C&&R.truncate(g,0),c&=-131713;var O=R.createStream({node:g,path:R.getPath(g),flags:c,seekable:!0,position:0,stream_ops:g.stream_ops,ungotten:[],error:!1});return O.stream_ops.open&&O.stream_ops.open(O),C&&R.chmod(g,f&511),t.logReadFiles&&!(c&1)&&(o in R.readFiles||(R.readFiles[o]=1)),O},close(o){if(R.isClosed(o))throw new R.ErrnoError(8);o.getdents&&(o.getdents=null);try{o.stream_ops.close&&o.stream_ops.close(o)}catch(c){throw c}finally{R.closeStream(o.fd)}o.fd=null},isClosed(o){return o.fd===null},llseek(o,c,f){if(R.isClosed(o))throw new R.ErrnoError(8);if(!o.seekable||!o.stream_ops.llseek)throw new R.ErrnoError(70);if(f!=0&&f!=1&&f!=2)throw new R.ErrnoError(28);return o.position=o.stream_ops.llseek(o,c,f),o.ungotten=[],o.position},read(o,c,f,g,x){if(E(f>=0),g<0||x<0)throw new R.ErrnoError(28);if(R.isClosed(o))throw new R.ErrnoError(8);if((o.flags&2097155)===1)throw new R.ErrnoError(8);if(R.isDir(o.node.mode))throw new R.ErrnoError(31);if(!o.stream_ops.read)throw new R.ErrnoError(28);var w=typeof x<"u";if(!w)x=o.position;else if(!o.seekable)throw new R.ErrnoError(70);var C=o.stream_ops.read(o,c,f,g,x);return w||(o.position+=C),C},write(o,c,f,g,x,w){if(E(f>=0),g<0||x<0)throw new R.ErrnoError(28);if(R.isClosed(o))throw new R.ErrnoError(8);if((o.flags&2097155)===0)throw new R.ErrnoError(8);if(R.isDir(o.node.mode))throw new R.ErrnoError(31);if(!o.stream_ops.write)throw new R.ErrnoError(28);o.seekable&&o.flags&1024&&R.llseek(o,0,2);var C=typeof x<"u";if(!C)x=o.position;else if(!o.seekable)throw new R.ErrnoError(70);var L=o.stream_ops.write(o,c,f,g,x,w);return C||(o.position+=L),L},mmap(o,c,f,g,x){if((g&2)!==0&&(x&2)===0&&(o.flags&2097155)!==2)throw new R.ErrnoError(2);if((o.flags&2097155)===1)throw new R.ErrnoError(2);if(!o.stream_ops.mmap)throw new R.ErrnoError(43);if(!c)throw new R.ErrnoError(28);return o.stream_ops.mmap(o,c,f,g,x)},msync(o,c,f,g,x){return E(f>=0),o.stream_ops.msync?o.stream_ops.msync(o,c,f,g,x):0},ioctl(o,c,f){if(!o.stream_ops.ioctl)throw new R.ErrnoError(59);return o.stream_ops.ioctl(o,c,f)},readFile(o,c={}){if(c.flags=c.flags||0,c.encoding=c.encoding||"binary",c.encoding!=="utf8"&&c.encoding!=="binary")throw new Error(`Invalid encoding type "${c.encoding}"`);var f=R.open(o,c.flags),g=R.stat(o),x=g.size,w=new Uint8Array(x);return R.read(f,w,0,x,0),c.encoding==="utf8"&&(w=xe(w)),R.close(f),w},writeFile(o,c,f={}){f.flags=f.flags||577;var g=R.open(o,f.flags,f.mode);if(typeof c=="string"&&(c=new Uint8Array(D(c,!0))),ArrayBuffer.isView(c))R.write(g,c,0,c.byteLength,void 0,f.canOwn);else throw new Error("Unsupported data type");R.close(g)},cwd:()=>R.currentPath,chdir(o){var c=R.lookupPath(o,{follow:!0});if(c.node===null)throw new R.ErrnoError(44);if(!R.isDir(c.node.mode))throw new R.ErrnoError(54);var f=R.nodePermissions(c.node,"x");if(f)throw new R.ErrnoError(f);R.currentPath=c.path},createDefaultDirectories(){R.mkdir("/tmp"),R.mkdir("/home"),R.mkdir("/home/web_user")},createDefaultDevices(){R.mkdir("/dev"),R.registerDevice(R.makedev(1,3),{read:()=>0,write:(g,x,w,C,L)=>C,llseek:()=>0}),R.mkdev("/dev/null",R.makedev(1,3)),ae.register(R.makedev(5,0),ae.default_tty_ops),ae.register(R.makedev(6,0),ae.default_tty1_ops),R.mkdev("/dev/tty",R.makedev(5,0)),R.mkdev("/dev/tty1",R.makedev(6,0));var o=new Uint8Array(1024),c=0,f=()=>(c===0&&(_a(o),c=o.byteLength),o[--c]);R.createDevice("/dev","random",f),R.createDevice("/dev","urandom",f),R.mkdir("/dev/shm"),R.mkdir("/dev/shm/tmp")},createSpecialDirectories(){R.mkdir("/proc");var o=R.mkdir("/proc/self");R.mkdir("/proc/self/fd"),R.mount({mount(){var c=R.createNode(o,"fd",16895,73);return c.stream_ops={llseek:$.stream_ops.llseek},c.node_ops={lookup(f,g){var x=+g,w=R.getStreamChecked(x),C={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>w.path},id:x+1};return C.parent=C,C},readdir(){return Array.from(R.streams.entries()).filter(([f,g])=>g).map(([f,g])=>f.toString())}},c}},{},"/proc/self/fd")},createStandardStreams(o,c,f){o?R.createDevice("/dev","stdin",o):R.symlink("/dev/tty","/dev/stdin"),c?R.createDevice("/dev","stdout",null,c):R.symlink("/dev/tty","/dev/stdout"),f?R.createDevice("/dev","stderr",null,f):R.symlink("/dev/tty1","/dev/stderr");var g=R.open("/dev/stdin",0),x=R.open("/dev/stdout",1),w=R.open("/dev/stderr",1);E(g.fd===0,`invalid handle for stdin (${g.fd})`),E(x.fd===1,`invalid handle for stdout (${x.fd})`),E(w.fd===2,`invalid handle for stderr (${w.fd})`)},staticInit(){R.nameTable=new Array(4096),R.mount($,{},"/"),R.createDefaultDirectories(),R.createDefaultDevices(),R.createSpecialDirectories(),R.filesystems={MEMFS:$}},init(o,c,f){E(!R.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),R.initialized=!0,o??=t.stdin,c??=t.stdout,f??=t.stderr,R.createStandardStreams(o,c,f)},quit(){R.initialized=!1,zh(0);for(var o of R.streams)o&&R.close(o)},findObject(o,c){var f=R.analyzePath(o,c);return f.exists?f.object:null},analyzePath(o,c){try{var f=R.lookupPath(o,{follow:!c});o=f.path}catch{}var g={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var f=R.lookupPath(o,{parent:!0});g.parentExists=!0,g.parentPath=f.path,g.parentObject=f.node,g.name=zt.basename(o),f=R.lookupPath(o,{follow:!c}),g.exists=!0,g.path=f.path,g.object=f.node,g.name=f.node.name,g.isRoot=f.path==="/"}catch(x){g.error=x.errno}return g},createPath(o,c,f,g){o=typeof o=="string"?o:R.getPath(o);for(var x=c.split("/").reverse();x.length;){var w=x.pop();if(w){var C=zt.join2(o,w);try{R.mkdir(C)}catch(L){if(L.errno!=20)throw L}o=C}}return C},createFile(o,c,f,g,x){var w=zt.join2(typeof o=="string"?o:R.getPath(o),c),C=Ze(g,x);return R.create(w,C)},createDataFile(o,c,f,g,x,w){var C=c;o&&(o=typeof o=="string"?o:R.getPath(o),C=c?zt.join2(o,c):o);var L=Ze(g,x),O=R.create(C,L);if(f){if(typeof f=="string"){for(var Y=new Array(f.length),te=0,le=f.length;te<le;++te)Y[te]=f.charCodeAt(te);f=Y}R.chmod(O,L|146);var pe=R.open(O,577);R.write(pe,f,0,f.length,0,w),R.close(pe),R.chmod(O,L)}},createDevice(o,c,f,g){var x=zt.join2(typeof o=="string"?o:R.getPath(o),c),w=Ze(!!f,!!g);R.createDevice.major??=64;var C=R.makedev(R.createDevice.major++,0);return R.registerDevice(C,{open(L){L.seekable=!1},close(L){g?.buffer?.length&&g(10)},read(L,O,Y,te,le){for(var pe=0,me=0;me<te;me++){var Se;try{Se=f()}catch{throw new R.ErrnoError(29)}if(Se===void 0&&pe===0)throw new R.ErrnoError(6);if(Se==null)break;pe++,O[Y+me]=Se}return pe&&(L.node.atime=Date.now()),pe},write(L,O,Y,te,le){for(var pe=0;pe<te;pe++)try{g(O[Y+pe])}catch{throw new R.ErrnoError(29)}return te&&(L.node.mtime=L.node.ctime=Date.now()),pe}}),R.mkdev(x,w,C)},forceLoadFile(o){if(o.isDevice||o.isFolder||o.link||o.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{o.contents=M(o.url),o.usedBytes=o.contents.length}catch{throw new R.ErrnoError(29)}},createLazyFile(o,c,f,g,x){class w{lengthKnown=!1;chunks=[];get(me){if(!(me>this.length-1||me<0)){var Se=me%this.chunkSize,it=me/this.chunkSize|0;return this.getter(it)[Se]}}setDataGetter(me){this.getter=me}cacheLength(){var me=new XMLHttpRequest;if(me.open("HEAD",f,!1),me.send(null),!(me.status>=200&&me.status<300||me.status===304))throw new Error("Couldn't load "+f+". Status: "+me.status);var Se=Number(me.getResponseHeader("Content-length")),it,yt=(it=me.getResponseHeader("Accept-Ranges"))&&it==="bytes",vt=(it=me.getResponseHeader("Content-Encoding"))&&it==="gzip",qt=1024*1024;yt||(qt=Se);var Lt=(rn,Sn)=>{if(rn>Sn)throw new Error("invalid range ("+rn+", "+Sn+") or no bytes requested!");if(Sn>Se-1)throw new Error("only "+Se+" bytes available! programmer error!");var Gt=new XMLHttpRequest;if(Gt.open("GET",f,!1),Se!==qt&&Gt.setRequestHeader("Range","bytes="+rn+"-"+Sn),Gt.responseType="arraybuffer",Gt.overrideMimeType&&Gt.overrideMimeType("text/plain; charset=x-user-defined"),Gt.send(null),!(Gt.status>=200&&Gt.status<300||Gt.status===304))throw new Error("Couldn't load "+f+". Status: "+Gt.status);return Gt.response!==void 0?new Uint8Array(Gt.response||[]):D(Gt.responseText||"",!0)},yn=this;yn.setDataGetter(rn=>{var Sn=rn*qt,Gt=(rn+1)*qt-1;if(Gt=Math.min(Gt,Se-1),typeof yn.chunks[rn]>"u"&&(yn.chunks[rn]=Lt(Sn,Gt)),typeof yn.chunks[rn]>"u")throw new Error("doXHR failed!");return yn.chunks[rn]}),(vt||!Se)&&(qt=Se=1,Se=this.getter(0).length,qt=Se,P("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=Se,this._chunkSize=qt,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!i)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var C=new w,L={isDevice:!1,contents:C}}else var L={isDevice:!1,url:f};var O=R.createFile(o,c,L,g,x);L.contents?O.contents=L.contents:L.url&&(O.contents=null,O.url=L.url),Object.defineProperties(O,{usedBytes:{get:function(){return this.contents.length}}});var Y={},te=Object.keys(O.stream_ops);te.forEach(pe=>{var me=O.stream_ops[pe];Y[pe]=(...Se)=>(R.forceLoadFile(O),me(...Se))});function le(pe,me,Se,it,yt){var vt=pe.node.contents;if(yt>=vt.length)return 0;var qt=Math.min(vt.length-yt,it);if(E(qt>=0),vt.slice)for(var Lt=0;Lt<qt;Lt++)me[Se+Lt]=vt[yt+Lt];else for(var Lt=0;Lt<qt;Lt++)me[Se+Lt]=vt.get(yt+Lt);return qt}return Y.read=(pe,me,Se,it,yt)=>(R.forceLoadFile(O),le(pe,me,Se,it,yt)),Y.mmap=(pe,me,Se,it,yt)=>{R.forceLoadFile(O);var vt=ne(me);if(!vt)throw new R.ErrnoError(48);return le(pe,We,vt,me,Se),{ptr:vt,allocated:!0}},O.stream_ops=Y,O},absolutePath(){Te("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){Te("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){Te("FS.createLink has been removed; use FS.symlink instead")},joinPath(){Te("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){Te("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){Te("FS.standardizePath has been removed; use PATH.normalize instead")}},at={DEFAULT_POLLMASK:5,calculateAt(o,c,f){if(zt.isAbs(c))return c;var g;if(o===-100)g=R.cwd();else{var x=at.getStreamFromFD(o);g=x.path}if(c.length==0){if(!f)throw new R.ErrnoError(44);return g}return g+"/"+c},writeStat(o,c){ve[o>>2]=c.dev,ve[o+4>>2]=c.mode,Fe[o+8>>2]=c.nlink,ve[o+12>>2]=c.uid,ve[o+16>>2]=c.gid,ve[o+20>>2]=c.rdev,he[o+24>>3]=BigInt(c.size),ve[o+32>>2]=4096,ve[o+36>>2]=c.blocks;var f=c.atime.getTime(),g=c.mtime.getTime(),x=c.ctime.getTime();return he[o+40>>3]=BigInt(Math.floor(f/1e3)),Fe[o+48>>2]=f%1e3*1e3*1e3,he[o+56>>3]=BigInt(Math.floor(g/1e3)),Fe[o+64>>2]=g%1e3*1e3*1e3,he[o+72>>3]=BigInt(Math.floor(x/1e3)),Fe[o+80>>2]=x%1e3*1e3*1e3,he[o+88>>3]=BigInt(c.ino),0},writeStatFs(o,c){ve[o+4>>2]=c.bsize,ve[o+40>>2]=c.bsize,ve[o+8>>2]=c.blocks,ve[o+12>>2]=c.bfree,ve[o+16>>2]=c.bavail,ve[o+20>>2]=c.files,ve[o+24>>2]=c.ffree,ve[o+28>>2]=c.fsid,ve[o+44>>2]=c.flags,ve[o+36>>2]=c.namelen},doMsync(o,c,f,g,x){if(!R.isFile(c.node.mode))throw new R.ErrnoError(43);if(g&2)return 0;var w=Pe.slice(o,o+f);R.msync(c,w,x,f,g)},getStreamFromFD(o){var c=R.getStreamChecked(o);return c},varargs:void 0,getStr(o){var c=ct(o);return c}};function bn(o,c,f){try{var g=at.getStreamFromFD(o);if(E(!f),g.fd===c)return-28;if(c<0||c>=R.MAX_OPEN_FDS)return-8;var x=R.getStream(c);return x&&R.close(x),R.dupStream(g,c).fd}catch(w){if(typeof R>"u"||w.name!=="ErrnoError")throw w;return-w.errno}}var Ke=()=>{E(at.varargs!=null);var o=ve[+at.varargs>>2];return at.varargs+=4,o},tn=Ke;function Dt(o,c,f){at.varargs=f;try{var g=at.getStreamFromFD(o);switch(c){case 0:{var x=Ke();if(x<0)return-28;for(;R.streams[x];)x++;var w;return w=R.dupStream(g,x),w.fd}case 1:case 2:return 0;case 3:return g.flags;case 4:{var x=Ke();return g.flags|=x,0}case 12:{var x=tn(),C=0;return Xe[x+C>>1]=2,0}case 13:case 14:return 0}return-28}catch(L){if(typeof R>"u"||L.name!=="ErrnoError")throw L;return-L.errno}}function Gi(o,c){try{return at.writeStat(c,R.fstat(o))}catch(f){if(typeof R>"u"||f.name!=="ErrnoError")throw f;return-f.errno}}function vn(o,c,f){at.varargs=f;try{var g=at.getStreamFromFD(o);switch(c){case 21509:return g.tty?0:-59;case 21505:{if(!g.tty)return-59;if(g.tty.ops.ioctl_tcgets){var x=g.tty.ops.ioctl_tcgets(g),w=tn();ve[w>>2]=x.c_iflag||0,ve[w+4>>2]=x.c_oflag||0,ve[w+8>>2]=x.c_cflag||0,ve[w+12>>2]=x.c_lflag||0;for(var C=0;C<32;C++)We[w+C+17]=x.c_cc[C]||0;return 0}return 0}case 21510:case 21511:case 21512:return g.tty?0:-59;case 21506:case 21507:case 21508:{if(!g.tty)return-59;if(g.tty.ops.ioctl_tcsets){for(var w=tn(),L=ve[w>>2],O=ve[w+4>>2],Y=ve[w+8>>2],te=ve[w+12>>2],le=[],C=0;C<32;C++)le.push(We[w+C+17]);return g.tty.ops.ioctl_tcsets(g.tty,c,{c_iflag:L,c_oflag:O,c_cflag:Y,c_lflag:te,c_cc:le})}return 0}case 21519:{if(!g.tty)return-59;var w=tn();return ve[w>>2]=0,0}case 21520:return g.tty?-28:-59;case 21531:{var w=tn();return R.ioctl(g,c,w)}case 21523:{if(!g.tty)return-59;if(g.tty.ops.ioctl_tiocgwinsz){var pe=g.tty.ops.ioctl_tiocgwinsz(g.tty),w=tn();Xe[w>>1]=pe[0],Xe[w+2>>1]=pe[1]}return 0}case 21524:return g.tty?0:-59;case 21515:return g.tty?0:-59;default:return-28}}catch(me){if(typeof R>"u"||me.name!=="ErrnoError")throw me;return-me.errno}}function ds(o,c){try{return o=at.getStr(o),at.writeStat(c,R.lstat(o))}catch(f){if(typeof R>"u"||f.name!=="ErrnoError")throw f;return-f.errno}}function bi(o,c,f,g){try{c=at.getStr(c);var x=g&256,w=g&4096;return g=g&-6401,E(!g,`unknown flags in __syscall_newfstatat: ${g}`),c=at.calculateAt(o,c,w),at.writeStat(f,x?R.lstat(c):R.stat(c))}catch(C){if(typeof R>"u"||C.name!=="ErrnoError")throw C;return-C.errno}}function Hi(o,c,f,g){at.varargs=g;try{c=at.getStr(c),c=at.calculateAt(o,c);var x=g?Ke():0;return R.open(c,f,x).fd}catch(w){if(typeof R>"u"||w.name!=="ErrnoError")throw w;return-w.errno}}function It(o,c){try{return o=at.getStr(o),at.writeStat(c,R.stat(o))}catch(f){if(typeof R>"u"||f.name!=="ErrnoError")throw f;return-f.errno}}var cn=()=>Te("native code called abort()"),Bt=o=>{for(var c="";;){var f=Pe[o++];if(!f)return c;c+=String.fromCharCode(f)}},Ut={},jt={},Cn={},dr=class extends Error{constructor(c){super(c),this.name="BindingError"}},Pt=o=>{throw new dr(o)};function sg(o,c,f={}){var g=c.name;if(o||Pt(`type "${g}" must have a positive integer typeid pointer`),jt.hasOwnProperty(o)){if(f.ignoreDuplicateRegistrations)return;Pt(`Cannot register type '${g}' twice`)}if(jt[o]=c,delete Cn[o],Ut.hasOwnProperty(o)){var x=Ut[o];delete Ut[o],x.forEach(w=>w())}}function Xn(o,c,f={}){if(c.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return sg(o,c,f)}var xd=(o,c,f)=>{switch(c){case 1:return f?g=>We[g]:g=>Pe[g];case 2:return f?g=>Xe[g>>1]:g=>wt[g>>1];case 4:return f?g=>ve[g>>2]:g=>Fe[g>>2];case 8:return f?g=>he[g>>3]:g=>_e[g>>3];default:throw new TypeError(`invalid integer width (${c}): ${o}`)}},Ir=o=>{if(o===null)return"null";var c=typeof o;return c==="object"||c==="array"||c==="function"?o.toString():""+o},Sd=(o,c,f,g)=>{if(c<f||c>g)throw new TypeError(`Passing a number "${Ir(c)}" from JS side to C/C++ side to an argument of type "${o}", which is outside the valid range [${f}, ${g}]!`)},ag=(o,c,f,g,x)=>{c=Bt(c);let w=g===0n,C=L=>L;if(w){let L=f*8;C=O=>BigInt.asUintN(L,O),x=C(x)}Xn(o,{name:c,fromWireType:C,toWireType:(L,O)=>{if(typeof O=="number")O=BigInt(O);else if(typeof O!="bigint")throw new TypeError(`Cannot convert "${Ir(O)}" to ${this.name}`);return Sd(c,O,g,x),O},argPackAdvance:vi,readValueFromPointer:xd(c,f,!w),destructorFunction:null})},vi=8,og=(o,c,f,g)=>{c=Bt(c),Xn(o,{name:c,fromWireType:function(x){return!!x},toWireType:function(x,w){return w?f:g},argPackAdvance:vi,readValueFromPointer:function(x){return this.fromWireType(Pe[x])},destructorFunction:null})},cg=o=>({count:o.count,deleteScheduled:o.deleteScheduled,preservePointerOnDelete:o.preservePointerOnDelete,ptr:o.ptr,ptrType:o.ptrType,smartPtr:o.smartPtr,smartPtrType:o.smartPtrType}),Ch=o=>{function c(f){return f.$$.ptrType.registeredClass.name}Pt(c(o)+" instance already deleted")},Ph=!1,Md=o=>{},lg=o=>{o.smartPtr?o.smartPtrType.rawDestructor(o.smartPtr):o.ptrType.registeredClass.rawDestructor(o.ptr)},wd=o=>{o.count.value-=1;var c=o.count.value===0;c&&lg(o)},Ed=(o,c,f)=>{if(c===f)return o;if(f.baseClass===void 0)return null;var g=Ed(o,c,f.baseClass);return g===null?null:f.downcast(g)},Td={},hg={},ug=(o,c)=>{for(c===void 0&&Pt("ptr should not be undefined");o.baseClass;)c=o.upcast(c),o=o.baseClass;return c},dg=(o,c)=>(c=ug(o,c),hg[c]),fg=class extends Error{constructor(c){super(c),this.name="InternalError"}},Zo=o=>{throw new fg(o)},Qo=(o,c)=>{(!c.ptrType||!c.ptr)&&Zo("makeClassHandle requires ptr and ptrType");var f=!!c.smartPtrType,g=!!c.smartPtr;return f!==g&&Zo("Both smartPtrType and smartPtr must be specified"),c.count={value:1},ya(Object.create(o,{$$:{value:c,writable:!0}}))};function Ad(o){var c=this.getPointee(o);if(!c)return this.destructor(o),null;var f=dg(this.registeredClass,c);if(f!==void 0){if(f.$$.count.value===0)return f.$$.ptr=c,f.$$.smartPtr=o,f.clone();var g=f.clone();return this.destructor(o),g}function x(){return this.isSmartPointer?Qo(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:c,smartPtrType:this,smartPtr:o}):Qo(this.registeredClass.instancePrototype,{ptrType:this,ptr:o})}var w=this.registeredClass.getActualType(c),C=Td[w];if(!C)return x.call(this);var L;this.isConst?L=C.constPointerType:L=C.pointerType;var O=Ed(c,this.registeredClass,L.registeredClass);return O===null?x.call(this):this.isSmartPointer?Qo(L.registeredClass.instancePrototype,{ptrType:L,ptr:O,smartPtrType:this,smartPtr:o}):Qo(L.registeredClass.instancePrototype,{ptrType:L,ptr:O})}var ya=o=>typeof FinalizationRegistry>"u"?(ya=c=>c,o):(Ph=new FinalizationRegistry(c=>{console.warn(c.leakWarning),wd(c.$$)}),ya=c=>{var f=c.$$,g=!!f.smartPtr;if(g){var x={$$:f},w=f.ptrType.registeredClass,C=new Error(`Embind found a leaked C++ instance ${w.name} <${ye(f.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(C,Ad),x.leakWarning=C.stack.replace(/^Error: /,""),Ph.register(c,x,c)}return c},Md=c=>Ph.unregister(c),ya(o)),ec=[],pg=()=>{for(;ec.length;){var o=ec.pop();o.$$.deleteScheduled=!1,o.delete()}},Rd,mg=()=>{let o=tc.prototype;Object.assign(o,{isAliasOf(f){if(!(this instanceof tc)||!(f instanceof tc))return!1;var g=this.$$.ptrType.registeredClass,x=this.$$.ptr;f.$$=f.$$;for(var w=f.$$.ptrType.registeredClass,C=f.$$.ptr;g.baseClass;)x=g.upcast(x),g=g.baseClass;for(;w.baseClass;)C=w.upcast(C),w=w.baseClass;return g===w&&x===C},clone(){if(this.$$.ptr||Ch(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var f=ya(Object.create(Object.getPrototypeOf(this),{$$:{value:cg(this.$$)}}));return f.$$.count.value+=1,f.$$.deleteScheduled=!1,f},delete(){this.$$.ptr||Ch(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Pt("Object already scheduled for deletion"),Md(this),wd(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Ch(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Pt("Object already scheduled for deletion"),ec.push(this),ec.length===1&&Rd&&Rd(pg),this.$$.deleteScheduled=!0,this}});let c=Symbol.dispose;c&&(o[c]=o.delete)};function tc(){}var nc=(o,c)=>Object.defineProperty(c,"name",{value:o}),Ih=(o,c,f)=>{if(o[c].overloadTable===void 0){var g=o[c];o[c]=function(...x){return o[c].overloadTable.hasOwnProperty(x.length)||Pt(`Function '${f}' called with an invalid number of arguments (${x.length}) - expects one of (${o[c].overloadTable})!`),o[c].overloadTable[x.length].apply(this,x)},o[c].overloadTable=[],o[c].overloadTable[g.argCount]=g}},Lh=(o,c,f)=>{t.hasOwnProperty(o)?((f===void 0||t[o].overloadTable!==void 0&&t[o].overloadTable[f]!==void 0)&&Pt(`Cannot register public name '${o}' twice`),Ih(t,o,o),t[o].overloadTable.hasOwnProperty(f)&&Pt(`Cannot register multiple overloads of a function with the same number of arguments (${f})!`),t[o].overloadTable[f]=c):(t[o]=c,t[o].argCount=f)},gg=48,_g=57,bg=o=>{E(typeof o=="string"),o=o.replace(/[^a-zA-Z0-9_]/g,"$");var c=o.charCodeAt(0);return c>=gg&&c<=_g?`_${o}`:o};function vg(o,c,f,g,x,w,C,L){this.name=o,this.constructor=c,this.instancePrototype=f,this.rawDestructor=g,this.baseClass=x,this.getActualType=w,this.upcast=C,this.downcast=L,this.pureVirtualFunctions=[]}var ic=(o,c,f)=>{for(;c!==f;)c.upcast||Pt(`Expected null or instance of ${f.name}, got an instance of ${c.name}`),o=c.upcast(o),c=c.baseClass;return o};function yg(o,c){if(c===null)return this.isReference&&Pt(`null is not a valid ${this.name}`),0;c.$$||Pt(`Cannot pass "${Ir(c)}" as a ${this.name}`),c.$$.ptr||Pt(`Cannot pass deleted object as a pointer of type ${this.name}`);var f=c.$$.ptrType.registeredClass,g=ic(c.$$.ptr,f,this.registeredClass);return g}function xg(o,c){var f;if(c===null)return this.isReference&&Pt(`null is not a valid ${this.name}`),this.isSmartPointer?(f=this.rawConstructor(),o!==null&&o.push(this.rawDestructor,f),f):0;(!c||!c.$$)&&Pt(`Cannot pass "${Ir(c)}" as a ${this.name}`),c.$$.ptr||Pt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&c.$$.ptrType.isConst&&Pt(`Cannot convert argument of type ${c.$$.smartPtrType?c.$$.smartPtrType.name:c.$$.ptrType.name} to parameter type ${this.name}`);var g=c.$$.ptrType.registeredClass;if(f=ic(c.$$.ptr,g,this.registeredClass),this.isSmartPointer)switch(c.$$.smartPtr===void 0&&Pt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:c.$$.smartPtrType===this?f=c.$$.smartPtr:Pt(`Cannot convert argument of type ${c.$$.smartPtrType?c.$$.smartPtrType.name:c.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:f=c.$$.smartPtr;break;case 2:if(c.$$.smartPtrType===this)f=c.$$.smartPtr;else{var x=c.clone();f=this.rawShare(f,ln.toHandle(()=>x.delete())),o!==null&&o.push(this.rawDestructor,f)}break;default:Pt("Unsupporting sharing policy")}return f}function Sg(o,c){if(c===null)return this.isReference&&Pt(`null is not a valid ${this.name}`),0;c.$$||Pt(`Cannot pass "${Ir(c)}" as a ${this.name}`),c.$$.ptr||Pt(`Cannot pass deleted object as a pointer of type ${this.name}`),c.$$.ptrType.isConst&&Pt(`Cannot convert argument of type ${c.$$.ptrType.name} to parameter type ${this.name}`);var f=c.$$.ptrType.registeredClass,g=ic(c.$$.ptr,f,this.registeredClass);return g}function rc(o){return this.fromWireType(Fe[o>>2])}var Mg=()=>{Object.assign(sc.prototype,{getPointee(o){return this.rawGetPointee&&(o=this.rawGetPointee(o)),o},destructor(o){this.rawDestructor?.(o)},argPackAdvance:vi,readValueFromPointer:rc,fromWireType:Ad})};function sc(o,c,f,g,x,w,C,L,O,Y,te){this.name=o,this.registeredClass=c,this.isReference=f,this.isConst=g,this.isSmartPointer=x,this.pointeeType=w,this.sharingPolicy=C,this.rawGetPointee=L,this.rawConstructor=O,this.rawShare=Y,this.rawDestructor=te,!x&&c.baseClass===void 0?g?(this.toWireType=yg,this.destructorFunction=null):(this.toWireType=Sg,this.destructorFunction=null):this.toWireType=xg}var Cd=(o,c,f)=>{t.hasOwnProperty(o)||Zo("Replacing nonexistent public symbol"),t[o].overloadTable!==void 0&&f!==void 0?t[o].overloadTable[f]=c:(t[o]=c,t[o].argCount=f)},Pd=[],ac,Re=o=>{var c=Pd[o];return c||(Pd[o]=c=ac.get(o)),E(ac.get(o)==c,"JavaScript-side Wasm function table mirror is out of date!"),c},yi=(o,c,f=!1)=>{E(!f,"Async bindings are only supported with JSPI."),o=Bt(o);function g(){var w=Re(c);return w}var x=g();return typeof x!="function"&&Pt(`unknown function pointer with signature ${o}: ${c}`),x};class wg extends Error{}var Id=o=>{var c=$d(o),f=Bt(c);return si(c),f},Lr=(o,c)=>{var f=[],g={};function x(w){if(!g[w]&&!jt[w]){if(Cn[w]){Cn[w].forEach(x);return}f.push(w),g[w]=!0}}throw c.forEach(x),new wg(`${o}: `+f.map(Id).join([", "]))},ri=(o,c,f)=>{o.forEach(L=>Cn[L]=c);function g(L){var O=f(L);O.length!==o.length&&Zo("Mismatched type converter count");for(var Y=0;Y<o.length;++Y)Xn(o[Y],O[Y])}var x=new Array(c.length),w=[],C=0;c.forEach((L,O)=>{jt.hasOwnProperty(L)?x[O]=jt[L]:(w.push(L),Ut.hasOwnProperty(L)||(Ut[L]=[]),Ut[L].push(()=>{x[O]=jt[L],++C,C===w.length&&g(x)}))}),w.length===0&&g(x)},Eg=(o,c,f,g,x,w,C,L,O,Y,te,le,pe)=>{te=Bt(te),w=yi(x,w),L&&=yi(C,L),Y&&=yi(O,Y),pe=yi(le,pe);var me=bg(te);Lh(me,function(){Lr(`Cannot construct ${te} due to unbound types`,[g])}),ri([o,c,f],g?[g]:[],Se=>{Se=Se[0];var it,yt;g?(it=Se.registeredClass,yt=it.instancePrototype):yt=tc.prototype;var vt=nc(te,function(...Gt){if(Object.getPrototypeOf(this)!==qt)throw new dr(`Use 'new' to construct ${te}`);if(Lt.constructor_body===void 0)throw new dr(`${te} has no accessible constructor`);var Si=Lt.constructor_body[Gt.length];if(Si===void 0)throw new dr(`Tried to invoke ctor of ${te} with invalid number of parameters (${Gt.length}) - expected (${Object.keys(Lt.constructor_body).toString()}) parameters instead!`);return Si.apply(this,Gt)}),qt=Object.create(yt,{constructor:{value:vt}});vt.prototype=qt;var Lt=new vg(te,vt,qt,pe,it,w,L,Y);Lt.baseClass&&(Lt.baseClass.__derivedClasses??=[],Lt.baseClass.__derivedClasses.push(Lt));var yn=new sc(te,Lt,!0,!1,!1),rn=new sc(te+"*",Lt,!1,!1,!1),Sn=new sc(te+" const*",Lt,!1,!0,!1);return Td[o]={pointerType:rn,constPointerType:Sn},Cd(me,vt),[yn,rn,Sn]})},Fh=o=>{for(;o.length;){var c=o.pop(),f=o.pop();f(c)}};function Ld(o){for(var c=1;c<o.length;++c)if(o[c]!==null&&o[c].destructorFunction===void 0)return!0;return!1}function Tg(o,c,f,g,x){if(o<c||o>f){var w=c==f?c:`${c} to ${f}`;x(`function ${g} called with ${o} arguments, expected ${w}`)}}function Ag(o,c,f,g){var x=Ld(o),w=o.length-2,C=[],L=["fn"];c&&L.push("thisWired");for(var O=0;O<w;++O)C.push(`arg${O}`),L.push(`arg${O}Wired`);C=C.join(","),L=L.join(",");var Y=`return function (${C}) {
`;Y+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,x&&(Y+=`var destructors = [];
`);var te=x?"destructors":"null",le=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];c&&(Y+=`var thisWired = classParam['toWireType'](${te}, this);
`);for(var O=0;O<w;++O)Y+=`var arg${O}Wired = argType${O}['toWireType'](${te}, arg${O});
`,le.push(`argType${O}`);if(Y+=(f||g?"var rv = ":"")+`invoker(${L});
`,x)Y+=`runDestructors(destructors);
`;else for(var O=c?1:2;O<o.length;++O){var pe=O===1?"thisWired":"arg"+(O-2)+"Wired";o[O].destructorFunction!==null&&(Y+=`${pe}_dtor(${pe});
`,le.push(`${pe}_dtor`))}return f&&(Y+=`var ret = retType['fromWireType'](rv);
return ret;
`),Y+=`}
`,le.push("checkArgCount","minArgs","maxArgs"),Y=`if (arguments.length !== ${le.length}){ throw new Error(humanName + "Expected ${le.length} closure arguments " + arguments.length + " given."); }
${Y}`,[le,Y]}function Rg(o){for(var c=o.length-2,f=o.length-1;f>=2&&o[f].optional;--f)c--;return c}function oc(o,c,f,g,x,w){var C=c.length;C<2&&Pt("argTypes array size mismatch! Must at least get return value and 'this' types!"),E(!w,"Async bindings are only supported with JSPI.");for(var L=c[1]!==null&&f!==null,O=Ld(c),Y=c[0].name!=="void",te=C-2,le=Rg(c),pe=[o,Pt,g,x,Fh,c[0],c[1]],me=0;me<C-2;++me)pe.push(c[me+2]);if(!O)for(var me=L?1:2;me<c.length;++me)c[me].destructorFunction!==null&&pe.push(c[me].destructorFunction);pe.push(Tg,le,te);let[Se,it]=Ag(c,L,Y,w);var yt=new Function(...Se,it)(...pe);return nc(o,yt)}var cc=(o,c)=>{for(var f=[],g=0;g<o;g++)f.push(Fe[c+g*4>>2]);return f},Dh=o=>{o=o.trim();let c=o.indexOf("(");return c===-1?o:(E(o.endsWith(")"),"Parentheses for argument names should match."),o.slice(0,c))},Cg=(o,c,f,g,x,w,C,L,O)=>{var Y=cc(f,g);c=Bt(c),c=Dh(c),w=yi(x,w,L),ri([],[o],te=>{te=te[0];var le=`${te.name}.${c}`;function pe(){Lr(`Cannot call ${le} due to unbound types`,Y)}c.startsWith("@@")&&(c=Symbol[c.substring(2)]);var me=te.registeredClass.constructor;return me[c]===void 0?(pe.argCount=f-1,me[c]=pe):(Ih(me,c,le),me[c].overloadTable[f-1]=pe),ri([],Y,Se=>{var it=[Se[0],null].concat(Se.slice(1)),yt=oc(le,it,null,w,C,L);if(me[c].overloadTable===void 0?(yt.argCount=f-1,me[c]=yt):me[c].overloadTable[f-1]=yt,te.registeredClass.__derivedClasses)for(let vt of te.registeredClass.__derivedClasses)vt.constructor.hasOwnProperty(c)||(vt.constructor[c]=yt);return[]}),[]})},Pg=(o,c,f,g,x,w)=>{E(c>0);var C=cc(c,f);x=yi(g,x),ri([],[o],L=>{L=L[0];var O=`constructor ${L.name}`;if(L.registeredClass.constructor_body===void 0&&(L.registeredClass.constructor_body=[]),L.registeredClass.constructor_body[c-1]!==void 0)throw new dr(`Cannot register multiple constructors with identical number of parameters (${c-1}) for class '${L.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return L.registeredClass.constructor_body[c-1]=()=>{Lr(`Cannot construct ${L.name} due to unbound types`,C)},ri([],C,Y=>(Y.splice(1,0,null),L.registeredClass.constructor_body[c-1]=oc(O,Y,null,x,w),[])),[]})},Ig=(o,c,f,g,x,w,C,L,O,Y)=>{var te=cc(f,g);c=Bt(c),c=Dh(c),w=yi(x,w,O),ri([],[o],le=>{le=le[0];var pe=`${le.name}.${c}`;c.startsWith("@@")&&(c=Symbol[c.substring(2)]),L&&le.registeredClass.pureVirtualFunctions.push(c);function me(){Lr(`Cannot call ${pe} due to unbound types`,te)}var Se=le.registeredClass.instancePrototype,it=Se[c];return it===void 0||it.overloadTable===void 0&&it.className!==le.name&&it.argCount===f-2?(me.argCount=f-2,me.className=le.name,Se[c]=me):(Ih(Se,c,pe),Se[c].overloadTable[f-2]=me),ri([],te,yt=>{var vt=oc(pe,yt,le,w,C,O);return Se[c].overloadTable===void 0?(vt.argCount=f-2,Se[c]=vt):Se[c].overloadTable[f-2]=vt,[]}),[]})},Fd=(o,c,f)=>(o instanceof Object||Pt(`${f} with invalid "this": ${o}`),o instanceof c.registeredClass.constructor||Pt(`${f} incompatible with "this" of type ${o.constructor.name}`),o.$$.ptr||Pt(`cannot call emscripten binding method ${f} on deleted object`),ic(o.$$.ptr,o.$$.ptrType.registeredClass,c.registeredClass)),Lg=(o,c,f,g,x,w,C,L,O,Y)=>{c=Bt(c),x=yi(g,x),ri([],[o],te=>{te=te[0];var le=`${te.name}.${c}`,pe={get(){Lr(`Cannot access ${le} due to unbound types`,[f,C])},enumerable:!0,configurable:!0};return O?pe.set=()=>Lr(`Cannot access ${le} due to unbound types`,[f,C]):pe.set=me=>Pt(le+" is a read-only property"),Object.defineProperty(te.registeredClass.instancePrototype,c,pe),ri([],O?[f,C]:[f],me=>{var Se=me[0],it={get(){var vt=Fd(this,te,le+" getter");return Se.fromWireType(x(w,vt))},enumerable:!0};if(O){O=yi(L,O);var yt=me[1];it.set=function(vt){var qt=Fd(this,te,le+" setter"),Lt=[];O(Y,qt,yt.toWireType(Lt,vt)),Fh(Lt)}}return Object.defineProperty(te.registeredClass.instancePrototype,c,it),[]}),[]})},Fg=(o,c,f)=>{o=Bt(o),ri([],[c],g=>(g=g[0],t[o]=g.fromWireType(f),[]))},Dd=[],xi=[0,1,,1,null,1,!0,1,!1,1],Nh=o=>{o>9&&--xi[o+1]===0&&(E(xi[o]!==void 0,"Decref for unallocated handle."),xi[o]=void 0,Dd.push(o))},ln={toValue:o=>(o||Pt(`Cannot use deleted val. handle = ${o}`),E(o===2||xi[o]!==void 0&&o%2===0,`invalid handle: ${o}`),xi[o]),toHandle:o=>{switch(o){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let c=Dd.pop()||xi.length;return xi[c]=o,xi[c+1]=1,c}}}},Nd={name:"emscripten::val",fromWireType:o=>{var c=ln.toValue(o);return Nh(o),c},toWireType:(o,c)=>ln.toHandle(c),argPackAdvance:vi,readValueFromPointer:rc,destructorFunction:null},kd=o=>Xn(o,Nd),Dg=(o,c,f)=>{switch(c){case 1:return f?function(g){return this.fromWireType(We[g])}:function(g){return this.fromWireType(Pe[g])};case 2:return f?function(g){return this.fromWireType(Xe[g>>1])}:function(g){return this.fromWireType(wt[g>>1])};case 4:return f?function(g){return this.fromWireType(ve[g>>2])}:function(g){return this.fromWireType(Fe[g>>2])};default:throw new TypeError(`invalid integer width (${c}): ${o}`)}},Ng=(o,c,f,g)=>{c=Bt(c);function x(){}x.values={},Xn(o,{name:c,constructor:x,fromWireType:function(w){return this.constructor.values[w]},toWireType:(w,C)=>C.value,argPackAdvance:vi,readValueFromPointer:Dg(c,f,g),destructorFunction:null}),Lh(c,x)},xa=(o,c)=>{var f=jt[o];return f===void 0&&Pt(`${c} has unknown type ${Id(o)}`),f},kg=(o,c,f)=>{var g=xa(o,"enum");c=Bt(c);var x=g.constructor,w=Object.create(g.constructor.prototype,{value:{value:f},constructor:{value:nc(`${g.name}_${c}`,function(){})}});x.values[f]=w,x[c]=w},Ug=(o,c)=>{switch(c){case 4:return function(f){return this.fromWireType(_t[f>>2])};case 8:return function(f){return this.fromWireType(K[f>>3])};default:throw new TypeError(`invalid float width (${c}): ${o}`)}},Og=(o,c,f)=>{c=Bt(c),Xn(o,{name:c,fromWireType:g=>g,toWireType:(g,x)=>{if(typeof x!="number"&&typeof x!="boolean")throw new TypeError(`Cannot convert ${Ir(x)} to ${this.name}`);return x},argPackAdvance:vi,readValueFromPointer:Ug(c,f),destructorFunction:null})},Bg=(o,c,f,g,x,w,C,L)=>{var O=cc(c,f);o=Bt(o),o=Dh(o),x=yi(g,x,C),Lh(o,function(){Lr(`Cannot call ${o} due to unbound types`,O)},c-1),ri([],O,Y=>{var te=[Y[0],null].concat(Y.slice(1));return Cd(o,oc(o,te,null,x,w,C),c-1),[]})},zg=(o,c,f,g,x)=>{c=Bt(c);let w=g===0,C=O=>O;if(w){var L=32-8*f;C=O=>O<<L>>>L,x=C(x)}Xn(o,{name:c,fromWireType:C,toWireType:(O,Y)=>{if(typeof Y!="number"&&typeof Y!="boolean")throw new TypeError(`Cannot convert "${Ir(Y)}" to ${c}`);return Sd(c,Y,g,x),Y},argPackAdvance:vi,readValueFromPointer:xd(c,f,g!==0),destructorFunction:null})},Gg=(o,c,f)=>{var g=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],x=g[c];function w(C){var L=Fe[C>>2],O=Fe[C+4>>2];return new x(We.buffer,O,L)}f=Bt(f),Xn(o,{name:f,fromWireType:w,argPackAdvance:vi,readValueFromPointer:w},{ignoreDuplicateRegistrations:!0})},Hg=Object.assign({optional:!0},Nd),Vg=(o,c)=>{Xn(o,Hg)},Fr=(o,c,f)=>(E(typeof f=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),va(o,Pe,c,f)),Wg=(o,c)=>{c=Bt(c);var f=!0;Xn(o,{name:c,fromWireType(g){var x=Fe[g>>2],w=g+4,C;if(f)for(var L=w,O=0;O<=x;++O){var Y=w+O;if(O==x||Pe[Y]==0){var te=Y-L,le=ct(L,te);C===void 0?C=le:(C+="\0",C+=le),L=Y+1}}else{for(var pe=new Array(x),O=0;O<x;++O)pe[O]=String.fromCharCode(Pe[w+O]);C=pe.join("")}return si(g),C},toWireType(g,x){x instanceof ArrayBuffer&&(x=new Uint8Array(x));var w,C=typeof x=="string";C||ArrayBuffer.isView(x)&&x.BYTES_PER_ELEMENT==1||Pt("Cannot pass non-string to std::string"),f&&C?w=ur(x):w=x.length;var L=Bh(4+w+1),O=L+4;if(Fe[L>>2]=w,C)if(f)Fr(x,O,w+1);else for(var Y=0;Y<w;++Y){var te=x.charCodeAt(Y);te>255&&(si(L),Pt("String has UTF-16 code units that do not fit in 8 bits")),Pe[O+Y]=te}else Pe.set(x,O);return g!==null&&g.push(si,L),L},argPackAdvance:vi,readValueFromPointer:rc,destructorFunction(g){si(g)}})},Ud=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,qg=(o,c)=>{E(o%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var f=o>>1,g=f+c/2,x=f;!(x>=g)&&wt[x];)++x;if(x-f>16&&Ud)return Ud.decode(wt.subarray(f,x));for(var w="",C=f;!(C>=g);++C){var L=wt[C];if(L==0)break;w+=String.fromCharCode(L)}return w},jg=(o,c,f)=>{if(E(c%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),E(typeof f=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),f??=2147483647,f<2)return 0;f-=2;for(var g=c,x=f<o.length*2?f/2:o.length,w=0;w<x;++w){var C=o.charCodeAt(w);Xe[c>>1]=C,c+=2}return Xe[c>>1]=0,c-g},Xg=o=>o.length*2,Kg=(o,c)=>{E(o%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var f="",g=0;!(g>=c/4);g++){var x=ve[o+g*4>>2];if(!x)break;f+=String.fromCodePoint(x)}return f},$g=(o,c,f)=>{if(E(c%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),E(typeof f=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),f??=2147483647,f<4)return 0;for(var g=c,x=g+f-4,w=0;w<o.length;++w){var C=o.codePointAt(w);if(C>65535&&w++,ve[c>>2]=C,c+=4,c+4>x)break}return ve[c>>2]=0,c-g},Yg=o=>{for(var c=0,f=0;f<o.length;++f){var g=o.codePointAt(f);g>65535&&f++,c+=4}return c},Jg=(o,c,f)=>{f=Bt(f);var g,x,w,C;c===2?(g=qg,x=jg,C=Xg,w=L=>wt[L>>1]):c===4&&(g=Kg,x=$g,C=Yg,w=L=>Fe[L>>2]),Xn(o,{name:f,fromWireType:L=>{for(var O=Fe[L>>2],Y,te=L+4,le=0;le<=O;++le){var pe=L+4+le*c;if(le==O||w(pe)==0){var me=pe-te,Se=g(te,me);Y===void 0?Y=Se:(Y+="\0",Y+=Se),te=pe+c}}return si(L),Y},toWireType:(L,O)=>{typeof O!="string"&&Pt(`Cannot pass non-string to C++ string type ${f}`);var Y=C(O),te=Bh(4+Y+c);return Fe[te>>2]=Y/c,x(O,te+4,Y+c),L!==null&&L.push(si,te),te},argPackAdvance:vi,readValueFromPointer:rc,destructorFunction(L){si(L)}})},Zg=(o,c)=>{kd(o)},Qg=(o,c)=>{c=Bt(c),Xn(o,{isVoid:!0,name:c,argPackAdvance:0,fromWireType:()=>{},toWireType:(f,g)=>{}})},e_=()=>{throw new j},Od=(o,c,f)=>{var g=[],x=o.toWireType(g,f);return g.length&&(Fe[c>>2]=ln.toHandle(g)),x},t_=(o,c,f)=>(o=ln.toValue(o),c=xa(c,"emval::as"),Od(c,f,o)),n_=(o,c)=>(o=ln.toValue(o),c=xa(c,"emval::as"),c.toWireType(null,o)),lc=[],i_=(o,c,f,g)=>(o=lc[o],c=ln.toValue(c),o(null,c,f,g)),r_={},kh=o=>{var c=r_[o];return c===void 0?Bt(o):c},s_=(o,c,f,g,x)=>(o=lc[o],c=ln.toValue(c),f=kh(f),o(c,c[f],g,x)),Bd=()=>globalThis,a_=o=>o===0?ln.toHandle(Bd()):(o=kh(o),ln.toHandle(Bd()[o])),o_=o=>{var c=lc.length;return lc.push(o),c},c_=(o,c)=>{for(var f=new Array(o),g=0;g<o;++g)f[g]=xa(Fe[c+g*4>>2],`parameter ${g}`);return f},l_=(o,c,f)=>{var g=c_(o,c),x=g.shift();o--;var w=`return function (obj, func, destructorsRef, args) {
`,C=0,L=[];f===0&&L.push("obj");for(var O=["retType"],Y=[x],te=0;te<o;++te)L.push(`arg${te}`),O.push(`argType${te}`),Y.push(g[te]),w+=`  var arg${te} = argType${te}.readValueFromPointer(args${C?"+"+C:""});
`,C+=g[te].argPackAdvance;var le=f===1?"new func":"func.call";w+=`  var rv = ${le}(${L.join(", ")});
`,x.isVoid||(O.push("emval_returnValue"),Y.push(Od),w+=`  return emval_returnValue(retType, destructorsRef, rv);
`),w+=`};
`;var pe=new Function(...O,w)(...Y),me=`methodCaller<(${g.map(Se=>Se.name).join(", ")}) => ${x.name}>`;return o_(nc(me,pe))},h_=(o,c)=>(o=ln.toValue(o),c=ln.toValue(c),ln.toHandle(o[c])),u_=o=>{o>9&&(xi[o+1]+=1)},d_=o=>(o=ln.toValue(o),typeof o=="number"),f_=o=>(o=ln.toValue(o),typeof o=="string"),p_=()=>ln.toHandle([]),m_=o=>ln.toHandle(kh(o)),g_=o=>{var c=ln.toValue(o);Fh(c),Nh(o)},__=(o,c)=>{o=xa(o,"_emval_take_value");var f=o.readValueFromPointer(c);return ln.toHandle(f)},b_=o=>{throw o=ln.toValue(o),o},v_=o=>o%4===0&&(o%100!==0||o%400===0),y_=[0,31,60,91,121,152,182,213,244,274,305,335],x_=[0,31,59,90,120,151,181,212,243,273,304,334],zd=o=>{var c=v_(o.getFullYear()),f=c?y_:x_,g=f[o.getMonth()]+o.getDate()-1;return g},S_=9007199254740992,M_=-9007199254740992,Uh=o=>o<M_||o>S_?NaN:Number(o);function w_(o,c){o=Uh(o);var f=new Date(o*1e3);ve[c>>2]=f.getSeconds(),ve[c+4>>2]=f.getMinutes(),ve[c+8>>2]=f.getHours(),ve[c+12>>2]=f.getDate(),ve[c+16>>2]=f.getMonth(),ve[c+20>>2]=f.getFullYear()-1900,ve[c+24>>2]=f.getDay();var g=zd(f)|0;ve[c+28>>2]=g,ve[c+36>>2]=-(f.getTimezoneOffset()*60);var x=new Date(f.getFullYear(),0,1),w=new Date(f.getFullYear(),6,1).getTimezoneOffset(),C=x.getTimezoneOffset(),L=(w!=C&&f.getTimezoneOffset()==Math.min(C,w))|0;ve[c+32>>2]=L}var E_=function(o){var c=(()=>{var f=new Date(ve[o+20>>2]+1900,ve[o+16>>2],ve[o+12>>2],ve[o+8>>2],ve[o+4>>2],ve[o>>2],0),g=ve[o+32>>2],x=f.getTimezoneOffset(),w=new Date(f.getFullYear(),0,1),C=new Date(f.getFullYear(),6,1).getTimezoneOffset(),L=w.getTimezoneOffset(),O=Math.min(L,C);if(g<0)ve[o+32>>2]=+(C!=L&&O==x);else if(g>0!=(O==x)){var Y=Math.max(L,C),te=g>0?O:Y;f.setTime(f.getTime()+(te-x)*6e4)}ve[o+24>>2]=f.getDay();var le=zd(f)|0;ve[o+28>>2]=le,ve[o>>2]=f.getSeconds(),ve[o+4>>2]=f.getMinutes(),ve[o+8>>2]=f.getHours(),ve[o+12>>2]=f.getDate(),ve[o+16>>2]=f.getMonth(),ve[o+20>>2]=f.getYear();var pe=f.getTime();return isNaN(pe)?-1:pe/1e3})();return BigInt(c)},T_=(o,c,f,g)=>{var x=new Date().getFullYear(),w=new Date(x,0,1),C=new Date(x,6,1),L=w.getTimezoneOffset(),O=C.getTimezoneOffset(),Y=Math.max(L,O);Fe[o>>2]=Y*60,ve[c>>2]=+(L!=O);var te=me=>{var Se=me>=0?"-":"+",it=Math.abs(me),yt=String(Math.floor(it/60)).padStart(2,"0"),vt=String(it%60).padStart(2,"0");return`UTC${Se}${yt}${vt}`},le=te(L),pe=te(O);E(le),E(pe),E(ur(le)<=16,`timezone name truncated to fit in TZNAME_MAX (${le})`),E(ur(pe)<=16,`timezone name truncated to fit in TZNAME_MAX (${pe})`),O<L?(Fr(le,f,17),Fr(pe,g,17)):(Fr(le,g,17),Fr(pe,f,17))},Gd=()=>performance.now(),Hd=()=>Date.now(),A_=1,R_=o=>o>=0&&o<=3;function C_(o,c,f){if(c=Uh(c),!R_(o))return 28;var g;if(o===0)g=Hd();else if(A_)g=Gd();else return 52;var x=Math.round(g*1e3*1e3);return he[f>>3]=BigInt(x),0}var hc=[],P_=(o,c)=>{E(Array.isArray(hc)),E(c%16==0),hc.length=0;for(var f;f=Pe[o++];){var g=String.fromCharCode(f),x=["d","f","i","p"];x.push("j"),E(x.includes(g),`Invalid character ${f}("${g}") in readEmAsmArgs! Use only [${x}], and do not specify "v" for void return argument.`);var w=f!=105;w&=f!=112,c+=w&&c%8?4:0,hc.push(f==112?Fe[c>>2]:f==106?he[c>>3]:f==105?ve[c>>2]:K[c>>3]),c+=w?8:4}return hc},I_=(o,c,f)=>{var g=P_(c,f);return E(Kd.hasOwnProperty(o),`No EM_ASM constant found at address ${o}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),Kd[o](...g)},L_=(o,c,f)=>I_(o,c,f),Vd=()=>2147483648,F_=()=>Vd(),D_=(o,c)=>(E(c,"alignment argument is required"),Math.ceil(o/c)*c),N_=o=>{var c=Ne.buffer,f=(o-c.byteLength+65535)/65536|0;try{return Ne.grow(f),Ce(),1}catch(g){A(`growMemory: Attempted to grow heap from ${c.byteLength} bytes to ${o} bytes, but got error: ${g}`)}},k_=o=>{var c=Pe.length;o>>>=0,E(o>c);var f=Vd();if(o>f)return A(`Cannot enlarge memory, requested ${o} bytes, but the limit is ${f} bytes!`),!1;for(var g=1;g<=4;g*=2){var x=c*(1+.2/g);x=Math.min(x,o+100663296);var w=Math.min(f,D_(Math.max(o,x),65536)),C=N_(w);if(C)return!0}return A(`Failed to grow the heap from ${c} bytes to ${w} bytes, not enough memory!`),!1},Oh={},U_=()=>u||"./this.program",Sa=()=>{if(!Sa.strings){var o=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",c={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:o,_:U_()};for(var f in Oh)Oh[f]===void 0?delete c[f]:c[f]=Oh[f];var g=[];for(var f in c)g.push(`${f}=${c[f]}`);Sa.strings=g}return Sa.strings},O_=(o,c)=>{var f=0,g=0;for(var x of Sa()){var w=c+f;Fe[o+g>>2]=w,f+=Fr(x,w,1/0)+1,g+=4}return 0},B_=(o,c)=>{var f=Sa();Fe[o>>2]=f.length;var g=0;for(var x of f)g+=ur(x)+1;return Fe[c>>2]=g,0},Wd=0,qd=()=>ue||Wd>0,z_=o=>{S=o,qd()||(t.onExit?.(o),I=!0),d(o,new ze(o))},G_=(o,c)=>{if(S=o,c1(),qd()&&!c){var f=`program exited (with status: ${o}), but keepRuntimeAlive() is set (counter=${Wd}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;Me?.(f),A(f)}z_(o)},H_=G_;function V_(o){try{var c=at.getStreamFromFD(o);return R.close(c),0}catch(f){if(typeof R>"u"||f.name!=="ErrnoError")throw f;return f.errno}}var W_=(o,c,f,g)=>{for(var x=0,w=0;w<f;w++){var C=Fe[c>>2],L=Fe[c+4>>2];c+=8;var O=R.read(o,We,C,L,g);if(O<0)return-1;if(x+=O,O<L)break;typeof g<"u"&&(g+=O)}return x};function q_(o,c,f,g){try{var x=at.getStreamFromFD(o),w=W_(x,c,f);return Fe[g>>2]=w,0}catch(C){if(typeof R>"u"||C.name!=="ErrnoError")throw C;return C.errno}}function j_(o,c,f,g){c=Uh(c);try{if(isNaN(c))return 61;var x=at.getStreamFromFD(o);return R.llseek(x,c,f),he[g>>3]=BigInt(x.position),x.getdents&&c===0&&f===0&&(x.getdents=null),0}catch(w){if(typeof R>"u"||w.name!=="ErrnoError")throw w;return w.errno}}var X_=(o,c,f,g)=>{for(var x=0,w=0;w<f;w++){var C=Fe[c>>2],L=Fe[c+4>>2];c+=8;var O=R.write(o,We,C,L,g);if(O<0)return-1;if(x+=O,O<L)break;typeof g<"u"&&(g+=O)}return x};function K_(o,c,f,g){try{var x=at.getStreamFromFD(o),w=X_(x,c,f);return Fe[g>>2]=w,0}catch(C){if(typeof R>"u"||C.name!=="ErrnoError")throw C;return C.errno}}var $_=o=>o,Y_=o=>{var c=t["_"+o];return E(c,"Cannot call unknown function "+o+", make sure it is exported"),c},J_=(o,c)=>{E(o.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),We.set(o,c)},uc=o=>ef(o),Z_=o=>{var c=ur(o)+1,f=uc(c);return Fr(o,f,c),f},jd=(o,c,f,g,x)=>{var w={string:Se=>{var it=0;return Se!=null&&Se!==0&&(it=Z_(Se)),it},array:Se=>{var it=uc(Se.length);return J_(Se,it),it}};function C(Se){return c==="string"?ct(Se):c==="boolean"?!!Se:Se}var L=Y_(o),O=[],Y=0;if(E(c!=="array",'Return type should not be "array".'),g)for(var te=0;te<g.length;te++){var le=w[f[te]];le?(Y===0&&(Y=Q()),O[te]=le(g[te])):O[te]=g[te]}var pe=L(...O);function me(Se){return Y!==0&&J(Y),C(Se)}return pe=me(pe),pe},Q_=(o,c,f,g)=>(...x)=>jd(o,c,f,x,g),eb=(...o)=>R.createPath(...o),tb=(...o)=>R.unlink(...o),nb=(...o)=>R.createLazyFile(...o),ib=(...o)=>R.createDevice(...o),rb=o=>dc(o),sb=o=>Hh(o),ab=o=>{var c=Q(),f=uc(4),g=uc(4);nf(o,f,g);var x=Fe[f>>2],w=Fe[g>>2],C=ct(x);si(x);var L;return w&&(L=ct(w),si(w)),J(c),[C,L]},Xd=o=>ab(o);R.createPreloadedFile=lt,R.staticInit(),mg(),Mg(),E(xi.length===10),t.noExitRuntime&&(ue=t.noExitRuntime),t.preloadPlugins&&(qe=t.preloadPlugins),t.print&&(P=t.print),t.printErr&&(A=t.printErr),t.wasmBinary&&(N=t.wasmBinary),lb(),t.arguments&&(h=t.arguments),t.thisProgram&&(u=t.thisProgram),E(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),E(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),E(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),E(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),E(typeof t.read>"u","Module.read option was removed"),E(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),E(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),E(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),E(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),E(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),E(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),E(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),E(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=bt,t.removeRunDependency=kt,t.ccall=jd,t.cwrap=Q_,t.FS_createPreloadedFile=lt,t.FS_unlink=tb,t.FS_createPath=eb,t.FS_createDevice=ib,t.FS=R,t.FS_createDataFile=Je,t.FS_createLazyFile=nb,t.MEMFS=$;var ob=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];ob.forEach(Ve);var cb=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];cb.forEach(De),t.incrementExceptionRefcount=rb,t.decrementExceptionRefcount=sb,t.getExceptionMessage=Xd;function lb(){ce("fetchSettings")}var Kd={704648:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(o){Object.defineProperty(t,o,{get:function(){return t["get_"+o]()},set:function(c){},enumerable:!0,configurable:!0})})}},$d=X("___getTypeName"),Bh=X("_malloc"),hb=X("___cxa_free_exception"),zh=X("_fflush"),si=X("_free"),Gh=X("_emscripten_stack_get_end"),ub=X("_emscripten_stack_get_base"),Yd=X("_strerror"),Ae=X("_setThrew"),Jd=X("__emscripten_tempret_set"),Zd=X("_emscripten_stack_init"),db=X("_emscripten_stack_get_free"),Qd=X("__emscripten_stack_restore"),ef=X("__emscripten_stack_alloc"),tf=X("_emscripten_stack_get_current"),Hh=X("___cxa_decrement_exception_refcount"),dc=X("___cxa_increment_exception_refcount"),nf=X("___get_exception_message"),rf=X("___cxa_can_catch"),sf=X("___cxa_get_exception_ptr");function fb(o){$d=Ct("__getTypeName",1),Bh=Ct("malloc",1),hb=Ct("__cxa_free_exception",1),zh=Ct("fflush",1),si=Ct("free",1),Gh=o.emscripten_stack_get_end,ub=o.emscripten_stack_get_base,Yd=Ct("strerror",1),Ae=Ct("setThrew",2),Jd=Ct("_emscripten_tempret_set",1),Zd=o.emscripten_stack_init,db=o.emscripten_stack_get_free,Qd=o._emscripten_stack_restore,ef=o._emscripten_stack_alloc,tf=o.emscripten_stack_get_current,Hh=Ct("__cxa_decrement_exception_refcount",1),dc=Ct("__cxa_increment_exception_refcount",1),nf=Ct("__get_exception_message",3),rf=Ct("__cxa_can_catch",3),sf=Ct("__cxa_get_exception_ptr",1)}var af={__assert_fail:Qe,__cxa_begin_catch:en,__cxa_current_primary_exception:On,__cxa_end_catch:pa,__cxa_find_matching_catch_2:zi,__cxa_find_matching_catch_3:ma,__cxa_find_matching_catch_4:Ko,__cxa_rethrow:ga,__cxa_rethrow_primary_exception:us,__cxa_throw:$o,__cxa_uncaught_exceptions:Yo,__resumeException:Pr,__syscall_dup3:bn,__syscall_fcntl64:Dt,__syscall_fstat64:Gi,__syscall_ioctl:vn,__syscall_lstat64:ds,__syscall_newfstatat:bi,__syscall_openat:Hi,__syscall_stat64:It,_abort_js:cn,_embind_register_bigint:ag,_embind_register_bool:og,_embind_register_class:Eg,_embind_register_class_class_function:Cg,_embind_register_class_constructor:Pg,_embind_register_class_function:Ig,_embind_register_class_property:Lg,_embind_register_constant:Fg,_embind_register_emval:kd,_embind_register_enum:Ng,_embind_register_enum_value:kg,_embind_register_float:Og,_embind_register_function:Bg,_embind_register_integer:zg,_embind_register_memory_view:Gg,_embind_register_optional:Vg,_embind_register_std_string:Wg,_embind_register_std_wstring:Jg,_embind_register_user_type:Zg,_embind_register_void:Qg,_emscripten_throw_longjmp:e_,_emval_as:t_,_emval_as_int64:n_,_emval_call:i_,_emval_call_method:s_,_emval_decref:Nh,_emval_get_global:a_,_emval_get_method_caller:l_,_emval_get_property:h_,_emval_incref:u_,_emval_is_number:d_,_emval_is_string:f_,_emval_new_array:p_,_emval_new_cstring:m_,_emval_run_destructors:g_,_emval_take_value:__,_emval_throw:b_,_localtime_js:w_,_mktime_js:E_,_tzset_js:T_,clock_time_get:C_,emscripten_asm_const_int:L_,emscripten_date_now:Hd,emscripten_get_heap_max:F_,emscripten_get_now:Gd,emscripten_resize_heap:k_,environ_get:O_,environ_sizes_get:B_,exit:H_,fd_close:V_,fd_read:q_,fd_seek:j_,fd_write:K_,invoke_ddd:$v,invoke_dddi:sv,invoke_dddidi:av,invoke_ddidi:rv,invoke_di:ov,invoke_didd:Bv,invoke_dii:$b,invoke_diii:Rb,invoke_diiii:iv,invoke_diiiidd:tv,invoke_diiiidi:Ib,invoke_diiiii:Sb,invoke_diiiiii:Ub,invoke_diiiiiii:cv,invoke_diiiiiiiii:Nb,invoke_diiiiiiiiiiii:kb,invoke_fiii:r1,invoke_i:Mb,invoke_id:Sv,invoke_ii:gb,invoke_iid:vv,invoke_iidiii:jb,invoke_iidiiid:Wb,invoke_iidiiiiidi:Xb,invoke_iif:Zv,invoke_iii:pb,invoke_iiid:Kb,invoke_iiididdddddd:qb,invoke_iiidiiiiiiii:Vb,invoke_iiii:vb,invoke_iiiidddiiiii:hv,invoke_iiiii:Ab,invoke_iiiiid:Uv,invoke_iiiiii:Av,invoke_iiiiiii:xv,invoke_iiiiiiii:bv,invoke_iiiiiiiidd:Dv,invoke_iiiiiiiii:ev,invoke_iiiiiiiiid:Kv,invoke_iiiiiiiiii:Ev,invoke_iiiiiiiiiidddiiiiiiiii:Gb,invoke_iiiiiiiiiidddiiiiiiiiii:Hb,invoke_iiiiiiiiiii:Mv,invoke_iiiiiiiiiiii:s1,invoke_iiiiiiiiiiiii:i1,invoke_iiij:Tv,invoke_iiji:wv,invoke_j:t1,invoke_ji:Xv,invoke_jiiii:Rv,invoke_jij:Hv,invoke_v:bb,invoke_vi:_b,invoke_vid:yv,invoke_viddd:Cv,invoke_vidddd:Pv,invoke_vidi:nv,invoke_vidiii:Bb,invoke_vif:Qv,invoke_vii:xb,invoke_viid:Zb,invoke_viiddii:lv,invoke_viidi:Jb,invoke_viidii:Pb,invoke_viidiii:gv,invoke_viidiiid:pv,invoke_viidiiiii:zb,invoke_viidiiiiidi:_v,invoke_viidiiiiiiii:Ob,invoke_viii:mb,invoke_viiid:Fb,invoke_viiidd:Lv,invoke_viiidi:Yb,invoke_viiididdddddd:mv,invoke_viiidiiiiiiii:fv,invoke_viiii:Eb,invoke_viiiid:Nv,invoke_viiiiddddii:kv,invoke_viiiidi:Yv,invoke_viiiifi:Jv,invoke_viiiii:yb,invoke_viiiiid:Lb,invoke_viiiiidd:Ov,invoke_viiiiii:wb,invoke_viiiiiii:Cb,invoke_viiiiiiii:Qb,invoke_viiiiiiiii:Fv,invoke_viiiiiiiiii:zv,invoke_viiiiiiiiiidddiiiiiiiii:uv,invoke_viiiiiiiiiidddiiiiiiiiii:dv,invoke_viiiiiiiiiiid:Db,invoke_viiiiiiiiiiii:Wv,invoke_viiiiiiiiiiiii:qv,invoke_viiiiiiiiiiiiii:Vv,invoke_viiiiiiiiiiiiiii:a1,invoke_viiiiiiiiiiiiiiiiii:jv,invoke_viiij:Tb,invoke_viij:e1,invoke_viijii:n1,invoke_vij:Gv,invoke_vijji:Iv,llvm_eh_typeid_for:$_},Dr=await ke();function pb(o,c,f){var g=Q();try{return Re(o)(c,f)}catch(x){if(J(g),!(x instanceof B))throw x;Ae(1,0)}}function mb(o,c,f,g){var x=Q();try{Re(o)(c,f,g)}catch(w){if(J(x),!(w instanceof B))throw w;Ae(1,0)}}function gb(o,c){var f=Q();try{return Re(o)(c)}catch(g){if(J(f),!(g instanceof B))throw g;Ae(1,0)}}function _b(o,c){var f=Q();try{Re(o)(c)}catch(g){if(J(f),!(g instanceof B))throw g;Ae(1,0)}}function bb(o){var c=Q();try{Re(o)()}catch(f){if(J(c),!(f instanceof B))throw f;Ae(1,0)}}function vb(o,c,f,g){var x=Q();try{return Re(o)(c,f,g)}catch(w){if(J(x),!(w instanceof B))throw w;Ae(1,0)}}function yb(o,c,f,g,x,w){var C=Q();try{Re(o)(c,f,g,x,w)}catch(L){if(J(C),!(L instanceof B))throw L;Ae(1,0)}}function xb(o,c,f){var g=Q();try{Re(o)(c,f)}catch(x){if(J(g),!(x instanceof B))throw x;Ae(1,0)}}function Sb(o,c,f,g,x,w){var C=Q();try{return Re(o)(c,f,g,x,w)}catch(L){if(J(C),!(L instanceof B))throw L;Ae(1,0)}}function Mb(o){var c=Q();try{return Re(o)()}catch(f){if(J(c),!(f instanceof B))throw f;Ae(1,0)}}function wb(o,c,f,g,x,w,C){var L=Q();try{Re(o)(c,f,g,x,w,C)}catch(O){if(J(L),!(O instanceof B))throw O;Ae(1,0)}}function Eb(o,c,f,g,x){var w=Q();try{Re(o)(c,f,g,x)}catch(C){if(J(w),!(C instanceof B))throw C;Ae(1,0)}}function Tb(o,c,f,g,x){var w=Q();try{Re(o)(c,f,g,x)}catch(C){if(J(w),!(C instanceof B))throw C;Ae(1,0)}}function Ab(o,c,f,g,x){var w=Q();try{return Re(o)(c,f,g,x)}catch(C){if(J(w),!(C instanceof B))throw C;Ae(1,0)}}function Rb(o,c,f,g){var x=Q();try{return Re(o)(c,f,g)}catch(w){if(J(x),!(w instanceof B))throw w;Ae(1,0)}}function Cb(o,c,f,g,x,w,C,L){var O=Q();try{Re(o)(c,f,g,x,w,C,L)}catch(Y){if(J(O),!(Y instanceof B))throw Y;Ae(1,0)}}function Pb(o,c,f,g,x,w){var C=Q();try{Re(o)(c,f,g,x,w)}catch(L){if(J(C),!(L instanceof B))throw L;Ae(1,0)}}function Ib(o,c,f,g,x,w,C){var L=Q();try{return Re(o)(c,f,g,x,w,C)}catch(O){if(J(L),!(O instanceof B))throw O;Ae(1,0)}}function Lb(o,c,f,g,x,w,C){var L=Q();try{Re(o)(c,f,g,x,w,C)}catch(O){if(J(L),!(O instanceof B))throw O;Ae(1,0)}}function Fb(o,c,f,g,x){var w=Q();try{Re(o)(c,f,g,x)}catch(C){if(J(w),!(C instanceof B))throw C;Ae(1,0)}}function Db(o,c,f,g,x,w,C,L,O,Y,te,le,pe){var me=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y,te,le,pe)}catch(Se){if(J(me),!(Se instanceof B))throw Se;Ae(1,0)}}function Nb(o,c,f,g,x,w,C,L,O,Y){var te=Q();try{return Re(o)(c,f,g,x,w,C,L,O,Y)}catch(le){if(J(te),!(le instanceof B))throw le;Ae(1,0)}}function kb(o,c,f,g,x,w,C,L,O,Y,te,le,pe){var me=Q();try{return Re(o)(c,f,g,x,w,C,L,O,Y,te,le,pe)}catch(Se){if(J(me),!(Se instanceof B))throw Se;Ae(1,0)}}function Ub(o,c,f,g,x,w,C){var L=Q();try{return Re(o)(c,f,g,x,w,C)}catch(O){if(J(L),!(O instanceof B))throw O;Ae(1,0)}}function Ob(o,c,f,g,x,w,C,L,O,Y,te,le){var pe=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y,te,le)}catch(me){if(J(pe),!(me instanceof B))throw me;Ae(1,0)}}function Bb(o,c,f,g,x,w){var C=Q();try{Re(o)(c,f,g,x,w)}catch(L){if(J(C),!(L instanceof B))throw L;Ae(1,0)}}function zb(o,c,f,g,x,w,C,L,O){var Y=Q();try{Re(o)(c,f,g,x,w,C,L,O)}catch(te){if(J(Y),!(te instanceof B))throw te;Ae(1,0)}}function Gb(o,c,f,g,x,w,C,L,O,Y,te,le,pe,me,Se,it,yt,vt,qt,Lt,yn,rn){var Sn=Q();try{return Re(o)(c,f,g,x,w,C,L,O,Y,te,le,pe,me,Se,it,yt,vt,qt,Lt,yn,rn)}catch(Gt){if(J(Sn),!(Gt instanceof B))throw Gt;Ae(1,0)}}function Hb(o,c,f,g,x,w,C,L,O,Y,te,le,pe,me,Se,it,yt,vt,qt,Lt,yn,rn,Sn){var Gt=Q();try{return Re(o)(c,f,g,x,w,C,L,O,Y,te,le,pe,me,Se,it,yt,vt,qt,Lt,yn,rn,Sn)}catch(Si){if(J(Gt),!(Si instanceof B))throw Si;Ae(1,0)}}function Vb(o,c,f,g,x,w,C,L,O,Y,te,le){var pe=Q();try{return Re(o)(c,f,g,x,w,C,L,O,Y,te,le)}catch(me){if(J(pe),!(me instanceof B))throw me;Ae(1,0)}}function Wb(o,c,f,g,x,w,C){var L=Q();try{return Re(o)(c,f,g,x,w,C)}catch(O){if(J(L),!(O instanceof B))throw O;Ae(1,0)}}function qb(o,c,f,g,x,w,C,L,O,Y,te,le){var pe=Q();try{return Re(o)(c,f,g,x,w,C,L,O,Y,te,le)}catch(me){if(J(pe),!(me instanceof B))throw me;Ae(1,0)}}function jb(o,c,f,g,x,w){var C=Q();try{return Re(o)(c,f,g,x,w)}catch(L){if(J(C),!(L instanceof B))throw L;Ae(1,0)}}function Xb(o,c,f,g,x,w,C,L,O,Y){var te=Q();try{return Re(o)(c,f,g,x,w,C,L,O,Y)}catch(le){if(J(te),!(le instanceof B))throw le;Ae(1,0)}}function Kb(o,c,f,g){var x=Q();try{return Re(o)(c,f,g)}catch(w){if(J(x),!(w instanceof B))throw w;Ae(1,0)}}function $b(o,c,f){var g=Q();try{return Re(o)(c,f)}catch(x){if(J(g),!(x instanceof B))throw x;Ae(1,0)}}function Yb(o,c,f,g,x,w){var C=Q();try{Re(o)(c,f,g,x,w)}catch(L){if(J(C),!(L instanceof B))throw L;Ae(1,0)}}function Jb(o,c,f,g,x){var w=Q();try{Re(o)(c,f,g,x)}catch(C){if(J(w),!(C instanceof B))throw C;Ae(1,0)}}function Zb(o,c,f,g){var x=Q();try{Re(o)(c,f,g)}catch(w){if(J(x),!(w instanceof B))throw w;Ae(1,0)}}function Qb(o,c,f,g,x,w,C,L,O){var Y=Q();try{Re(o)(c,f,g,x,w,C,L,O)}catch(te){if(J(Y),!(te instanceof B))throw te;Ae(1,0)}}function ev(o,c,f,g,x,w,C,L,O){var Y=Q();try{return Re(o)(c,f,g,x,w,C,L,O)}catch(te){if(J(Y),!(te instanceof B))throw te;Ae(1,0)}}function tv(o,c,f,g,x,w,C){var L=Q();try{return Re(o)(c,f,g,x,w,C)}catch(O){if(J(L),!(O instanceof B))throw O;Ae(1,0)}}function nv(o,c,f,g){var x=Q();try{Re(o)(c,f,g)}catch(w){if(J(x),!(w instanceof B))throw w;Ae(1,0)}}function iv(o,c,f,g,x){var w=Q();try{return Re(o)(c,f,g,x)}catch(C){if(J(w),!(C instanceof B))throw C;Ae(1,0)}}function rv(o,c,f,g,x){var w=Q();try{return Re(o)(c,f,g,x)}catch(C){if(J(w),!(C instanceof B))throw C;Ae(1,0)}}function sv(o,c,f,g){var x=Q();try{return Re(o)(c,f,g)}catch(w){if(J(x),!(w instanceof B))throw w;Ae(1,0)}}function av(o,c,f,g,x,w){var C=Q();try{return Re(o)(c,f,g,x,w)}catch(L){if(J(C),!(L instanceof B))throw L;Ae(1,0)}}function ov(o,c){var f=Q();try{return Re(o)(c)}catch(g){if(J(f),!(g instanceof B))throw g;Ae(1,0)}}function cv(o,c,f,g,x,w,C,L){var O=Q();try{return Re(o)(c,f,g,x,w,C,L)}catch(Y){if(J(O),!(Y instanceof B))throw Y;Ae(1,0)}}function lv(o,c,f,g,x,w,C){var L=Q();try{Re(o)(c,f,g,x,w,C)}catch(O){if(J(L),!(O instanceof B))throw O;Ae(1,0)}}function hv(o,c,f,g,x,w,C,L,O,Y,te,le){var pe=Q();try{return Re(o)(c,f,g,x,w,C,L,O,Y,te,le)}catch(me){if(J(pe),!(me instanceof B))throw me;Ae(1,0)}}function uv(o,c,f,g,x,w,C,L,O,Y,te,le,pe,me,Se,it,yt,vt,qt,Lt,yn,rn,Sn){var Gt=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y,te,le,pe,me,Se,it,yt,vt,qt,Lt,yn,rn,Sn)}catch(Si){if(J(Gt),!(Si instanceof B))throw Si;Ae(1,0)}}function dv(o,c,f,g,x,w,C,L,O,Y,te,le,pe,me,Se,it,yt,vt,qt,Lt,yn,rn,Sn,Gt){var Si=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y,te,le,pe,me,Se,it,yt,vt,qt,Lt,yn,rn,Sn,Gt)}catch(cf){if(J(Si),!(cf instanceof B))throw cf;Ae(1,0)}}function fv(o,c,f,g,x,w,C,L,O,Y,te,le,pe){var me=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y,te,le,pe)}catch(Se){if(J(me),!(Se instanceof B))throw Se;Ae(1,0)}}function pv(o,c,f,g,x,w,C,L){var O=Q();try{Re(o)(c,f,g,x,w,C,L)}catch(Y){if(J(O),!(Y instanceof B))throw Y;Ae(1,0)}}function mv(o,c,f,g,x,w,C,L,O,Y,te,le,pe){var me=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y,te,le,pe)}catch(Se){if(J(me),!(Se instanceof B))throw Se;Ae(1,0)}}function gv(o,c,f,g,x,w,C){var L=Q();try{Re(o)(c,f,g,x,w,C)}catch(O){if(J(L),!(O instanceof B))throw O;Ae(1,0)}}function _v(o,c,f,g,x,w,C,L,O,Y,te){var le=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y,te)}catch(pe){if(J(le),!(pe instanceof B))throw pe;Ae(1,0)}}function bv(o,c,f,g,x,w,C,L){var O=Q();try{return Re(o)(c,f,g,x,w,C,L)}catch(Y){if(J(O),!(Y instanceof B))throw Y;Ae(1,0)}}function vv(o,c,f){var g=Q();try{return Re(o)(c,f)}catch(x){if(J(g),!(x instanceof B))throw x;Ae(1,0)}}function yv(o,c,f){var g=Q();try{Re(o)(c,f)}catch(x){if(J(g),!(x instanceof B))throw x;Ae(1,0)}}function xv(o,c,f,g,x,w,C){var L=Q();try{return Re(o)(c,f,g,x,w,C)}catch(O){if(J(L),!(O instanceof B))throw O;Ae(1,0)}}function Sv(o,c){var f=Q();try{return Re(o)(c)}catch(g){if(J(f),!(g instanceof B))throw g;Ae(1,0)}}function Mv(o,c,f,g,x,w,C,L,O,Y,te){var le=Q();try{return Re(o)(c,f,g,x,w,C,L,O,Y,te)}catch(pe){if(J(le),!(pe instanceof B))throw pe;Ae(1,0)}}function wv(o,c,f,g){var x=Q();try{return Re(o)(c,f,g)}catch(w){if(J(x),!(w instanceof B))throw w;Ae(1,0)}}function Ev(o,c,f,g,x,w,C,L,O,Y){var te=Q();try{return Re(o)(c,f,g,x,w,C,L,O,Y)}catch(le){if(J(te),!(le instanceof B))throw le;Ae(1,0)}}function Tv(o,c,f,g){var x=Q();try{return Re(o)(c,f,g)}catch(w){if(J(x),!(w instanceof B))throw w;Ae(1,0)}}function Av(o,c,f,g,x,w){var C=Q();try{return Re(o)(c,f,g,x,w)}catch(L){if(J(C),!(L instanceof B))throw L;Ae(1,0)}}function Rv(o,c,f,g,x){var w=Q();try{return Re(o)(c,f,g,x)}catch(C){if(J(w),!(C instanceof B))throw C;return Ae(1,0),0n}}function Cv(o,c,f,g,x){var w=Q();try{Re(o)(c,f,g,x)}catch(C){if(J(w),!(C instanceof B))throw C;Ae(1,0)}}function Pv(o,c,f,g,x,w){var C=Q();try{Re(o)(c,f,g,x,w)}catch(L){if(J(C),!(L instanceof B))throw L;Ae(1,0)}}function Iv(o,c,f,g,x){var w=Q();try{Re(o)(c,f,g,x)}catch(C){if(J(w),!(C instanceof B))throw C;Ae(1,0)}}function Lv(o,c,f,g,x,w){var C=Q();try{Re(o)(c,f,g,x,w)}catch(L){if(J(C),!(L instanceof B))throw L;Ae(1,0)}}function Fv(o,c,f,g,x,w,C,L,O,Y){var te=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y)}catch(le){if(J(te),!(le instanceof B))throw le;Ae(1,0)}}function Dv(o,c,f,g,x,w,C,L,O,Y){var te=Q();try{return Re(o)(c,f,g,x,w,C,L,O,Y)}catch(le){if(J(te),!(le instanceof B))throw le;Ae(1,0)}}function Nv(o,c,f,g,x,w){var C=Q();try{Re(o)(c,f,g,x,w)}catch(L){if(J(C),!(L instanceof B))throw L;Ae(1,0)}}function kv(o,c,f,g,x,w,C,L,O,Y,te){var le=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y,te)}catch(pe){if(J(le),!(pe instanceof B))throw pe;Ae(1,0)}}function Uv(o,c,f,g,x,w){var C=Q();try{return Re(o)(c,f,g,x,w)}catch(L){if(J(C),!(L instanceof B))throw L;Ae(1,0)}}function Ov(o,c,f,g,x,w,C,L){var O=Q();try{Re(o)(c,f,g,x,w,C,L)}catch(Y){if(J(O),!(Y instanceof B))throw Y;Ae(1,0)}}function Bv(o,c,f,g){var x=Q();try{return Re(o)(c,f,g)}catch(w){if(J(x),!(w instanceof B))throw w;Ae(1,0)}}function zv(o,c,f,g,x,w,C,L,O,Y,te){var le=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y,te)}catch(pe){if(J(le),!(pe instanceof B))throw pe;Ae(1,0)}}function Gv(o,c,f){var g=Q();try{Re(o)(c,f)}catch(x){if(J(g),!(x instanceof B))throw x;Ae(1,0)}}function Hv(o,c,f){var g=Q();try{return Re(o)(c,f)}catch(x){if(J(g),!(x instanceof B))throw x;return Ae(1,0),0n}}function Vv(o,c,f,g,x,w,C,L,O,Y,te,le,pe,me,Se){var it=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y,te,le,pe,me,Se)}catch(yt){if(J(it),!(yt instanceof B))throw yt;Ae(1,0)}}function Wv(o,c,f,g,x,w,C,L,O,Y,te,le,pe){var me=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y,te,le,pe)}catch(Se){if(J(me),!(Se instanceof B))throw Se;Ae(1,0)}}function qv(o,c,f,g,x,w,C,L,O,Y,te,le,pe,me){var Se=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y,te,le,pe,me)}catch(it){if(J(Se),!(it instanceof B))throw it;Ae(1,0)}}function jv(o,c,f,g,x,w,C,L,O,Y,te,le,pe,me,Se,it,yt,vt,qt){var Lt=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y,te,le,pe,me,Se,it,yt,vt,qt)}catch(yn){if(J(Lt),!(yn instanceof B))throw yn;Ae(1,0)}}function Xv(o,c){var f=Q();try{return Re(o)(c)}catch(g){if(J(f),!(g instanceof B))throw g;return Ae(1,0),0n}}function Kv(o,c,f,g,x,w,C,L,O,Y){var te=Q();try{return Re(o)(c,f,g,x,w,C,L,O,Y)}catch(le){if(J(te),!(le instanceof B))throw le;Ae(1,0)}}function $v(o,c,f){var g=Q();try{return Re(o)(c,f)}catch(x){if(J(g),!(x instanceof B))throw x;Ae(1,0)}}function Yv(o,c,f,g,x,w,C){var L=Q();try{Re(o)(c,f,g,x,w,C)}catch(O){if(J(L),!(O instanceof B))throw O;Ae(1,0)}}function Jv(o,c,f,g,x,w,C){var L=Q();try{Re(o)(c,f,g,x,w,C)}catch(O){if(J(L),!(O instanceof B))throw O;Ae(1,0)}}function Zv(o,c,f){var g=Q();try{return Re(o)(c,f)}catch(x){if(J(g),!(x instanceof B))throw x;Ae(1,0)}}function Qv(o,c,f){var g=Q();try{Re(o)(c,f)}catch(x){if(J(g),!(x instanceof B))throw x;Ae(1,0)}}function e1(o,c,f,g){var x=Q();try{Re(o)(c,f,g)}catch(w){if(J(x),!(w instanceof B))throw w;Ae(1,0)}}function t1(o){var c=Q();try{return Re(o)()}catch(f){if(J(c),!(f instanceof B))throw f;return Ae(1,0),0n}}function n1(o,c,f,g,x,w){var C=Q();try{Re(o)(c,f,g,x,w)}catch(L){if(J(C),!(L instanceof B))throw L;Ae(1,0)}}function i1(o,c,f,g,x,w,C,L,O,Y,te,le,pe){var me=Q();try{return Re(o)(c,f,g,x,w,C,L,O,Y,te,le,pe)}catch(Se){if(J(me),!(Se instanceof B))throw Se;Ae(1,0)}}function r1(o,c,f,g){var x=Q();try{return Re(o)(c,f,g)}catch(w){if(J(x),!(w instanceof B))throw w;Ae(1,0)}}function s1(o,c,f,g,x,w,C,L,O,Y,te,le){var pe=Q();try{return Re(o)(c,f,g,x,w,C,L,O,Y,te,le)}catch(me){if(J(pe),!(me instanceof B))throw me;Ae(1,0)}}function a1(o,c,f,g,x,w,C,L,O,Y,te,le,pe,me,Se,it){var yt=Q();try{Re(o)(c,f,g,x,w,C,L,O,Y,te,le,pe,me,Se,it)}catch(vt){if(J(yt),!(vt instanceof B))throw vt;Ae(1,0)}}var of;function o1(){Zd(),k()}function Vh(){if(mt>0){At=Vh;return}if(o1(),ot(),mt>0){At=Vh;return}function o(){E(!of),of=!0,t.calledRun=!0,!I&&(Ye(),se?.(t),t.onRuntimeInitialized?.(),Z("onRuntimeInitialized"),E(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),gt())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),o()},1)):o(),V()}function c1(){var o=P,c=A,f=!1;P=A=g=>{f=!0};try{zh(0),["stdout","stderr"].forEach(g=>{var x=R.analyzePath("/dev/"+g);if(x){var w=x.object,C=w.rdev,L=ae.ttys[C];L?.output?.length&&(f=!0)}})}catch{}P=o,A=c,f&&Be("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function l1(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();Z("preInit")}l1(),Vh(),Ie?e=t:e=new Promise((o,c)=>{se=o,Me=c});for(let o of Object.keys(t))o in r||Object.defineProperty(r,o,{configurable:!0,get(){Te(`Access to module property ('${o}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),lf=h1;var op=0,ku=1,cp=2;var ar=1,lp=2,Qs=3,Li=0,wn=1,Zn=2,$r=0,ea=1,Uu=2,Ou=3,Bu=4,hp=5;var Yr=100,up=101,dp=102,fp=103,pp=104,mp=200,gp=201,_p=202,bp=203,zu=204,Gu=205,vp=206,yp=207,xp=208,Sp=209,Mp=210,wp=211,Ep=212,Tp=213,Ap=214,Xc=0,Kc=1,$c=2,Rs=3,Yc=4,Jc=5,Zc=6,Qc=7,Hu=0,Rp=1,Cp=2,Fi=0,Vu=1,Wu=2,qu=3,ju=4,Xu=5,Ku=6,Jr=7,vu="attached",Pp="detached",$u=300,or=301,Mr=302,bo=303,vo=304,br=1e3,$n=1001,Cs=1002,Kt=1003,ta=1004;var yo=1005;var dn=1006,wl=1007;var Di=1008;var kn=1009,Yu=1010,Ju=1011,na=1012,El=1013,hi=1014,An=1015,ui=1016,Tl=1017,Al=1018,Zr=1020,Zu=35902,Qu=35899,e0=1021,t0=1022,Qn=1023,Ti=1026,Ni=1027,Rl=1028,Cl=1029,wr=1030,Pl=1031;var Il=1033,xo=33776,So=33777,Mo=33778,wo=33779,Ll=35840,Fl=35841,Dl=35842,Nl=35843,kl=36196,Ul=37492,Ol=37496,Bl=37488,zl=37489,Eo=37490,Gl=37491,Hl=37808,Vl=37809,Wl=37810,ql=37811,jl=37812,Xl=37813,Kl=37814,$l=37815,Yl=37816,Jl=37817,Zl=37818,Ql=37819,eh=37820,th=37821,nh=36492,ih=36494,rh=36495,sh=36283,ah=36284,To=36285,oh=36286;var Gr=2300,Hr=2301,qc=2302,yu=2303,xu=2400,Su=2401,Mu=2402,Ip=2500;var n0=0,Ao=1,ia=2,Lp=3200;var ch=0,Fp=1,cr="",Yt="srgb",In="srgb-linear",Oa="linear",Ht="srgb";var jc=7680;var Dp=519,Np=512,kp=513,Up=514,i0=515,Op=516,Bp=517,r0=518,s0=519,a0=35044;var o0="300 es",Yn=2e3,Ps=2001;function u1(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var d1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(d1.Float16Array=Float16Array);function f1(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Is(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function zp(){let r=Is("canvas");return r.style.display="block",r}var hf={},Ls=null;function Ba(...r){let e="THREE."+r.shift();Ls?Ls("log",e,...r):console.log(e,...r)}function Gp(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function et(...r){r=Gp(r);let e="THREE."+r.shift();if(Ls)Ls("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function ht(...r){r=Gp(r);let e="THREE."+r.shift();if(Ls)Ls("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Jn(...r){let e=r.join(" ");e in hf||(hf[e]=!0,et(...r))}function Hp(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Vp={[Xc]:Xc,[$c]:Zc,[Yc]:Yc,[Rs]:Jc,[Kc]:Kc,[Zc]:$c,[Qc]:Qc,[Jc]:Rs},Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=1234567,Da=Math.PI/180,Vr=180/Math.PI;function di(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[r&255]+En[r>>8&255]+En[r>>16&255]+En[r>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function St(r,e,t){return Math.max(e,Math.min(t,r))}function c0(r,e){return(r%e+e)%e}function p1(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function m1(r,e,t){return r!==e?(t-r)/(e-r):0}function Na(r,e,t){return(1-t)*r+t*e}function g1(r,e,t,n){return Na(r,e,1-Math.exp(-t*n))}function _1(r,e=1){return e-Math.abs(c0(r,e*2)-e)}function b1(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function v1(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function y1(r,e){return r+Math.floor(Math.random()*(e-r+1))}function x1(r,e){return r+Math.random()*(e-r)}function S1(r){return r*(.5-Math.random())}function M1(r){r!==void 0&&(uf=r);let e=uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function w1(r){return r*Da}function E1(r){return r*Vr}function T1(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function A1(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Ro(r){return Math.pow(2,Math.floor(Math.log2(r)))}function R1(r,e,t,n,i){let s=Math.cos,a=Math.sin,l=s(t/2),h=a(t/2),u=s((e+n)/2),d=a((e+n)/2),p=s((e-n)/2),m=a((e-n)/2),_=s((n-e)/2),b=a((n-e)/2);switch(i){case"XYX":r.set(l*d,h*p,h*m,l*u);break;case"YZY":r.set(h*m,l*d,h*p,l*u);break;case"ZXZ":r.set(h*p,h*m,l*d,l*u);break;case"XZX":r.set(l*d,h*b,h*_,l*u);break;case"YXY":r.set(h*_,l*d,h*b,l*u);break;case"ZYZ":r.set(h*b,h*_,l*d,l*u);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function lh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function l0(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function h0(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var hh={DEG2RAD:Da,RAD2DEG:Vr,generateUUID:di,clamp:St,euclideanModulo:c0,mapLinear:p1,inverseLerp:m1,lerp:Na,damp:g1,pingpong:_1,smoothstep:b1,smootherstep:v1,randInt:y1,randFloat:x1,randFloatSpread:S1,seededRandom:M1,degToRad:w1,radToDeg:E1,isPowerOfTwo:T1,ceilPowerOfTwo:A1,floorPowerOfTwo:Ro,setQuaternionFromProperEuler:R1,normalize:h0,denormalize:l0},Le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,l){let h=n[i+0],u=n[i+1],d=n[i+2],p=n[i+3],m=s[a+0],_=s[a+1],b=s[a+2],M=s[a+3];if(p!==M||h!==m||u!==_||d!==b){let y=h*m+u*_+d*b+p*M;y<0&&(m=-m,_=-_,b=-b,M=-M,y=-y);let v=1-l;if(y<.9995){let T=Math.acos(y),P=Math.sin(T);v=Math.sin(v*T)/P,l=Math.sin(l*T)/P,h=h*v+m*l,u=u*v+_*l,d=d*v+b*l,p=p*v+M*l}else{h=h*v+m*l,u=u*v+_*l,d=d*v+b*l,p=p*v+M*l;let T=1/Math.sqrt(h*h+u*u+d*d+p*p);h*=T,u*=T,d*=T,p*=T}}e[t]=h,e[t+1]=u,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,i,s,a){let l=n[i],h=n[i+1],u=n[i+2],d=n[i+3],p=s[a],m=s[a+1],_=s[a+2],b=s[a+3];return e[t]=l*b+d*p+h*_-u*m,e[t+1]=h*b+d*m+u*p-l*_,e[t+2]=u*b+d*_+l*m-h*p,e[t+3]=d*b-l*p-h*m-u*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,l=Math.cos,h=Math.sin,u=l(n/2),d=l(i/2),p=l(s/2),m=h(n/2),_=h(i/2),b=h(s/2);switch(a){case"XYZ":this._x=m*d*p+u*_*b,this._y=u*_*p-m*d*b,this._z=u*d*b+m*_*p,this._w=u*d*p-m*_*b;break;case"YXZ":this._x=m*d*p+u*_*b,this._y=u*_*p-m*d*b,this._z=u*d*b-m*_*p,this._w=u*d*p+m*_*b;break;case"ZXY":this._x=m*d*p-u*_*b,this._y=u*_*p+m*d*b,this._z=u*d*b+m*_*p,this._w=u*d*p-m*_*b;break;case"ZYX":this._x=m*d*p-u*_*b,this._y=u*_*p+m*d*b,this._z=u*d*b-m*_*p,this._w=u*d*p+m*_*b;break;case"YZX":this._x=m*d*p+u*_*b,this._y=u*_*p+m*d*b,this._z=u*d*b-m*_*p,this._w=u*d*p-m*_*b;break;case"XZY":this._x=m*d*p-u*_*b,this._y=u*_*p-m*d*b,this._z=u*d*b+m*_*p,this._w=u*d*p+m*_*b;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],l=t[5],h=t[9],u=t[2],d=t[6],p=t[10],m=n+l+p;if(m>0){let _=.5/Math.sqrt(m+1);this._w=.25/_,this._x=(d-h)*_,this._y=(s-u)*_,this._z=(a-i)*_}else if(n>l&&n>p){let _=2*Math.sqrt(1+n-l-p);this._w=(d-h)/_,this._x=.25*_,this._y=(i+a)/_,this._z=(s+u)/_}else if(l>p){let _=2*Math.sqrt(1+l-n-p);this._w=(s-u)/_,this._x=(i+a)/_,this._y=.25*_,this._z=(h+d)/_}else{let _=2*Math.sqrt(1+p-n-l);this._w=(a-i)/_,this._x=(s+u)/_,this._y=(h+d)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,l=t._x,h=t._y,u=t._z,d=t._w;return this._x=n*d+a*l+i*u-s*h,this._y=i*d+a*h+s*l-n*u,this._z=s*d+a*u+n*h-i*l,this._w=a*d-n*l-i*h-s*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,i=-i,s=-s,a=-a,l=-l);let h=1-t;if(l<.9995){let u=Math.acos(l),d=Math.sin(u);h=Math.sin(h*u)/d,t=Math.sin(t*u)/d,this._x=this._x*h+n*t,this._y=this._y*h+i*t,this._z=this._z*h+s*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+i*t,this._z=this._z*h+s*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,l=e.z,h=e.w,u=2*(a*i-l*n),d=2*(l*t-s*i),p=2*(s*n-a*t);return this.x=t+h*u+a*p-l*d,this.y=n+h*d+l*u-s*p,this.z=i+h*p+s*d-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,l=t.y,h=t.z;return this.x=i*h-s*l,this.y=s*a-n*h,this.z=n*l-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wh.copy(this).projectOnVector(e),this.sub(Wh)}reflect(e){return this.sub(Wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wh=new H,df=new Gn,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,a,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,l,h,u)}set(e,t,n,i,s,a,l,h,u){let d=this.elements;return d[0]=e,d[1]=i,d[2]=l,d[3]=t,d[4]=s,d[5]=h,d[6]=n,d[7]=a,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],l=n[3],h=n[6],u=n[1],d=n[4],p=n[7],m=n[2],_=n[5],b=n[8],M=i[0],y=i[3],v=i[6],T=i[1],P=i[4],A=i[7],N=i[2],I=i[5],S=i[8];return s[0]=a*M+l*T+h*N,s[3]=a*y+l*P+h*I,s[6]=a*v+l*A+h*S,s[1]=u*M+d*T+p*N,s[4]=u*y+d*P+p*I,s[7]=u*v+d*A+p*S,s[2]=m*M+_*T+b*N,s[5]=m*y+_*P+b*I,s[8]=m*v+_*A+b*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],h=e[6],u=e[7],d=e[8];return t*a*d-t*l*u-n*s*d+n*l*h+i*s*u-i*a*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],h=e[6],u=e[7],d=e[8],p=d*a-l*u,m=l*h-d*s,_=u*s-a*h,b=t*p+n*m+i*_;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/b;return e[0]=p*M,e[1]=(i*u-d*n)*M,e[2]=(l*n-i*a)*M,e[3]=m*M,e[4]=(d*t-i*h)*M,e[5]=(i*s-l*t)*M,e[6]=_*M,e[7]=(n*h-u*t)*M,e[8]=(a*t-n*s)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,l){let h=Math.cos(s),u=Math.sin(s);return this.set(n*h,n*u,-n*(h*a+u*l)+a+e,-i*u,i*h,-i*(-u*a+h*l)+l+t,0,0,1),this}scale(e,t){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qh.makeScale(e,t)),this}rotate(e){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qh.makeRotation(-e)),this}translate(e,t){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qh=new ft,ff=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C1(){let r={enabled:!0,workingColorSpace:In,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ht&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ht&&(i.r=As(i.r),i.g=As(i.g),i.b=As(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===cr?Oa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[In]:{primaries:e,whitePoint:n,transfer:Oa,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:Ht,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),r}var Et=C1();function $i(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function As(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var fs,el=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Is("canvas")),fs.width=e.width,fs.height=e.height;let i=fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Is("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=$i(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},P1=0,Fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?s.push(jh(i[a].image)):s.push(jh(i[a]))}else s=jh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function jh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?el.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var I1=0,Xh=new H,fn=class r extends Ai{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=$n,i=$n,s=dn,a=Di,l=Qn,h=kn,u=r.DEFAULT_ANISOTROPY,d=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=di(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case br:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case br:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=$u;fn.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,h=e.elements,u=h[0],d=h[4],p=h[8],m=h[1],_=h[5],b=h[9],M=h[2],y=h[6],v=h[10];if(Math.abs(d-m)<.01&&Math.abs(p-M)<.01&&Math.abs(b-y)<.01){if(Math.abs(d+m)<.1&&Math.abs(p+M)<.1&&Math.abs(b+y)<.1&&Math.abs(u+_+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(u+1)/2,A=(_+1)/2,N=(v+1)/2,I=(d+m)/4,S=(p+M)/4,E=(b+y)/4;return P>A&&P>N?P<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(P),i=I/n,s=S/n):A>N?A<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(A),n=I/i,s=E/i):N<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(N),n=S/s,i=E/s),this.set(n,i,s,t),this}let T=Math.sqrt((y-b)*(y-b)+(p-M)*(p-M)+(m-d)*(m-d));return Math.abs(T)<.001&&(T=1),this.x=(y-b)/T,this.y=(p-M)/T,this.z=(m-d)/T,this.w=Math.acos((u+_+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends Ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new fn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let l=this.textures[s],h=l.images?l.images[0]:l.image;h.width=e,h.height=t,h.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=h.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},za=class extends fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dt=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,a,l,h,u,d,p,m,_,b,M,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,l,h,u,d,p,m,_,b,M,y)}set(e,t,n,i,s,a,l,h,u,d,p,m,_,b,M,y){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=l,v[13]=h,v[2]=u,v[6]=d,v[10]=p,v[14]=m,v[3]=_,v[7]=b,v[11]=M,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ps.setFromMatrixColumn(e,0).length(),s=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(i),u=Math.sin(i),d=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let m=a*d,_=a*p,b=l*d,M=l*p;t[0]=h*d,t[4]=-h*p,t[8]=u,t[1]=_+b*u,t[5]=m-M*u,t[9]=-l*h,t[2]=M-m*u,t[6]=b+_*u,t[10]=a*h}else if(e.order==="YXZ"){let m=h*d,_=h*p,b=u*d,M=u*p;t[0]=m+M*l,t[4]=b*l-_,t[8]=a*u,t[1]=a*p,t[5]=a*d,t[9]=-l,t[2]=_*l-b,t[6]=M+m*l,t[10]=a*h}else if(e.order==="ZXY"){let m=h*d,_=h*p,b=u*d,M=u*p;t[0]=m-M*l,t[4]=-a*p,t[8]=b+_*l,t[1]=_+b*l,t[5]=a*d,t[9]=M-m*l,t[2]=-a*u,t[6]=l,t[10]=a*h}else if(e.order==="ZYX"){let m=a*d,_=a*p,b=l*d,M=l*p;t[0]=h*d,t[4]=b*u-_,t[8]=m*u+M,t[1]=h*p,t[5]=M*u+m,t[9]=_*u-b,t[2]=-u,t[6]=l*h,t[10]=a*h}else if(e.order==="YZX"){let m=a*h,_=a*u,b=l*h,M=l*u;t[0]=h*d,t[4]=M-m*p,t[8]=b*p+_,t[1]=p,t[5]=a*d,t[9]=-l*d,t[2]=-u*d,t[6]=_*p+b,t[10]=m-M*p}else if(e.order==="XZY"){let m=a*h,_=a*u,b=l*h,M=l*u;t[0]=h*d,t[4]=-p,t[8]=u*d,t[1]=m*p+M,t[5]=a*d,t[9]=_*p-b,t[2]=b*p-_,t[6]=l*d,t[10]=M*p+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(L1,e,F1)}lookAt(e,t,n){let i=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),fr.crossVectors(n,Bn),fr.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),fr.crossVectors(n,Bn)),fr.normalize(),fc.crossVectors(Bn,fr),i[0]=fr.x,i[4]=fc.x,i[8]=Bn.x,i[1]=fr.y,i[5]=fc.y,i[9]=Bn.y,i[2]=fr.z,i[6]=fc.z,i[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],l=n[4],h=n[8],u=n[12],d=n[1],p=n[5],m=n[9],_=n[13],b=n[2],M=n[6],y=n[10],v=n[14],T=n[3],P=n[7],A=n[11],N=n[15],I=i[0],S=i[4],E=i[8],z=i[12],k=i[1],V=i[5],B=i[9],j=i[13],ee=i[2],re=i[6],Z=i[10],X=i[14],ce=i[3],oe=i[7],ge=i[11],Ee=i[15];return s[0]=a*I+l*k+h*ee+u*ce,s[4]=a*S+l*V+h*re+u*oe,s[8]=a*E+l*B+h*Z+u*ge,s[12]=a*z+l*j+h*X+u*Ee,s[1]=d*I+p*k+m*ee+_*ce,s[5]=d*S+p*V+m*re+_*oe,s[9]=d*E+p*B+m*Z+_*ge,s[13]=d*z+p*j+m*X+_*Ee,s[2]=b*I+M*k+y*ee+v*ce,s[6]=b*S+M*V+y*re+v*oe,s[10]=b*E+M*B+y*Z+v*ge,s[14]=b*z+M*j+y*X+v*Ee,s[3]=T*I+P*k+A*ee+N*ce,s[7]=T*S+P*V+A*re+N*oe,s[11]=T*E+P*B+A*Z+N*ge,s[15]=T*z+P*j+A*X+N*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],l=e[5],h=e[9],u=e[13],d=e[2],p=e[6],m=e[10],_=e[14],b=e[3],M=e[7],y=e[11],v=e[15],T=h*_-u*m,P=l*_-u*p,A=l*m-h*p,N=a*_-u*d,I=a*m-h*d,S=a*p-l*d;return t*(M*T-y*P+v*A)-n*(b*T-y*N+v*I)+i*(b*P-M*N+v*S)-s*(b*A-M*I+y*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],l=e[9],h=e[2],u=e[6],d=e[10];return t*(a*d-l*u)-n*(s*d-l*h)+i*(s*u-a*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],h=e[6],u=e[7],d=e[8],p=e[9],m=e[10],_=e[11],b=e[12],M=e[13],y=e[14],v=e[15],T=t*l-n*a,P=t*h-i*a,A=t*u-s*a,N=n*h-i*l,I=n*u-s*l,S=i*u-s*h,E=d*M-p*b,z=d*y-m*b,k=d*v-_*b,V=p*y-m*M,B=p*v-_*M,j=m*v-_*y,ee=T*j-P*B+A*V+N*k-I*z+S*E;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let re=1/ee;return e[0]=(l*j-h*B+u*V)*re,e[1]=(i*B-n*j-s*V)*re,e[2]=(M*S-y*I+v*N)*re,e[3]=(m*I-p*S-_*N)*re,e[4]=(h*k-a*j-u*z)*re,e[5]=(t*j-i*k+s*z)*re,e[6]=(y*A-b*S-v*P)*re,e[7]=(d*S-m*A+_*P)*re,e[8]=(a*B-l*k+u*E)*re,e[9]=(n*k-t*B-s*E)*re,e[10]=(b*I-M*A+v*T)*re,e[11]=(p*A-d*I-_*T)*re,e[12]=(l*z-a*V-h*E)*re,e[13]=(t*V-n*z+i*E)*re,e[14]=(M*P-b*N-y*T)*re,e[15]=(d*N-p*P+m*T)*re,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,l=e.y,h=e.z,u=s*a,d=s*l;return this.set(u*a+n,u*l-i*h,u*h+i*l,0,u*l+i*h,d*l+n,d*h-i*a,0,u*h-i*l,d*h+i*a,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,l=t._z,h=t._w,u=s+s,d=a+a,p=l+l,m=s*u,_=s*d,b=s*p,M=a*d,y=a*p,v=l*p,T=h*u,P=h*d,A=h*p,N=n.x,I=n.y,S=n.z;return i[0]=(1-(M+v))*N,i[1]=(_+A)*N,i[2]=(b-P)*N,i[3]=0,i[4]=(_-A)*I,i[5]=(1-(m+v))*I,i[6]=(y+T)*I,i[7]=0,i[8]=(b+P)*S,i[9]=(y-T)*S,i[10]=(1-(m+M))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ps.set(i[0],i[1],i[2]).length(),l=ps.set(i[4],i[5],i[6]).length(),h=ps.set(i[8],i[9],i[10]).length();s<0&&(a=-a),ai.copy(this);let u=1/a,d=1/l,p=1/h;return ai.elements[0]*=u,ai.elements[1]*=u,ai.elements[2]*=u,ai.elements[4]*=d,ai.elements[5]*=d,ai.elements[6]*=d,ai.elements[8]*=p,ai.elements[9]*=p,ai.elements[10]*=p,t.setFromRotationMatrix(ai),n.x=a,n.y=l,n.z=h,this}makePerspective(e,t,n,i,s,a,l=Yn,h=!1){let u=this.elements,d=2*s/(t-e),p=2*s/(n-i),m=(t+e)/(t-e),_=(n+i)/(n-i),b,M;if(h)b=s/(a-s),M=a*s/(a-s);else if(l===Yn)b=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(l===Ps)b=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=p,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=b,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,i,s,a,l=Yn,h=!1){let u=this.elements,d=2/(t-e),p=2/(n-i),m=-(t+e)/(t-e),_=-(n+i)/(n-i),b,M;if(h)b=1/(a-s),M=a/(a-s);else if(l===Yn)b=-2/(a-s),M=-(a+s)/(a-s);else if(l===Ps)b=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=0,u[12]=m,u[1]=0,u[5]=p,u[9]=0,u[13]=_,u[2]=0,u[6]=0,u[10]=b,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ps=new H,ai=new dt,L1=new H(0,0,0),F1=new H(1,1,1),fr=new H,fc=new H,Bn=new H,mf=new dt,gf=new Gn,Yi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],l=i[8],h=i[1],u=i[5],d=i[9],p=i[2],m=i[6],_=i[10];switch(t){case"XYZ":this._y=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,_),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,_),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(St(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,_),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-St(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,_),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(St(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(l,_));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-d,_),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gf.setFromEuler(this),this.setFromQuaternion(gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},D1=0,_f=new H,ms=new Gn,Vi=new dt,pc=new H,Ma=new H,N1=new H,k1=new Gn,bf=new H(1,0,0),vf=new H(0,1,0),yf=new H(0,0,1),xf={type:"added"},U1={type:"removed"},gs={type:"childadded",child:null},Kh={type:"childremoved",child:null},$h=!0,Yh=!0,an=class r extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new H,t=new Yi,n=new Gn,i=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dt},normalMatrix:{value:new ft}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=$h,this.matrixWorldAutoUpdate=Yh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(bf,e)}rotateY(e){return this.rotateOnAxis(vf,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return _f.copy(e).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bf,e)}translateY(e){return this.translateOnAxis(vf,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pc.copy(e):pc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Ma,pc,this.up):Vi.lookAt(pc,Ma,this.up),this.quaternion.setFromRotationMatrix(Vi),i&&(Vi.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(Vi),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),gs.child=e,this.dispatchEvent(gs),gs.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(U1),Kh.child=e,this.dispatchEvent(Kh),Kh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,e,N1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,k1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let p=h[u];s(e.shapes,p)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(s(e.materials,this.material[h]));i.material=l}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];i.animations.push(s(e.animations,h))}}if(t){let l=a(e.geometries),h=a(e.materials),u=a(e.textures),d=a(e.images),p=a(e.shapes),m=a(e.skeletons),_=a(e.animations),b=a(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),_.length>0&&(n.animations=_),b.length>0&&(n.nodes=b)}return n.object=i,n;function a(l){let h=[];for(let u in l){let d=l[u];delete d.metadata,h.push(d)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$h}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$h=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yh=e}};an.DEFAULT_UP=new H(0,1,0);var un=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},O1={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,l=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let M of e.hand.values()){let y=t.getJointPose(M,n),v=this._getHandJoint(u,M);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}let d=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=d.position.distanceTo(p.position),_=.02,b=.005;u.inputState.pinching&&m>_+b?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&m<=_-b&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(O1)))}return l!==null&&(l.visible=i!==null),h!==null&&(h.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function Jh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Et.workingColorSpace){if(e=c0(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Jh(a,s,e+1/3),this.g=Jh(a,s,e),this.b=Jh(a,s,e-1/3)}return Et.colorSpaceToWorking(this,i),this}setStyle(e,t=Yt){function n(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=Wp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Et.workingToColorSpace(Tn.copy(this),e),Math.round(St(Tn.r*255,0,255))*65536+Math.round(St(Tn.g*255,0,255))*256+Math.round(St(Tn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,i=Tn.g,s=Tn.b,a=Math.max(n,i,s),l=Math.min(n,i,s),h,u,d=(l+a)/2;if(l===a)h=0,u=0;else{let p=a-l;switch(u=d<=.5?p/(a+l):p/(2-a-l),a){case n:h=(i-s)/p+(i<s?6:0);break;case i:h=(s-n)/p+2;break;case s:h=(n-i)/p+4;break}h/=6}return e.h=h,e.s=u,e.l=d,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Yt){Et.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,i=Tn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Nr),oi.s===0&&(oi.h=Nr.h),Nr.s===0&&(Nr.h=oi.h);let n=Na(oi.h,Nr.h,t),i=Na(oi.s,Nr.s,t),s=Na(oi.l,Nr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new rt;rt.NAMES=Wp;var vr=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ci=new H,Wi=new H,Zh=new H,qi=new H,_s=new H,bs=new H,Sf=new H,Qh=new H,eu=new H,tu=new H,nu=new Nt,iu=new Nt,ru=new Nt,Ga=class r{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ci.subVectors(e,t),i.cross(ci);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ci.subVectors(i,t),Wi.subVectors(n,t),Zh.subVectors(e,t);let a=ci.dot(ci),l=ci.dot(Wi),h=ci.dot(Zh),u=Wi.dot(Wi),d=Wi.dot(Zh),p=a*u-l*l;if(p===0)return s.set(0,0,0),null;let m=1/p,_=(u*h-l*d)*m,b=(a*d-l*h)*m;return s.set(1-_-b,b,_)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,i,s,a,l,h){return this.getBarycoord(e,t,n,i,qi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,qi.x),h.addScaledVector(a,qi.y),h.addScaledVector(l,qi.z),h)}static getInterpolatedAttribute(e,t,n,i,s,a){return nu.setScalar(0),iu.setScalar(0),ru.setScalar(0),nu.fromBufferAttribute(e,t),iu.fromBufferAttribute(e,n),ru.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(nu,s.x),a.addScaledVector(iu,s.y),a.addScaledVector(ru,s.z),a}static isFrontFacing(e,t,n,i){return ci.subVectors(n,t),Wi.subVectors(e,t),ci.cross(Wi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),ci.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,l;_s.subVectors(i,n),bs.subVectors(s,n),Qh.subVectors(e,n);let h=_s.dot(Qh),u=bs.dot(Qh);if(h<=0&&u<=0)return t.copy(n);eu.subVectors(e,i);let d=_s.dot(eu),p=bs.dot(eu);if(d>=0&&p<=d)return t.copy(i);let m=h*p-d*u;if(m<=0&&h>=0&&d<=0&&h-d>0)return a=h/(h-d),t.copy(n).addScaledVector(_s,a);tu.subVectors(e,s);let _=_s.dot(tu),b=bs.dot(tu);if(b>=0&&_<=b)return t.copy(s);let M=_*u-h*b;if(M<=0&&u>=0&&b<=0)return l=u/(u-b),t.copy(n).addScaledVector(bs,l);let y=d*b-_*p;if(y<=0&&p-d>=0&&_-b>=0)return Sf.subVectors(s,i),l=(p-d)/(p-d+(_-b)),t.copy(i).addScaledVector(Sf,l);let v=1/(y+M+m);return a=M*v,l=m*v,t.copy(n).addScaledVector(_s,a).addScaledVector(bs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(s,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mc.copy(n.boundingBox)),mc.applyMatrix4(e.matrixWorld),this.union(mc)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wa),gc.subVectors(this.max,wa),vs.subVectors(e.a,wa),ys.subVectors(e.b,wa),xs.subVectors(e.c,wa),!su(B1,vs,ys,xs,gc)))return!1;pr.subVectors(ys,vs),mr.subVectors(xs,ys),kr.subVectors(vs,xs);let t=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-kr.z,kr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,kr.z,0,-kr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-kr.y,kr.x,0];return su(t,vs,ys,xs,gc)?(_c.crossVectors(pr,mr),t=[_c.x,_c.y,_c.z],su(t,vs,ys,xs,gc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new H,new H,new H,new H,new H,new H,new H,new H],li=new H,mc=new Vn,vs=new H,ys=new H,xs=new H,pr=new H,mr=new H,kr=new H,wa=new H,gc=new H,_c=new H,Ur=new H,B1=[1,0,0,0,1,0,0,0,1];function su(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ur.fromArray(r,s);let l=i.x*Math.abs(Ur.x)+i.y*Math.abs(Ur.y)+i.z*Math.abs(Ur.z),h=e.dot(Ur),u=t.dot(Ur),d=n.dot(Ur);if(Math.max(-Math.max(h,u,d),Math.min(h,u,d))>l)return!1}return!0}var hn=new H,bc=new Le,z1=0,xn=class extends Ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=a0,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?lh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix3(e),this.setXY(t,bc.x,bc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):l0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):h0(e,this.array)}};var ks=class extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Us=class extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ot=class extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},G1=new Vn,Ea=new H,au=new H,Fn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):G1.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ea,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(au)),this.expandByPoint(Ea.copy(e.center).sub(au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},H1=0,Kn=new dt,ou=new an,Ss=new H,zn=new Vn,Ta=new Vn,Mi=new H,vc=new H,yc=new H,on=class r extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(u1(e)?Us:ks)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ft().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return ou.lookAt(e),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(vc.addVectors(this.boundingBox.min,zn.min),yc.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(vc),this.boundingBox.expandByPoint(yc)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let l=t[s];Ta.setFromBufferAttribute(l),this.morphTargetsRelative?(vc.addVectors(zn.min,Ta.min),yc.addVectors(zn.max,Ta.max),zn.expandByPoint(vc),zn.expandByPoint(yc)):(zn.expandByPoint(Ta.min),zn.expandByPoint(Ta.max))}zn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Mi.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Mi));if(t)for(let s=0,a=t.length;s<a;s++){let l=t[s],h=this.morphTargetsRelative;for(let u=0,d=l.count;u<d;u++)Mi.fromBufferAttribute(l,u),h&&(Ss.fromBufferAttribute(e,u),Mi.add(Ss)),i=Math.max(i,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],u=new Uint8Array(n.count);for(let z=0;z<n.count;z++)l[z]=new H,h[z]=new H;let d=new H,p=new H,m=new H,_=new Le,b=new Le,M=new Le,y=new H,v=new H;function T(z,k,V){u[z]=u[k]=u[V]=1,d.fromBufferAttribute(n,z),p.fromBufferAttribute(n,k),m.fromBufferAttribute(n,V),_.fromBufferAttribute(s,z),b.fromBufferAttribute(s,k),M.fromBufferAttribute(s,V),p.sub(d),m.sub(d),b.sub(_),M.sub(_);let B=1/(b.x*M.y-M.x*b.y);isFinite(B)&&(y.copy(p).multiplyScalar(M.y).addScaledVector(m,-b.y).multiplyScalar(B),v.copy(m).multiplyScalar(b.x).addScaledVector(p,-M.x).multiplyScalar(B),l[z].add(y),l[k].add(y),l[V].add(y),h[z].add(v),h[k].add(v),h[V].add(v))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let z=0,k=P.length;z<k;++z){let V=P[z],B=V.start,j=V.count;for(let ee=B,re=Math.min(e.count,B+j);ee<re;ee+=3)T(e.getX(ee+0),e.getX(ee+1),e.getX(ee+2))}let A=new H,N=new H,I=new H,S=new H;function E(z){I.fromBufferAttribute(i,z),S.copy(I);let k=l[z];A.copy(k),A.sub(I.multiplyScalar(I.dot(k))).normalize(),A.lengthSq()===0&&(Math.abs(S.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(S,A).normalize()),N.crossVectors(S,k);let B=N.dot(h[z])<0?-1:1;a.setXYZW(z,A.x,A.y,A.z,B)}for(let z=0,k=n.count;z<k;++z)u[z]&&E(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,_=n.count;m<_;m++)n.setXYZ(m,0,0,0);let i=new H,s=new H,a=new H,l=new H,h=new H,u=new H,d=new H,p=new H;if(e)for(let m=0,_=e.count;m<_;m+=3){let b=e.getX(m+0),M=e.getX(m+1),y=e.getX(m+2);i.fromBufferAttribute(t,b),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,y),d.subVectors(a,s),p.subVectors(i,s),d.cross(p),l.fromBufferAttribute(n,b),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),l.add(d),h.add(d),u.add(d),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(M,h.x,h.y,h.z),n.setXYZ(y,u.x,u.y,u.z)}else for(let m=0,_=t.count;m<_;m+=3)i.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),d.subVectors(a,s),p.subVectors(i,s),d.cross(p),n.setXYZ(m+0,d.x,d.y,d.z),n.setXYZ(m+1,d.x,d.y,d.z),n.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mi.fromBufferAttribute(e,t),Mi.normalize(),e.setXYZ(t,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function e(l,h){let u=l.array,d=l.itemSize,p=l.normalized,m=new u.constructor(h.length*d),_=0,b=0;for(let M=0,y=h.length;M<y;M++){l.isInterleavedBufferAttribute?_=h[M]*l.data.stride+l.offset:_=h[M]*d;for(let v=0;v<d;v++)m[b++]=u[_++]}return new xn(m,d,p)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let l in i){let h=i[l],u=e(h,n);t.setAttribute(l,u)}let s=this.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++){let m=u[d],_=e(m,n);h.push(_)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let u=n[h];e.data.attributes[h]=u.toJSON(e.data)}let i={},s=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let p=0,m=u.length;p<m;p++){let _=u[p];d.push(_.toJSON(e.data))}d.length>0&&(i[h]=d,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let d=i[u];this.setAttribute(u,d.clone(t))}let s=e.morphAttributes;for(let u in s){let d=[],p=s[u];for(let m=0,_=p.length;m<_;m++)d.push(p[m].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,d=a.length;u<d;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=a0,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mf(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=di()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Pn=new H,Bs=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?lh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):l0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):h0(e,this.data.array)}},cu=new H,V1=new H,W1=new ft,Mn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=cu.subVectors(n,t).cross(V1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(cu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||W1.getNormalMatrix(e),i=this.coplanarPoint(cu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},q1=0,Ln=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=di(),this.name="",this.type="Material",this.blending=ea,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zu,this.blendDst=Gu,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jc,this.stencilZFail=jc,this.stencilZPass=jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let l in s){let h=s[l];delete h.metadata,a.push(h)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new H,lu=new H,xc=new H,Sc=new H,yr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){lu.copy(e).add(t).multiplyScalar(.5),xc.copy(t).sub(e).normalize(),Sc.copy(this.origin).sub(lu);let s=e.distanceTo(t)*.5,a=-this.direction.dot(xc),l=Sc.dot(this.direction),h=-Sc.dot(xc),u=Sc.lengthSq(),d=Math.abs(1-a*a),p,m,_,b;if(d>0)if(p=a*h-l,m=a*l-h,b=s*d,p>=0)if(m>=-b)if(m<=b){let M=1/d;p*=M,m*=M,_=p*(p+a*m+2*l)+m*(a*p+m+2*h)+u}else m=s,p=Math.max(0,-(a*m+l)),_=-p*p+m*(m+2*h)+u;else m=-s,p=Math.max(0,-(a*m+l)),_=-p*p+m*(m+2*h)+u;else m<=-b?(p=Math.max(0,-(-a*s+l)),m=p>0?-s:Math.min(Math.max(-s,-h),s),_=-p*p+m*(m+2*h)+u):m<=b?(p=0,m=Math.min(Math.max(-s,-h),s),_=m*(m+2*h)+u):(p=Math.max(0,-(a*s+l)),m=p>0?s:Math.min(Math.max(-s,-h),s),_=-p*p+m*(m+2*h)+u);else m=a>0?-s:s,p=Math.max(0,-(a*m+l)),_=-p*p+m*(m+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(lu).addScaledVector(xc,m),_}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),i=Xi.dot(Xi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,l,h,u=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,m=this.origin;return u>=0?(n=(e.min.x-m.x)*u,i=(e.max.x-m.x)*u):(n=(e.max.x-m.x)*u,i=(e.min.x-m.x)*u),d>=0?(s=(e.min.y-m.y)*d,a=(e.max.y-m.y)*d):(s=(e.max.y-m.y)*d,a=(e.min.y-m.y)*d),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),p>=0?(l=(e.min.z-m.z)*p,h=(e.max.z-m.z)*p):(l=(e.max.z-m.z)*p,h=(e.min.z-m.z)*p),n>h||l>i)||((l>n||n!==n)&&(n=l),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,i,s){let a=this.origin,l=this.direction,h=l.x,u=l.y,d=l.z,p=e.x-a.x,m=e.y-a.y,_=e.z-a.z,b=t.x-a.x,M=t.y-a.y,y=t.z-a.z,v=n.x-a.x,T=n.y-a.y,P=n.z-a.z,A=Math.abs(h),N=Math.abs(u),I=Math.abs(d),S,E,z,k,V,B,j,ee,re,Z,X,ce;if(A>=N&&A>=I?(z=h,B=p,re=b,ce=v,h>=0?(S=u,E=d,k=m,V=_,j=M,ee=y,Z=T,X=P):(S=d,E=u,k=_,V=m,j=y,ee=M,Z=P,X=T)):N>=I?(z=u,B=m,re=M,ce=T,u>=0?(S=d,E=h,k=_,V=p,j=y,ee=b,Z=P,X=v):(S=h,E=d,k=p,V=_,j=b,ee=y,Z=v,X=P)):(z=d,B=_,re=y,ce=P,d>=0?(S=h,E=u,k=p,V=m,j=b,ee=M,Z=v,X=T):(S=u,E=h,k=m,V=p,j=M,ee=b,Z=T,X=v)),z===0)return null;let oe=S/z,ge=E/z,Ee=1/z,Ve=k-oe*B,De=V-ge*B,se=j-oe*re,Me=ee-ge*re,Ne=Z-oe*ce,We=X-ge*ce,Pe=Ne*Me-We*se,Xe=Ve*We-De*Ne,wt=se*De-Me*Ve;if(i){if(Pe<0||Xe<0||wt<0)return null}else if((Pe<0||Xe<0||wt<0)&&(Pe>0||Xe>0||wt>0))return null;let ve=Pe+Xe+wt;if(ve===0)return null;let Fe=Ee*(Pe*B+Xe*re+wt*ce);return(ve>0?Fe<0:Fe>0)?null:this.at(Fe/ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wf=new dt,Or=new yr,Mc=new Fn,Ef=new H,wc=new H,Ec=new H,Tc=new H,Tf=new H,Af=new H,Rf=new H,Ac=new Le,Rc=new Le,Cc=new Le,hu=new Nt,Pc=new Nt,Cf=new H,Ic=new H,Ft=class extends an{constructor(e=new on,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],a=i.morphAttributes[e],l=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let h=this.morphTargetInfluences;if(a&&h){Pc.setScalar(0);for(let u=0,d=a.length;u<d;u++){let p=h[u];p!==0&&(hu.fromBufferAttribute(a[u],t),l?Pc.addScaledVector(hu,p):Pc.addScaledVector(hu.sub(n),p))}n.add(Pc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mc.copy(n.boundingSphere),Mc.applyMatrix4(s),Or.copy(e.ray).recast(e.near),!(Mc.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Mc,Ef)===null||Or.origin.distanceToSquared(Ef)>(e.far-e.near)**2))&&(wf.copy(s).invert(),Or.copy(e.ray).applyMatrix4(wf),!(n.boundingBox!==null&&Or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Or)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,l=s.index,h=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,p=s.attributes.normal,m=s.groups,_=s.drawRange;if(l!==null)if(Array.isArray(a))for(let b=0,M=m.length;b<M;b++){let y=m[b],v=a[y.materialIndex],T=Math.max(y.start,_.start),P=Math.min(l.count,Math.min(y.start+y.count,_.start+_.count));for(let A=T,N=P;A<N;A+=3){let I=l.getX(A),S=l.getX(A+1),E=l.getX(A+2);i=Lc(this,v,e,n,u,d,p,I,S,E),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=y.materialIndex,t.push(i))}}else{let b=Math.max(0,_.start),M=Math.min(l.count,_.start+_.count);for(let y=b,v=M;y<v;y+=3){let T=l.getX(y),P=l.getX(y+1),A=l.getX(y+2);i=Lc(this,a,e,n,u,d,p,T,P,A),i&&(i.faceIndex=Math.floor(y/3),t.push(i))}}else if(h!==void 0)if(Array.isArray(a))for(let b=0,M=m.length;b<M;b++){let y=m[b],v=a[y.materialIndex],T=Math.max(y.start,_.start),P=Math.min(h.count,Math.min(y.start+y.count,_.start+_.count));for(let A=T,N=P;A<N;A+=3){let I=A,S=A+1,E=A+2;i=Lc(this,v,e,n,u,d,p,I,S,E),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=y.materialIndex,t.push(i))}}else{let b=Math.max(0,_.start),M=Math.min(h.count,_.start+_.count);for(let y=b,v=M;y<v;y+=3){let T=y,P=y+1,A=y+2;i=Lc(this,a,e,n,u,d,p,T,P,A),i&&(i.faceIndex=Math.floor(y/3),t.push(i))}}}};function j1(r,e,t,n,i,s,a,l){let h;if(e.side===wn?h=n.intersectTriangle(a,s,i,!0,l):h=n.intersectTriangle(i,s,a,e.side===Li,l),h===null)return null;Ic.copy(l),Ic.applyMatrix4(r.matrixWorld);let u=t.ray.origin.distanceTo(Ic);return u<t.near||u>t.far?null:{distance:u,point:Ic.clone(),object:r}}function Lc(r,e,t,n,i,s,a,l,h,u){r.getVertexAttribute("position",l,wc),r.getVertexAttribute("position",h,Ec),r.getVertexAttribute("position",u,Tc);let d=j1(r,e,t,n,wc,Ec,Tc,Cf);if(d){let p=new H;Ga.getBarycoord(Cf,wc,Ec,Tc,p),i&&(r.getVertexAttribute("uv",l,Ac),r.getVertexAttribute("uv",h,Rc),r.getVertexAttribute("uv",u,Cc),d.uv=new Le().addScaledVector(Ac,p.x).addScaledVector(Rc,p.y).addScaledVector(Cc,p.z)),s&&(r.getVertexAttribute("uv1",l,Ac),r.getVertexAttribute("uv1",h,Rc),r.getVertexAttribute("uv1",u,Cc),d.uv1=new Le().addScaledVector(Ac,p.x).addScaledVector(Rc,p.y).addScaledVector(Cc,p.z)),a&&(r.getVertexAttribute("normal",l,Tf),r.getVertexAttribute("normal",h,Af),r.getVertexAttribute("normal",u,Rf),d.normal=new H().addScaledVector(Tf,p.x).addScaledVector(Af,p.y).addScaledVector(Rf,p.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let m={a:l,b:h,c:u,normal:new H,materialIndex:0};Ga.getNormal(wc,Ec,Tc,m.normal),d.face=m,d.barycoord=p}return d}var Aa=new Nt,Pf=new Nt,If=new Nt,Lf=new Nt,Ra=new Nt,Fc=new H,uu=new Fn,Ff=new dt,du=new yr,Ha=class extends Ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new dt,this.bindMatrixInverse=new dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fc),this.boundingBox.expandByPoint(Fc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fc),this.boundingSphere.expandByPoint(Fc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uu.copy(this.boundingSphere),uu.applyMatrix4(i),e.ray.intersectsSphere(uu)!==!1&&(Ff.copy(i).invert(),du.copy(e.ray).applyMatrix4(Ff),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,du)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ra.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ra),n.x=Ra.x,n.y=Ra.y,n.z=Ra.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Nt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Pf.fromBufferAttribute(i.attributes.skinIndex,e),If.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Aa.copy(t),t.set(0,0,0,0)):(Aa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Aa.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=If.getComponent(s);if(a!==0){let l=Pf.getComponent(s);Lf.copy(Aa).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(Lf,a)}}return t.isVector4&&(t.w=Aa.w),t.applyMatrix4(this.bindMatrixInverse)}},zs=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gs=class extends fn{constructor(e=null,t=1,n=1,i,s,a,l,h,u=Kt,d=Kt,p,m){super(null,a,l,h,u,d,i,s,p,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Df=new dt,X1=new dt,Va=class r{constructor(e=[],t=[]){this.uuid=di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new dt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new dt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let l=e[s]?e[s].matrixWorld:X1;Df.multiplyMatrices(l,t[s]),Df.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Gs(t,e,e,Qn,An);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(et("Skeleton: No bone found with UUID:",s),a=new zs),this.bones.push(a),this.boneInverses.push(new dt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let l=n[i];e.boneInverses.push(l.toArray())}return e}},Ji=class extends xn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ms=new dt,Nf=new dt,Dc=[],kf=new Vn,K1=new dt,Ca=new Ft,Pa=new Fn,Wa=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,K1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),kf.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),Pa.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(Pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let l=0;l<n.length;l++)n[l]=i[a+l]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(n),e.ray.intersectsSphere(Pa)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ms),Nf.multiplyMatrices(n,Ms),Ca.matrixWorld=Nf,Ca.raycast(e,Dc);for(let a=0,l=Dc.length;a<l;a++){let h=Dc[a];h.instanceId=s,h.object=this,t.push(h)}Dc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(i*this.count),i,this.count,Rl,An));let s=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,h=i*e;return s[h]=l,s.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Br=new Fn,$1=new Le(.5,.5),Nc=new H,xr=class{constructor(e=new Mn,t=new Mn,n=new Mn,i=new Mn,s=new Mn,a=new Mn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(s),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let i=this.planes,s=e.elements,a=s[0],l=s[1],h=s[2],u=s[3],d=s[4],p=s[5],m=s[6],_=s[7],b=s[8],M=s[9],y=s[10],v=s[11],T=s[12],P=s[13],A=s[14],N=s[15];if(i[0].setComponents(u-a,_-d,v-b,N-T).normalize(),i[1].setComponents(u+a,_+d,v+b,N+T).normalize(),i[2].setComponents(u+l,_+p,v+M,N+P).normalize(),i[3].setComponents(u-l,_-p,v-M,N-P).normalize(),n)i[4].setComponents(h,m,y,A).normalize(),i[5].setComponents(u-h,_-m,v-y,N-A).normalize();else if(i[4].setComponents(u-h,_-m,v-y,N-A).normalize(),t===Yn)i[5].setComponents(u+h,_+m,v+y,N+A).normalize();else if(t===Ps)i[5].setComponents(h,m,y,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){Br.center.set(0,0,0);let t=$1.distanceTo(e.center);return Br.radius=.7071067811865476+t,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Nc.x=i.normal.x>0?e.max.x:e.min.x,Nc.y=i.normal.y>0?e.max.y:e.min.y,Nc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uf=new dt,il=class r{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Uf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new xr),n[i].setFromProjectionMatrix(Uf,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new xr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Hs=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rl=new H,sl=new H,Of=new dt,Ia=new yr,kc=new Fn,fu=new H,Bf=new H,Wr=class extends an{constructor(e=new on,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)rl.fromBufferAttribute(t,i-1),sl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=rl.distanceTo(sl);e.setAttribute("lineDistance",new Ot(n,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kc.copy(n.boundingSphere),kc.applyMatrix4(i),kc.radius+=s,e.ray.intersectsSphere(kc)===!1)return;Of.copy(i).invert(),Ia.copy(e.ray).applyMatrix4(Of);let l=s/i.getMaxScaleOnAxis(),h=l*l,u=this.isLineSegments?2:1,d=n.index,m=n.attributes.position;if(d!==null){let _=Math.max(0,a.start),b=Math.min(d.count,a.start+a.count);for(let M=_,y=b-1;M<y;M+=u){let v=d.getX(M),T=d.getX(M+1),P=Uc(this,e,Ia,h,v,T,M);P&&t.push(P)}if(this.isLineLoop){let M=d.getX(b-1),y=d.getX(_),v=Uc(this,e,Ia,h,M,y,b-1);v&&t.push(v)}}else{let _=Math.max(0,a.start),b=Math.min(m.count,a.start+a.count);for(let M=_,y=b-1;M<y;M+=u){let v=Uc(this,e,Ia,h,M,M+1,M);v&&t.push(v)}if(this.isLineLoop){let M=Uc(this,e,Ia,h,b-1,_,b-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Uc(r,e,t,n,i,s,a){let l=r.geometry.attributes.position;if(rl.fromBufferAttribute(l,i),sl.fromBufferAttribute(l,s),t.distanceSqToSegment(rl,sl,fu,Bf)>n)return;fu.applyMatrix4(r.matrixWorld);let u=e.ray.origin.distanceTo(fu);if(!(u<e.near||u>e.far))return{distance:u,point:Bf.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var zf=new H,Gf=new H,qa=class extends Wr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)zf.fromBufferAttribute(t,i),Gf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+zf.distanceTo(Gf);e.setAttribute("lineDistance",new Ot(n,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ja=class extends Wr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vs=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hf=new dt,wu=new yr,Oc=new Fn,Bc=new H,Xa=class extends an{constructor(e=new on,t=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(i),Oc.radius+=s,e.ray.intersectsSphere(Oc)===!1)return;Hf.copy(i).invert(),wu.copy(e.ray).applyMatrix4(Hf);let l=s/i.getMaxScaleOnAxis(),h=l*l,u=n.index,p=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let b=m,M=_;b<M;b++){let y=u.getX(b);Bc.fromBufferAttribute(p,y),Vf(Bc,y,h,i,e,t,this)}}else{let m=Math.max(0,a.start),_=Math.min(p.count,a.start+a.count);for(let b=m,M=_;b<M;b++)Bc.fromBufferAttribute(p,b),Vf(Bc,b,h,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Vf(r,e,t,n,i,s,a){let l=wu.distanceSqToPoint(r);if(l<t){let h=new H;wu.closestPointToPoint(r,h),h.applyMatrix4(n);let u=i.ray.origin.distanceTo(h);if(u<i.near||u>i.far)return;s.push({distance:u,distanceToRay:Math.sqrt(l),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ka=class extends fn{constructor(e=[],t=or,n,i,s,a,l,h,u,d){super(e,t,n,i,s,a,l,h,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zi=class extends fn{constructor(e,t,n,i,s,a,l,h,u){super(e,t,n,i,s,a,l,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends fn{constructor(e,t,n=hi,i,s,a,l=Kt,h=Kt,u,d=Ti,p=1){if(d!==Ti&&d!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:p};super(m,i,s,a,l,h,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$a=class extends Qi{constructor(e,t=hi,n=or,i,s,a=Kt,l=Kt,h,u=Ti){let d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,n,i,s,a,l,h,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ya=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ri=class r extends on{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let l=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,_=0;b("z","y","x",-1,-1,n,t,e,a,s,0),b("z","y","x",1,-1,n,t,-e,a,s,1),b("x","z","y",1,1,e,n,t,i,a,2),b("x","z","y",1,-1,e,n,-t,i,a,3),b("x","y","z",1,-1,e,t,n,i,s,4),b("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(p,2));function b(M,y,v,T,P,A,N,I,S,E,z){let k=A/S,V=N/E,B=A/2,j=N/2,ee=I/2,re=S+1,Z=E+1,X=0,ce=0,oe=new H;for(let ge=0;ge<Z;ge++){let Ee=ge*V-j;for(let Ve=0;Ve<re;Ve++){let De=Ve*k-B;oe[M]=De*T,oe[y]=Ee*P,oe[v]=ee,u.push(oe.x,oe.y,oe.z),oe[M]=0,oe[y]=0,oe[v]=I>0?1:-1,d.push(oe.x,oe.y,oe.z),p.push(Ve/S),p.push(1-ge/E),X+=1}}for(let ge=0;ge<E;ge++)for(let Ee=0;Ee<S;Ee++){let Ve=m+Ee+re*ge,De=m+Ee+re*(ge+1),se=m+(Ee+1)+re*(ge+1),Me=m+(Ee+1)+re*ge;h.push(Ve,De,Me),h.push(De,se,Me),ce+=6}l.addGroup(_,ce,z),_+=ce,m+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ja=class r extends on{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],l=[],h=[],u=new H,d=new Le;a.push(0,0,0),l.push(0,0,1),h.push(.5,.5);for(let p=0,m=3;p<=t;p++,m+=3){let _=n+p/t*i;u.x=e*Math.cos(_),u.y=e*Math.sin(_),a.push(u.x,u.y,u.z),l.push(0,0,1),d.x=(a[m]/e+1)/2,d.y=(a[m+1]/e+1)/2,h.push(d.x,d.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ws=class r extends on{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:h};let u=this;i=Math.floor(i),s=Math.floor(s);let d=[],p=[],m=[],_=[],b=0,M=[],y=n/2,v=0;T(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(d),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(m,3)),this.setAttribute("uv",new Ot(_,2));function T(){let A=new H,N=new H,I=0,S=(t-e)/n;for(let E=0;E<=s;E++){let z=[],k=E/s,V=k*(t-e)+e;for(let B=0;B<=i;B++){let j=B/i,ee=j*h+l,re=Math.sin(ee),Z=Math.cos(ee);N.x=V*re,N.y=-k*n+y,N.z=V*Z,p.push(N.x,N.y,N.z),A.set(re,S,Z).normalize(),m.push(A.x,A.y,A.z),_.push(j,1-k),z.push(b++)}M.push(z)}for(let E=0;E<i;E++)for(let z=0;z<s;z++){let k=M[z][E],V=M[z+1][E],B=M[z+1][E+1],j=M[z][E+1];(e>0||z!==0)&&(d.push(k,V,j),I+=3),(t>0||z!==s-1)&&(d.push(V,B,j),I+=3)}u.addGroup(v,I,0),v+=I}function P(A){let N=b,I=new Le,S=new H,E=0,z=A===!0?e:t,k=A===!0?1:-1;for(let B=1;B<=i;B++)p.push(0,y*k,0),m.push(0,k,0),_.push(.5,.5),b++;let V=b;for(let B=0;B<=i;B++){let ee=B/i*h+l,re=Math.cos(ee),Z=Math.sin(ee);S.x=z*Z,S.y=y*k,S.z=z*re,p.push(S.x,S.y,S.z),m.push(0,k,0),I.x=re*.5+.5,I.y=Z*.5*k+.5,_.push(I.x,I.y),b++}for(let B=0;B<i;B++){let j=N+B,ee=V+B;A===!0?d.push(ee,ee+1,j):d.push(ee+1,ee,j),E+=3}u.addGroup(v,E,A===!0?1:2),v+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Za=class r extends Ws{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,l=Math.PI*2){super(0,e,t,n,i,s,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:l}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},al=class r extends on{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];l(i),u(n),d(),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(s.slice(),3)),this.setAttribute("uv",new Ot(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function l(T){let P=new H,A=new H,N=new H;for(let I=0;I<t.length;I+=3)_(t[I+0],P),_(t[I+1],A),_(t[I+2],N),h(P,A,N,T)}function h(T,P,A,N){let I=N+1,S=[];for(let E=0;E<=I;E++){S[E]=[];let z=T.clone().lerp(A,E/I),k=P.clone().lerp(A,E/I),V=I-E;for(let B=0;B<=V;B++)B===0&&E===I?S[E][B]=z:S[E][B]=z.clone().lerp(k,B/V)}for(let E=0;E<I;E++)for(let z=0;z<2*(I-E)-1;z++){let k=Math.floor(z/2);z%2===0?(m(S[E][k+1]),m(S[E+1][k]),m(S[E][k])):(m(S[E][k+1]),m(S[E+1][k+1]),m(S[E+1][k]))}}function u(T){let P=new H;for(let A=0;A<s.length;A+=3)P.x=s[A+0],P.y=s[A+1],P.z=s[A+2],P.normalize().multiplyScalar(T),s[A+0]=P.x,s[A+1]=P.y,s[A+2]=P.z}function d(){let T=new H;for(let P=0;P<s.length;P+=3){T.x=s[P+0],T.y=s[P+1],T.z=s[P+2];let A=y(T)/2/Math.PI+.5,N=v(T)/Math.PI+.5;a.push(A,1-N)}b(),p()}function p(){for(let T=0;T<a.length;T+=6){let P=a[T+0],A=a[T+2],N=a[T+4],I=Math.max(P,A,N),S=Math.min(P,A,N);I>.9&&S<.1&&(P<.2&&(a[T+0]+=1),A<.2&&(a[T+2]+=1),N<.2&&(a[T+4]+=1))}}function m(T){s.push(T.x,T.y,T.z)}function _(T,P){let A=T*3;P.x=e[A+0],P.y=e[A+1],P.z=e[A+2]}function b(){let T=new H,P=new H,A=new H,N=new H,I=new Le,S=new Le,E=new Le;for(let z=0,k=0;z<s.length;z+=9,k+=6){T.set(s[z+0],s[z+1],s[z+2]),P.set(s[z+3],s[z+4],s[z+5]),A.set(s[z+6],s[z+7],s[z+8]),I.set(a[k+0],a[k+1]),S.set(a[k+2],a[k+3]),E.set(a[k+4],a[k+5]),N.copy(T).add(P).add(A).divideScalar(3);let V=y(N);M(I,k+0,T,V),M(S,k+2,P,V),M(E,k+4,A,V)}}function M(T,P,A,N){N<0&&T.x===1&&(a[P]=T.x-1),A.x===0&&A.z===0&&(a[P]=N/2/Math.PI+.5)}function y(T){return Math.atan2(T.z,-T.x)}function v(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let l=0,h=s-1,u;for(;l<=h;)if(i=Math.floor(l+(h-l)/2),u=n[i]-a,u<0)l=i+1;else if(u>0)h=i-1;else{h=i;break}if(i=h,n[i]===a)return i/(s-1);let d=n[i],m=n[i+1]-d,_=(a-d)/m;return(i+_)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),l=this.getPoint(s),h=t||(a.isVector2?new Le:new H);return h.copy(l).sub(a).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,i=[],s=[],a=[],l=new H,h=new dt;for(let _=0;_<=e;_++){let b=_/e;i[_]=this.getTangentAt(b,new H)}s[0]=new H,a[0]=new H;let u=Number.MAX_VALUE,d=Math.abs(i[0].x),p=Math.abs(i[0].y),m=Math.abs(i[0].z);d<=u&&(u=d,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),m<=u&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],l),a[0].crossVectors(i[0],s[0]);for(let _=1;_<=e;_++){if(s[_]=s[_-1].clone(),a[_]=a[_-1].clone(),l.crossVectors(i[_-1],i[_]),l.length()>Number.EPSILON){l.normalize();let b=Math.acos(St(i[_-1].dot(i[_]),-1,1));s[_].applyMatrix4(h.makeRotationAxis(l,b))}a[_].crossVectors(i[_],s[_])}if(t===!0){let _=Math.acos(St(s[0].dot(s[e]),-1,1));_/=e,i[0].dot(l.crossVectors(s[0],s[e]))>0&&(_=-_);for(let b=1;b<=e;b++)s[b].applyMatrix4(h.makeRotationAxis(i[b],_*b)),a[b].crossVectors(i[b],s[b])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qs=class extends Wn{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(e,t=new Le){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let l=this.aStartAngle+e*s,h=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=h-this.aX,_=u-this.aY;h=m*d-_*p+this.aX,u=m*p+_*d+this.aY}return n.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ol=class extends qs{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function u0(){let r=0,e=0,t=0,n=0;function i(s,a,l,h){r=s,e=l,t=-3*s+3*a-2*l-h,n=2*s-2*a+l+h}return{initCatmullRom:function(s,a,l,h,u){i(a,l,u*(l-s),u*(h-a))},initNonuniformCatmullRom:function(s,a,l,h,u,d,p){let m=(a-s)/u-(l-s)/(u+d)+(l-a)/d,_=(l-a)/d-(h-a)/(d+p)+(h-l)/p;m*=d,_*=d,i(a,l,m,_)},calc:function(s){let a=s*s,l=a*s;return r+e*s+t*a+n*l}}}var Wf=new H,qf=new H,pu=new u0,mu=new u0,gu=new u0,cl=class extends Wn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new H){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1);let u,d;this.closed||l>0?u=i[(l-1)%s]:(qf.subVectors(i[0],i[1]).add(i[0]),u=qf);let p=i[l%s],m=i[(l+1)%s];if(this.closed||l+2<s?d=i[(l+2)%s]:(Wf.subVectors(i[s-1],i[s-2]).add(i[s-1]),d=Wf),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,b=Math.pow(u.distanceToSquared(p),_),M=Math.pow(p.distanceToSquared(m),_),y=Math.pow(m.distanceToSquared(d),_);M<1e-4&&(M=1),b<1e-4&&(b=M),y<1e-4&&(y=M),pu.initNonuniformCatmullRom(u.x,p.x,m.x,d.x,b,M,y),mu.initNonuniformCatmullRom(u.y,p.y,m.y,d.y,b,M,y),gu.initNonuniformCatmullRom(u.z,p.z,m.z,d.z,b,M,y)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(u.x,p.x,m.x,d.x,this.tension),mu.initCatmullRom(u.y,p.y,m.y,d.y,this.tension),gu.initCatmullRom(u.z,p.z,m.z,d.z,this.tension));return n.set(pu.calc(h),mu.calc(h),gu.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new H().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jf(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,l=r*r,h=r*l;return(2*t-2*n+s+a)*h+(-3*t+3*n-2*s-a)*l+s*r+t}function Y1(r,e){let t=1-r;return t*t*e}function J1(r,e){return 2*(1-r)*r*e}function Z1(r,e){return r*r*e}function ka(r,e,t,n){return Y1(r,e)+J1(r,t)+Z1(r,n)}function Q1(r,e){let t=1-r;return t*t*t*e}function ey(r,e){let t=1-r;return 3*t*t*r*e}function ty(r,e){return 3*(1-r)*r*r*e}function ny(r,e){return r*r*r*e}function Ua(r,e,t,n,i){return Q1(r,e)+ey(r,t)+ty(r,n)+ny(r,i)}var Qa=class extends Wn{constructor(e=new Le,t=new Le,n=new Le,i=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Le){let n=t,i=this.v0,s=this.v1,a=this.v2,l=this.v3;return n.set(Ua(e,i.x,s.x,a.x,l.x),Ua(e,i.y,s.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends Wn{constructor(e=new H,t=new H,n=new H,i=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new H){let n=t,i=this.v0,s=this.v1,a=this.v2,l=this.v3;return n.set(Ua(e,i.x,s.x,a.x,l.x),Ua(e,i.y,s.y,a.y,l.y),Ua(e,i.z,s.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends Wn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Wn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends Wn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ka(e,i.x,s.x,a.x),ka(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Wn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ka(e,i.x,s.x,a.x),ka(e,i.y,s.y,a.y),ka(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),l=s-a,h=i[a===0?a:a-1],u=i[a],d=i[a>i.length-2?i.length-1:a+1],p=i[a>i.length-3?i.length-1:a+2];return n.set(jf(l,h.x,u.x,d.x,p.x),jf(l,h.y,u.y,d.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Le().fromArray(i))}return this}},Eu=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:cl,CubicBezierCurve:Qa,CubicBezierCurve3:ll,EllipseCurve:qs,LineCurve:eo,LineCurve3:hl,QuadraticBezierCurve:to,QuadraticBezierCurve3:ul,SplineCurve:no}),dl=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,l=this.curves[s],h=l.getLength(),u=h===0?0:1-a/h;return l.getPointAt(u,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,h=a.getPoints(l);for(let u=0;u<h.length;u++){let d=h[u];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Eu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},io=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new eo(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new to(this.currentPoint.clone(),new Le(e,t),new Le(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let l=new Qa(this.currentPoint.clone(),new Le(e,t),new Le(n,i),new Le(s,a));return this.curves.push(l),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new no(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+l,t+h,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,l,h){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+u,t+d,n,i,s,a,l,h),this}absellipse(e,t,n,i,s,a,l,h){let u=new qs(e,t,n,i,s,a,l,h);if(this.curves.length>0){let p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},js=class extends io{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new io().fromJSON(i))}return this}};function iy(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=qp(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let l,h,u;if(n&&(s=cy(r,e,s,t)),r.length>80*t){l=r[0],h=r[1];let d=l,p=h;for(let m=t;m<i;m+=t){let _=r[m],b=r[m+1];_<l&&(l=_),b<h&&(h=b),_>d&&(d=_),b>p&&(p=b)}u=Math.max(d-l,p-h),u=u!==0?32767/u:0}return ro(s,a,t,l,h,u,0),a}function qp(r,e,t,n,i){let s;if(i===vy(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=Xf(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Xf(a/n|0,r[a],r[a+1],s);return s&&Xs(s,s.next)&&(ao(s),s=s.next),s}function qr(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Xs(t,t.next)||Zt(t.prev,t,t.next)===0)){if(ao(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ro(r,e,t,n,i,s,a){if(!r)return;!a&&s&&fy(r,n,i,s);let l=r;for(;r.prev!==r.next;){let h=r.prev,u=r.next;if(s?sy(r,n,i,s):ry(r)){e.push(h.i,r.i,u.i),ao(r),r=u.next,l=u.next;continue}if(r=u,r===l){a?a===1?(r=ay(qr(r),e),ro(r,e,t,n,i,s,2)):a===2&&oy(r,e,t,n,i,s):ro(qr(r),e,t,n,i,s,1);break}}}function ry(r){let e=r.prev,t=r,n=r.next;if(Zt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,l=e.y,h=t.y,u=n.y,d=Math.min(i,s,a),p=Math.min(l,h,u),m=Math.max(i,s,a),_=Math.max(l,h,u),b=n.next;for(;b!==e;){if(b.x>=d&&b.x<=m&&b.y>=p&&b.y<=_&&La(i,l,s,h,a,u,b.x,b.y)&&Zt(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function sy(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Zt(i,s,a)>=0)return!1;let l=i.x,h=s.x,u=a.x,d=i.y,p=s.y,m=a.y,_=Math.min(l,h,u),b=Math.min(d,p,m),M=Math.max(l,h,u),y=Math.max(d,p,m),v=Tu(_,b,e,t,n),T=Tu(M,y,e,t,n),P=r.prevZ,A=r.nextZ;for(;P&&P.z>=v&&A&&A.z<=T;){if(P.x>=_&&P.x<=M&&P.y>=b&&P.y<=y&&P!==i&&P!==a&&La(l,d,h,p,u,m,P.x,P.y)&&Zt(P.prev,P,P.next)>=0||(P=P.prevZ,A.x>=_&&A.x<=M&&A.y>=b&&A.y<=y&&A!==i&&A!==a&&La(l,d,h,p,u,m,A.x,A.y)&&Zt(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;P&&P.z>=v;){if(P.x>=_&&P.x<=M&&P.y>=b&&P.y<=y&&P!==i&&P!==a&&La(l,d,h,p,u,m,P.x,P.y)&&Zt(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;A&&A.z<=T;){if(A.x>=_&&A.x<=M&&A.y>=b&&A.y<=y&&A!==i&&A!==a&&La(l,d,h,p,u,m,A.x,A.y)&&Zt(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function ay(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Xs(n,i)&&Xp(n,t,t.next,i)&&so(n,i)&&so(i,n)&&(e.push(n.i,t.i,i.i),ao(t),ao(t.next),t=r=i),t=t.next}while(t!==r);return qr(t)}function oy(r,e,t,n,i,s){let a=r;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&gy(a,l)){let h=Kp(a,l);a=qr(a,a.next),h=qr(h,h.next),ro(a,e,t,n,i,s,0),ro(h,e,t,n,i,s,0);return}l=l.next}a=a.next}while(a!==r)}function cy(r,e,t,n){let i=[];for(let s=0,a=e.length;s<a;s++){let l=e[s]*n,h=s<a-1?e[s+1]*n:r.length,u=qp(r,l,h,n,!1);u===u.next&&(u.steiner=!0),i.push(my(u))}i.sort(ly);for(let s=0;s<i.length;s++)t=hy(i[s],t);return t}function ly(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function hy(r,e){let t=uy(r,e);if(!t)return e;let n=Kp(t,r);return qr(n,n.next),qr(t,t.next)}function uy(r,e){let t=e,n=r.x,i=r.y,s=-1/0,a;if(Xs(r,t))return t;do{if(Xs(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let p=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>s&&(s=p,a=t.x<t.next.x?t:t.next,p===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,h=a.x,u=a.y,d=1/0;t=a;do{if(n>=t.x&&t.x>=h&&n!==t.x&&jp(i<u?n:s,i,h,u,i<u?s:n,i,t.x,t.y)){let p=Math.abs(i-t.y)/(n-t.x);so(t,r)&&(p<d||p===d&&(t.x>a.x||t.x===a.x&&dy(a,t)))&&(a=t,d=p)}t=t.next}while(t!==l);return a}function dy(r,e){return Zt(r.prev,r,e.prev)<0&&Zt(e.next,r,r.next)<0}function fy(r,e,t,n){let i=r;do i.z===0&&(i.z=Tu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,py(i)}function py(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,l=0;for(let u=0;u<t&&(l++,a=a.nextZ,!!a);u++);let h=t;for(;l>0||h>0&&a;)l!==0&&(h===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,l--):(i=a,a=a.nextZ,h--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function Tu(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function my(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function jp(r,e,t,n,i,s,a,l){return(i-a)*(e-l)>=(r-a)*(s-l)&&(r-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(s-l)>=(i-a)*(n-l)}function La(r,e,t,n,i,s,a,l){return!(r===a&&e===l)&&jp(r,e,t,n,i,s,a,l)}function gy(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!_y(r,e)&&(so(r,e)&&so(e,r)&&by(r,e)&&(Zt(r.prev,r,e.prev)||Zt(r,e.prev,e))||Xs(r,e)&&Zt(r.prev,r,r.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Xs(r,e){return r.x===e.x&&r.y===e.y}function Xp(r,e,t,n){let i=Gc(Zt(r,e,t)),s=Gc(Zt(r,e,n)),a=Gc(Zt(t,n,r)),l=Gc(Zt(t,n,e));return!!(i!==s&&a!==l||i===0&&zc(r,t,e)||s===0&&zc(r,n,e)||a===0&&zc(t,r,n)||l===0&&zc(t,e,n))}function zc(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Gc(r){return r>0?1:r<0?-1:0}function _y(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Xp(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function so(r,e){return Zt(r.prev,r,r.next)<0?Zt(r,e,r.next)>=0&&Zt(r,r.prev,e)>=0:Zt(r,e,r.prev)<0||Zt(r,r.next,e)<0}function by(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Kp(r,e){let t=Au(r.i,r.x,r.y),n=Au(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Xf(r,e,t,n){let i=Au(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ao(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Au(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vy(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var Ru=class{static triangulate(e,t,n=2){return iy(e,t,n)}},zr=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Kf(e),$f(n,e);let a=e.length;t.forEach(Kf);for(let h=0;h<t.length;h++)i.push(a),a+=t[h].length,$f(n,t[h]);let l=Ru.triangulate(n,i);for(let h=0;h<l.length;h+=3)s.push(l.slice(h,h+3));return s}};function Kf(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function $f(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var oo=class r extends on{constructor(e=new js([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];a(u)}this.setAttribute("position",new Ot(i,3)),this.setAttribute("uv",new Ot(s,2)),this.computeVertexNormals();function a(l){let h=[],u=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,_=t.bevelThickness!==void 0?t.bevelThickness:.2,b=t.bevelSize!==void 0?t.bevelSize:_-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:yy,P,A=!1,N,I,S,E;if(v){P=v.getSpacedPoints(d),A=!0,m=!1;let K=v.isCatmullRomCurve3?v.closed:!1;N=v.computeFrenetFrames(d,K),I=new H,S=new H,E=new H}m||(y=0,_=0,b=0,M=0);let z=l.extractPoints(u),k=z.shape,V=z.holes;!zr.isClockWise(k)&&(k=k.reverse());for(let K=0,he=V.length;K<he;K++){let _e=V[K];zr.isClockWise(_e)&&(V[K]=_e.reverse())}function j(K){let _e=10000000000000001e-36,Ie=K[0];for(let Ce=1;Ce<=K.length;Ce++){let ot=Ce%K.length,Ye=K[ot],gt=Ye.x-Ie.x,mt=Ye.y-Ie.y,At=gt*gt+mt*mt,W=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(Ie.x),Math.abs(Ie.y)),Wt=_e*W*W;if(At<=Wt){K.splice(ot,1),Ce--;continue}Ie=Ye}}j(k),V.forEach(j);let ee=V.length,re=k;for(let K=0;K<ee;K++){let he=V[K];k=k.concat(he)}function Z(K,he,_e){return he||ht("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(he,_e)}let X=k.length;function ce(K,he,_e){let Ie,Ce,ot,Ye=K.x-he.x,gt=K.y-he.y,mt=_e.x-K.x,At=_e.y-K.y,W=Ye*Ye+gt*gt,Wt=Ye*At-gt*mt;if(Math.abs(Wt)>Number.EPSILON){let bt=Math.sqrt(W),kt=Math.sqrt(mt*mt+At*At),Te=he.x-gt/bt,Ct=he.y+Ye/bt,tt=_e.x-At/kt,ut=_e.y+mt/kt,U=((tt-Te)*At-(ut-Ct)*mt)/(Ye*At-gt*mt);Ie=Te+Ye*U-K.x,Ce=Ct+gt*U-K.y;let F=Ie*Ie+Ce*Ce;if(F<=2)return new Le(Ie,Ce);ot=Math.sqrt(F/2)}else{let bt=!1;Ye>Number.EPSILON?mt>Number.EPSILON&&(bt=!0):Ye<-Number.EPSILON?mt<-Number.EPSILON&&(bt=!0):Math.sign(gt)===Math.sign(At)&&(bt=!0),bt?(Ie=-gt,Ce=Ye,ot=Math.sqrt(W)):(Ie=Ye,Ce=gt,ot=Math.sqrt(W/2))}return new Le(Ie/ot,Ce/ot)}let oe=[];for(let K=0,he=re.length,_e=he-1,Ie=K+1;K<he;K++,_e++,Ie++)_e===he&&(_e=0),Ie===he&&(Ie=0),oe[K]=ce(re[K],re[_e],re[Ie]);let ge=[],Ee,Ve=oe.concat();for(let K=0,he=ee;K<he;K++){let _e=V[K];Ee=[];for(let Ie=0,Ce=_e.length,ot=Ce-1,Ye=Ie+1;Ie<Ce;Ie++,ot++,Ye++)ot===Ce&&(ot=0),Ye===Ce&&(Ye=0),Ee[Ie]=ce(_e[Ie],_e[ot],_e[Ye]);ge.push(Ee),Ve=Ve.concat(Ee)}let De;if(y===0)De=zr.triangulateShape(re,V);else{let K=[],he=[];for(let _e=0;_e<y;_e++){let Ie=_e/y,Ce=_*Math.cos(Ie*Math.PI/2),ot=b*Math.sin(Ie*Math.PI/2)+M;for(let Ye=0,gt=re.length;Ye<gt;Ye++){let mt=Z(re[Ye],oe[Ye],ot);Xe(mt.x,mt.y,-Ce),Ie===0&&K.push(mt)}for(let Ye=0,gt=ee;Ye<gt;Ye++){let mt=V[Ye];Ee=ge[Ye];let At=[];for(let W=0,Wt=mt.length;W<Wt;W++){let bt=Z(mt[W],Ee[W],ot);Xe(bt.x,bt.y,-Ce),Ie===0&&At.push(bt)}Ie===0&&he.push(At)}}De=zr.triangulateShape(K,he)}let se=De.length,Me=b+M;for(let K=0;K<X;K++){let he=m?Z(k[K],Ve[K],Me):k[K];A?(S.copy(N.normals[0]).multiplyScalar(he.x),I.copy(N.binormals[0]).multiplyScalar(he.y),E.copy(P[0]).add(S).add(I),Xe(E.x,E.y,E.z)):Xe(he.x,he.y,0)}for(let K=1;K<=d;K++)for(let he=0;he<X;he++){let _e=m?Z(k[he],Ve[he],Me):k[he];A?(S.copy(N.normals[K]).multiplyScalar(_e.x),I.copy(N.binormals[K]).multiplyScalar(_e.y),E.copy(P[K]).add(S).add(I),Xe(E.x,E.y,E.z)):Xe(_e.x,_e.y,p/d*K)}for(let K=y-1;K>=0;K--){let he=K/y,_e=_*Math.cos(he*Math.PI/2),Ie=b*Math.sin(he*Math.PI/2)+M;for(let Ce=0,ot=re.length;Ce<ot;Ce++){let Ye=Z(re[Ce],oe[Ce],Ie);Xe(Ye.x,Ye.y,p+_e)}for(let Ce=0,ot=V.length;Ce<ot;Ce++){let Ye=V[Ce];Ee=ge[Ce];for(let gt=0,mt=Ye.length;gt<mt;gt++){let At=Z(Ye[gt],Ee[gt],Ie);A?Xe(At.x,At.y+P[d-1].y,P[d-1].x+_e):Xe(At.x,At.y,p+_e)}}}Ne(),We();function Ne(){let K=i.length/3;if(m){let he=0,_e=X*he;for(let Ie=0;Ie<se;Ie++){let Ce=De[Ie];wt(Ce[2]+_e,Ce[1]+_e,Ce[0]+_e)}he=d+y*2,_e=X*he;for(let Ie=0;Ie<se;Ie++){let Ce=De[Ie];wt(Ce[0]+_e,Ce[1]+_e,Ce[2]+_e)}}else{for(let he=0;he<se;he++){let _e=De[he];wt(_e[2],_e[1],_e[0])}for(let he=0;he<se;he++){let _e=De[he];wt(_e[0]+X*d,_e[1]+X*d,_e[2]+X*d)}}n.addGroup(K,i.length/3-K,0)}function We(){let K=i.length/3,he=0;Pe(re,he),he+=re.length;for(let _e=0,Ie=V.length;_e<Ie;_e++){let Ce=V[_e];Pe(Ce,he),he+=Ce.length}n.addGroup(K,i.length/3-K,1)}function Pe(K,he){let _e=K.length;for(;--_e>=0;){let Ie=_e,Ce=_e-1;Ce<0&&(Ce=K.length-1);for(let ot=0,Ye=d+y*2;ot<Ye;ot++){let gt=X*ot,mt=X*(ot+1),At=he+Ie+gt,W=he+Ce+gt,Wt=he+Ce+mt,bt=he+Ie+mt;ve(At,W,Wt,bt)}}}function Xe(K,he,_e){h.push(K),h.push(he),h.push(_e)}function wt(K,he,_e){Fe(K),Fe(he),Fe(_e);let Ie=i.length/3,Ce=T.generateTopUV(n,i,Ie-3,Ie-2,Ie-1);_t(Ce[0]),_t(Ce[1]),_t(Ce[2])}function ve(K,he,_e,Ie){Fe(K),Fe(he),Fe(Ie),Fe(he),Fe(_e),Fe(Ie);let Ce=i.length/3,ot=T.generateSideWallUV(n,i,Ce-6,Ce-3,Ce-2,Ce-1);_t(ot[0]),_t(ot[1]),_t(ot[3]),_t(ot[1]),_t(ot[2]),_t(ot[3])}function Fe(K){i.push(h[K*3+0]),i.push(h[K*3+1]),i.push(h[K*3+2])}function _t(K){s.push(K.x),s.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xy(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let l=t[e.shapes[s]];n.push(l)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Eu[i.type]().fromJSON(i)),new r(n,e.options)}},yy={generateTopUV:function(r,e,t,n,i){let s=e[t*3],a=e[t*3+1],l=e[n*3],h=e[n*3+1],u=e[i*3],d=e[i*3+1];return[new Le(s,a),new Le(l,h),new Le(u,d)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[t*3],l=e[t*3+1],h=e[t*3+2],u=e[n*3],d=e[n*3+1],p=e[n*3+2],m=e[i*3],_=e[i*3+1],b=e[i*3+2],M=e[s*3],y=e[s*3+1],v=e[s*3+2];return Math.abs(l-d)<Math.abs(a-u)?[new Le(a,1-h),new Le(u,1-p),new Le(m,1-b),new Le(M,1-v)]:[new Le(l,1-h),new Le(d,1-p),new Le(_,1-b),new Le(y,1-v)]}};function xy(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var co=class r extends al{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Dn=class r extends on{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,l=Math.floor(n),h=Math.floor(i),u=l+1,d=h+1,p=e/l,m=t/h,_=[],b=[],M=[],y=[];for(let v=0;v<d;v++){let T=v*m-a;for(let P=0;P<u;P++){let A=P*p-s;b.push(A,-T,0),M.push(0,0,1),y.push(P/l),y.push(1-v/h)}}for(let v=0;v<h;v++)for(let T=0;T<l;T++){let P=T+u*v,A=T+u*(v+1),N=T+1+u*(v+1),I=T+1+u*v;_.push(P,A,I),_.push(A,N,I)}this.setIndex(_),this.setAttribute("position",new Ot(b,3)),this.setAttribute("normal",new Ot(M,3)),this.setAttribute("uv",new Ot(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ks=class r extends on{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),u=0,d=[],p=new H,m=new H,_=[],b=[],M=[],y=[];for(let v=0;v<=n;v++){let T=[],P=v/n,A=a+P*l,N=e*Math.cos(A),I=Math.sqrt(e*e-N*N),S=0;v===0&&a===0?S=.5/t:v===n&&h===Math.PI&&(S=-.5/t);for(let E=0;E<=t;E++){let z=E/t,k=i+z*s;p.x=-I*Math.cos(k),p.y=N,p.z=I*Math.sin(k),b.push(p.x,p.y,p.z),m.copy(p).normalize(),M.push(m.x,m.y,m.z),y.push(z+S,1-P),T.push(u++)}d.push(T)}for(let v=0;v<n;v++)for(let T=0;T<t;T++){let P=d[v][T+1],A=d[v][T],N=d[v+1][T],I=d[v+1][T+1];(v!==0||a>0)&&_.push(P,A,I),(v!==n-1||h<Math.PI)&&_.push(A,N,I)}this.setIndex(_),this.setAttribute("position",new Ot(b,3)),this.setAttribute("normal",new Ot(M,3)),this.setAttribute("uv",new Ot(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var lo=class r extends on{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:l},n=Math.floor(n),i=Math.floor(i);let h=[],u=[],d=[],p=[],m=new H,_=new H,b=new H;for(let M=0;M<=n;M++){let y=a+M/n*l;for(let v=0;v<=i;v++){let T=v/i*s;_.x=(e+t*Math.cos(y))*Math.cos(T),_.y=(e+t*Math.cos(y))*Math.sin(T),_.z=t*Math.sin(y),u.push(_.x,_.y,_.z),m.x=e*Math.cos(T),m.y=e*Math.sin(T),b.subVectors(_,m).normalize(),d.push(b.x,b.y,b.z),p.push(v/i),p.push(M/n)}}for(let M=1;M<=n;M++)for(let y=1;y<=i;y++){let v=(i+1)*M+y-1,T=(i+1)*(M-1)+y-1,P=(i+1)*(M-1)+y,A=(i+1)*M+y;h.push(v,T,A),h.push(T,P,A)}this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var jr=class extends Ln{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new rt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Qr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Yf(i))i.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Yf(i[0])){let s=[];for(let a=0,l=i.length;a<l;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Rn(r){let e={};for(let t=0;t<r.length;t++){let n=Qr(r[t]);for(let i in n)e[i]=n[i]}return e}function Yf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Sy(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function d0(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var $p={clone:Qr,merge:Rn},My=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ci=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=My,this.fragmentShader=wy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qr(e.uniforms),this.uniformsGroups=Sy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(i.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fl=class extends Ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mn=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nn=class extends mn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var pl=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ml=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _r(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Fa(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Ey(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Jf(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let l=t[s]*e;for(let h=0;h!==e;++h)i[a++]=r[l+h]}return i}function Ty(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var Pi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){let l=t[1];e<l&&(n=2,s=l);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gl=class extends Pi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,l=i[s],h=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case Su:s=e,l=2*t-n;break;case Mu:s=i.length-2,l=t+i[s]-i[s+1];break;default:s=e,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Su:a=e,h=2*n-t;break;case Mu:a=1,h=n+i[1]-i[0];break;default:a=e-1,h=t}let u=(n-t)*.5,d=this.valueSize;this._weightPrev=u/(t-l),this._weightNext=u/(h-n),this._offsetPrev=s*d,this._offsetNext=a*d}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,u=h-l,d=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,_=this._weightNext,b=(n-t)/(i-t),M=b*b,y=M*b,v=-m*y+2*m*M-m*b,T=(1+m)*y+(-1.5-2*m)*M+(-.5+m)*b+1,P=(-1-_)*y+(1.5+_)*M+.5*b,A=_*y-_*M;for(let N=0;N!==l;++N)s[N]=v*a[d+N]+T*a[u+N]+P*a[h+N]+A*a[p+N];return s}},_l=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,u=h-l,d=(n-t)/(i-t),p=1-d;for(let m=0;m!==l;++m)s[m]=a[u+m]*p+a[h+m]*d;return s}},bl=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},vl=class extends Pi{interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,u=h-l,d=this.inTangents,p=this.outTangents;if(!d||!p){let b=(n-t)/(i-t),M=1-b;for(let y=0;y!==l;++y)s[y]=a[u+y]*M+a[h+y]*b;return s}let m=l*2,_=e-1;for(let b=0;b!==l;++b){let M=a[u+b],y=a[h+b],v=_*m+b*2,T=p[v],P=p[v+1],A=e*m+b*2,N=d[A],I=d[A+1],S=Ry(n,t,T,N,i);s[b]=Yp(S,M,P,I,y)}return s}};function Yp(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function Ay(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function Ry(r,e,t,n,i){let s=(r-e)/(i-e);for(let a=0;a<8;a++){let l=Yp(s,e,t,n,i)-r;if(Math.abs(l)<1e-10)break;let h=Ay(s,e,t,n,i);if(Math.abs(h)<1e-10)break;s=Math.max(0,Math.min(1,s-l/h))}return s}var Nn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Fa(e.settings)&&(n.settings={inTangents:_r(e.settings.inTangents,Array),outTangents:_r(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case Hr:t=this.InterpolantFactoryMethodLinear;break;case qc:t=this.InterpolantFactoryMethodSmooth;break;case yu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return qc;case this.InterpolantFactoryMethodBezier:return yu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Fa(this.settings)&&(Zf(this.settings.inTangents,e),Zf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Fa(this.settings)&&(Qf(this.settings.inTangents,e),Qf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==s;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){ht("KeyframeTrack: Time is not a valid number.",this,l,h),e=!1;break}if(a!==null&&a>h){ht("KeyframeTrack: Out of order keys.",this,l,h,a),e=!1;break}a=h}if(i!==void 0&&f1(i))for(let l=0,h=i.length;l!==h;++l){let u=i[l];if(isNaN(u)){ht("KeyframeTrack: Value is not a valid number.",this,l,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qc,s=e.length-1,a=1;for(let l=1;l<s;++l){let h=!1,u=e[l],d=e[l+1];if(u!==d&&(l!==1||u!==e[0]))if(i)h=!0;else{let p=l*n,m=p-n,_=p+n;for(let b=0;b!==n;++b){let M=t[p+b];if(M!==t[m+b]||M!==t[_+b]){h=!0;break}}}if(h){if(l!==a){e[a]=e[l];let p=l*n,m=a*n;for(let _=0;_!==n;++_)t[m+_]=t[p+_]}++a}}if(s>0){e[a]=e[s];for(let l=s*n,h=a*n,u=0;u!==n;++u)t[h+u]=t[l+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Fa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Zf(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Qf(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Hr;var er=class extends Nn{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Gr;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends Nn{constructor(e,t,n,i){super(e,t,n,i)}};ho.prototype.ValueTypeName="color";var tr=class extends Nn{constructor(e,t,n,i){super(e,t,n,i)}};tr.prototype.ValueTypeName="number";var yl=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-t)/(i-t),u=e*l;for(let d=u+l;u!==d;u+=4)Gn.slerpFlat(s,0,a,u-l,a,u,h);return s}},nr=class extends Nn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Nn{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Gr;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends Nn{constructor(e,t,n,i){super(e,t,n,i)}};Sr.prototype.ValueTypeName="vector";var uo=class{constructor(e="",t=-1,n=[],i=Ip){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(Py(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Nn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let l=0;l<s;l++){let h=[],u=[];h.push((l+s-1)%s,l,(l+1)%s),u.push(0,1,0);let d=Ey(h);h=Jf(h,1,d),u=Jf(u,1,d),!i&&h[0]===0&&(h.push(s),u.push(u[0])),a.push(new tr(".morphTargetInfluences["+t[l].name+"]",h,u).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let l=0,h=e.length;l<h;l++){let u=e[l],d=u.name.match(s);if(d&&d.length>1){let p=d[1],m=i[p];m||(i[p]=m=[]),m.push(u)}}let a=[];for(let l in i)a.push(this.CreateFromMorphTargetSequence(l,i[l],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Cy(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return tr;case"vector":case"vector2":case"vector3":case"vector4":return Sr;case"color":return ho;case"quaternion":return nr;case"bool":case"boolean":return er;case"string":return ir}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Py(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Cy(r.type);if(r.times===void 0){let n=[],i=[];Ty(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),Fa(r.settings)&&(t.settings={inTangents:_r(r.settings.inTangents,Float32Array),outTangents:_r(r.settings.outTangents,Float32Array)}),t}var Ei={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(ep(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!ep(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function ep(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var xl=class{constructor(e,t,n){let i=this,s=!1,a=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,s===!1&&i.onStart!==void 0&&i.onStart(d,a,l),s=!0},this.itemEnd=function(d){a++,i.onProgress!==void 0&&i.onProgress(d,a,l),a===l&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),h?h(d):d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,p){return u.push(d,p),this},this.removeHandler=function(d){let p=u.indexOf(d);return p!==-1&&u.splice(p,2),this},this.getHandler=function(d){for(let p=0,m=u.length;p<m;p+=2){let _=u[p],b=u[p+1];if(_.global&&(_.lastIndex=0),_.test(d))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jp=new xl,Ii=class{constructor(e){this.manager=e!==void 0?e:Jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki={},Cu=class extends Error{constructor(e,t){super(e),this.response=t}},$s=class extends Ii{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ei.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Ki[e]!==void 0){Ki[e].push({onLoad:t,onProgress:n,onError:i});return}Ki[e]=[],Ki[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,h=this.responseType;fetch(a).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&et("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let d=Ki[e],p=u.body.getReader(),m=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),_=m?parseInt(m):0,b=_!==0,M=0,y=new ReadableStream({start(v){T();function T(){p.read().then(({done:P,value:A})=>{if(P)v.close();else{M+=A.byteLength;let N=new ProgressEvent("progress",{lengthComputable:b,loaded:M,total:_});for(let I=0,S=d.length;I<S;I++){let E=d[I];E.onProgress&&E.onProgress(N)}v.enqueue(A),T()}},P=>{v.error(P)})}}});return new Response(y)}else throw new Cu(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(h){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(d=>new DOMParser().parseFromString(d,l));case"json":return u.json();default:if(l==="")return u.text();{let p=/charset="?([^;"\s]*)"?/i.exec(l),m=p&&p[1]?p[1].toLowerCase():void 0,_=new TextDecoder(m);return u.arrayBuffer().then(b=>_.decode(b))}}}).then(u=>{Ei.add(`file:${e}`,u);let d=Ki[e];delete Ki[e];for(let p=0,m=d.length;p<m;p++){let _=d[p];_.onLoad&&_.onLoad(u)}}).catch(u=>{let d=Ki[e];if(d===void 0)throw this.manager.itemError(e),u;delete Ki[e];for(let p=0,m=d.length;p<m;p++){let _=d[p];_.onError&&_.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ws=new WeakMap,Sl=class extends Ii{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ei.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let p=ws.get(a);p===void 0&&(p=[],ws.set(a,p)),p.push({onLoad:t,onError:i})}return a}let l=Is("img");function h(){d(),t&&t(this);let p=ws.get(this)||[];for(let m=0;m<p.length;m++){let _=p[m];_.onLoad&&_.onLoad(this)}ws.delete(this),s.manager.itemEnd(e)}function u(p){d(),i&&i(p),Ei.remove(`image:${e}`);let m=ws.get(this)||[];for(let _=0;_<m.length;_++){let b=m[_];b.onError&&b.onError(p)}ws.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){l.removeEventListener("load",h,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",h,!1),l.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Ei.add(`image:${e}`,l),s.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var fo=class extends Ii{constructor(e){super(e)}load(e,t,n,i){let s=new fn,a=new Sl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Ys=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var _u=new dt,tp=new H,np=new H,Js=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(tp),np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(np),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){_u.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_u,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,l=i?i.w/s.y:1,h=i?i.x/s.x:0,u=i?i.y/s.y:0;e.coordinateSystem===Ps||e.reversedDepth?t.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),t.multiply(_u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hc=new H,Vc=new Gn,wi=new H,po=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hc,Vc,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Vc,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Hc,Vc,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Vc,wi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},gr=new H,ip=new Le,rp=new Le,sn=class extends po{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,ip,rp),t.subVectors(rp,ip)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Da*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;s+=a.offsetX*i/h,t-=a.offsetY*n/u,i*=a.width/h,n*=a.height/u}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pu=class extends Js{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},mo=class extends Ys{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Pu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Iu=class extends Js{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},go=class extends Ys{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Xr=class extends po{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,l=i+t,h=i-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,l-=d*this.view.offsetY,h=l-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lu=class extends Js{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Lu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var sr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var bu=new WeakMap,_o=class extends Ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&et("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&et("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ei.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(u=>{bu.has(a)===!0?(i&&i(bu.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(u),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let h=fetch(e,l).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(u){return Ei.add(`image-bitmap:${e}`,u),t&&t(u),s.manager.itemEnd(e),u}).catch(function(u){i&&i(u),bu.set(h,u),Ei.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ei.add(`image-bitmap:${e}`,h),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Es=-90,Ts=1,Zs=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(Es,Ts,e,t);i.layers=this.layers,this.add(i);let s=new sn(Es,Ts,e,t);s.layers=this.layers,this.add(s);let a=new sn(Es,Ts,e,t);a.layers=this.layers,this.add(a);let l=new sn(Es,Ts,e,t);l.layers=this.layers,this.add(l);let h=new sn(Es,Ts,e,t);h.layers=this.layers,this.add(h);let u=new sn(Es,Ts,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,l,h]=t;for(let u of t)this.remove(u);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,h,u,d]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,i),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,i),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,i),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,m,_),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},Ml=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var f0="\\[\\]\\.:\\/",Iy=new RegExp("["+f0+"]","g"),p0="[^"+f0+"]",Ly="[^"+f0.replace("\\.","")+"]",Fy=/((?:WC+[\/:])*)/.source.replace("WC",p0),Dy=/(WCOD+)?/.source.replace("WCOD",Ly),Ny=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",p0),ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",p0),Uy=new RegExp("^"+Fy+Dy+Ny+ky+"$"),Oy=["material","materials","bones","map"],Wc=["__proto__","constructor","prototype"],Fu=class{constructor(e,t,n){let i=n||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Iy,"")}static parseTrackName(e){let t=Uy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Oy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===t||l.uuid===t)return l;let h=n(l.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wc.includes(n)||Wc.includes(t.objectIndex)||Wc.includes(i)||Wc.includes(s)){ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===u){u=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[i];if(a===void 0){let u=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Fu;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gE=new Float32Array(1);var sp=new dt,Kr=class{constructor(e,t,n=0,i=1/0){this.ray=new yr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sp),this}intersectObject(e,t=!0,n=[]){return Du(e,this,n,t),n.sort(ap),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Du(e[i],this,n,t);return n.sort(ap),n}};function ap(r,e){return r.distance-e.distance}function Du(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,l=s.length;a<l;a++)Du(s[a],e,t,!0)}}var Nu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};function m0(r,e,t,n){let i=By(n);switch(t){case e0:return r*e;case Rl:return r*e/i.components*i.byteLength;case Cl:return r*e/i.components*i.byteLength;case wr:return r*e*2/i.components*i.byteLength;case Pl:return r*e*2/i.components*i.byteLength;case t0:return r*e*3/i.components*i.byteLength;case Qn:return r*e*4/i.components*i.byteLength;case Il:return r*e*4/i.components*i.byteLength;case xo:case So:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Mo:case wo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Fl:case Nl:return Math.max(r,16)*Math.max(e,8)/4;case Ll:case Dl:return Math.max(r,8)*Math.max(e,8)/2;case kl:case Ul:case Bl:case zl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ol:case Eo:case Gl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case jl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case $l:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case eh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case th:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case nh:case ih:case rh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case sh:case ah:return Math.ceil(r/4)*Math.ceil(e/4)*8;case To:case oh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function By(r){switch(r){case kn:case Yu:return{byteLength:1,components:1};case na:case Ju:case ui:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case hi:case El:case An:return{byteLength:4,components:1};case Zu:case Qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vm(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Gy(r){let e=new WeakMap;function t(h,u){let d=h.array,p=h.usage,m=d.byteLength,_=r.createBuffer();r.bindBuffer(u,_),r.bufferData(u,d,p),h.onUploadCallback();let b;if(d instanceof Float32Array)b=r.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)b=r.HALF_FLOAT;else if(d instanceof Uint16Array)b=r.UNSIGNED_SHORT;else if(d instanceof Int16Array)b=r.SHORT;else if(d instanceof Uint32Array)b=r.UNSIGNED_INT;else if(d instanceof Int32Array)b=r.INT;else if(d instanceof Int8Array)b=r.BYTE;else if(d instanceof Uint8Array)b=r.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)b=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:b,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function n(h,u,d){let p=u.array,m=u.updateRanges;if(r.bindBuffer(d,h),m.length===0)r.bufferSubData(d,0,p);else{m.sort(i);let _=0;for(let b=1;b<m.length;b++){let M=m[_],y=m[b];y.start<=M.start+M.count+1?M.count=Math.max(M.count,y.start+y.count-M.start):(++_,m[_]=y)}m.length=_+1;for(let b=0,M=m.length;b<M;b++){let y=m[b];r.bufferSubData(d,y.start*p.BYTES_PER_ELEMENT,p,y.start,y.count)}u.clearUpdateRanges()}u.onUploadCallback()}function i(h,u){return h.start-u.start}function s(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=e.get(h);u&&(r.deleteBuffer(u.buffer),e.delete(h))}function l(h,u){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let p=e.get(h);(!p||p.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=e.get(h);if(d===void 0)e.set(h,t(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,h,u),d.version=h.version}}return{get:s,remove:a,update:l}}var Hy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vy=`#ifdef USE_ALPHAHASH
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
#endif`,Wy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ky=`#ifdef USE_AOMAP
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
#endif`,$y=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yy=`#ifdef USE_BATCHING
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
#endif`,Jy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ex=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tx=`#ifdef USE_IRIDESCENCE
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
#endif`,nx=`#ifdef USE_BUMPMAP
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ux=`#define PI 3.141592653589793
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
} // validated`,dx=`vec3 transformedNormal = objectNormal;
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
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_x="gl_FragColor = linearToOutputTexel( gl_FragColor );",bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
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
}`,Cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fx=`#ifdef USE_ANISOTROPY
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
#endif`,Dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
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
#endif`,Bx=`uniform sampler2D dfgLUT;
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
}`,zx=`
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jx=`#if defined( USE_POINTS_UV )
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
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tS=`#if defined( USE_MORPHCOLORS )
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
#endif`,nS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iS=`#ifdef USE_MORPHTARGETS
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
#endif`,rS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,aS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hS=`#ifdef USE_NORMALMAP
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
#endif`,uS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_S=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,SS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,MS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ES=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,TS=`float getShadowMask() {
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
}`,AS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,RS=`#ifdef USE_SKINNING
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
#endif`,CS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,PS=`#ifdef USE_SKINNING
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
#endif`,IS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,LS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,DS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,NS=`#ifdef USE_TRANSMISSION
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
#endif`,kS=`#ifdef USE_TRANSMISSION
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
#endif`,US=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,GS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,HS=`uniform sampler2D t2D;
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
}`,VS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WS=`uniform float backgroundBlurriness;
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
}`,qS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XS=`#include <common>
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
}`,KS=`#if DEPTH_PACKING == 3200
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
}`,$S=`#define DISTANCE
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
}`,YS=`#define DISTANCE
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
}`,JS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ZS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QS=`uniform float scale;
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
}`,eM=`uniform vec3 diffuse;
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
}`,tM=`#include <common>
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
}`,nM=`uniform vec3 diffuse;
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
}`,iM=`#define LAMBERT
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
}`,rM=`#define LAMBERT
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
}`,sM=`#define MATCAP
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
}`,aM=`#define MATCAP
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
}`,oM=`#define NORMAL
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
}`,cM=`#define NORMAL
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
}`,lM=`#define PHONG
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
}`,hM=`#define PHONG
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
}`,uM=`#define STANDARD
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
}`,dM=`#define STANDARD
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
}`,fM=`#define TOON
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
}`,pM=`#define TOON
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
}`,mM=`uniform float size;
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
}`,gM=`uniform vec3 diffuse;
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
}`,_M=`#include <common>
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
}`,bM=`uniform vec3 color;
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
}`,vM=`uniform float rotation;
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
}`,yM=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:Hy,alphahash_pars_fragment:Vy,alphamap_fragment:Wy,alphamap_pars_fragment:qy,alphatest_fragment:jy,alphatest_pars_fragment:Xy,aomap_fragment:Ky,aomap_pars_fragment:$y,batching_pars_vertex:Yy,batching_vertex:Jy,begin_vertex:Zy,beginnormal_vertex:Qy,bsdfs:ex,iridescence_fragment:tx,bumpmap_pars_fragment:nx,clipping_planes_fragment:ix,clipping_planes_pars_fragment:rx,clipping_planes_pars_vertex:sx,clipping_planes_vertex:ax,color_fragment:ox,color_pars_fragment:cx,color_pars_vertex:lx,color_vertex:hx,common:ux,defaultnormal_vertex:dx,displacementmap_pars_vertex:fx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:_x,colorspace_pars_fragment:bx,envmap_fragment:vx,envmap_common_pars_fragment:yx,envmap_pars_fragment:xx,envmap_pars_vertex:Sx,envmap_physical_pars_fragment:Fx,envmap_vertex:Mx,fog_vertex:wx,fog_pars_vertex:Ex,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Rx,lightmap_pars_fragment:Cx,lights_lambert_fragment:Px,lights_lambert_pars_fragment:Ix,lights_pars_begin:Lx,lights_toon_fragment:Dx,lights_toon_pars_fragment:Nx,lights_phong_fragment:kx,lights_phong_pars_fragment:Ux,lights_physical_fragment:Ox,lights_physical_pars_fragment:Bx,lights_fragment_begin:zx,lights_fragment_maps:Gx,lights_fragment_end:Hx,lightprobes_pars_fragment:Vx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:qx,logdepthbuf_pars_vertex:jx,logdepthbuf_vertex:Xx,map_fragment:Kx,map_pars_fragment:$x,map_particle_fragment:Yx,map_particle_pars_fragment:Jx,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:Qx,morphinstance_vertex:eS,morphcolor_vertex:tS,morphnormal_vertex:nS,morphtarget_pars_vertex:iS,morphtarget_vertex:rS,normal_fragment_begin:sS,normal_fragment_maps:aS,normal_pars_fragment:oS,normal_pars_vertex:cS,normal_vertex:lS,normalmap_pars_fragment:hS,clearcoat_normal_fragment_begin:uS,clearcoat_normal_fragment_maps:dS,clearcoat_pars_fragment:fS,iridescence_pars_fragment:pS,opaque_fragment:mS,packing:gS,premultiplied_alpha_fragment:_S,project_vertex:bS,dithering_fragment:vS,dithering_pars_fragment:yS,roughnessmap_fragment:xS,roughnessmap_pars_fragment:SS,shadowmap_pars_fragment:MS,shadowmap_pars_vertex:wS,shadowmap_vertex:ES,shadowmask_pars_fragment:TS,skinbase_vertex:AS,skinning_pars_vertex:RS,skinning_vertex:CS,skinnormal_vertex:PS,specularmap_fragment:IS,specularmap_pars_fragment:LS,tonemapping_fragment:FS,tonemapping_pars_fragment:DS,transmission_fragment:NS,transmission_pars_fragment:kS,uv_pars_fragment:US,uv_pars_vertex:OS,uv_vertex:BS,worldpos_vertex:zS,background_vert:GS,background_frag:HS,backgroundCube_vert:VS,backgroundCube_frag:WS,cube_vert:qS,cube_frag:jS,depth_vert:XS,depth_frag:KS,distance_vert:$S,distance_frag:YS,equirect_vert:JS,equirect_frag:ZS,linedashed_vert:QS,linedashed_frag:eM,meshbasic_vert:tM,meshbasic_frag:nM,meshlambert_vert:iM,meshlambert_frag:rM,meshmatcap_vert:sM,meshmatcap_frag:aM,meshnormal_vert:oM,meshnormal_frag:cM,meshphong_vert:lM,meshphong_frag:hM,meshphysical_vert:uM,meshphysical_frag:dM,meshtoon_vert:fM,meshtoon_frag:pM,points_vert:mM,points_frag:gM,shadow_vert:_M,shadow_frag:bM,sprite_vert:vM,sprite_frag:yM},Io=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ka(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ri(5,5,5),s=new Ci({name:"CubemapFromEquirect",uniforms:Qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:$r});s.uniforms.tEquirect.value=t;let a=new Ft(i,s),l=t.minFilter;return t.minFilter===Di&&(t.minFilter=dn),new Zs(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},fh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new Ft(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===or||e.mapping===Mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ph(r,e,t){return new Io(r,{minFilter:Di,generateMipmaps:e,type:ui,colorSpace:In,depthBuffer:t})}function oa(r,e,t){return new Ci({name:r,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:wn,blending:$r,depthTest:!1,depthWrite:!1})}function Zp(r){return oa(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qp(r){return oa(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xM=256,em=256,SM=512,b0=class{constructor(e){this._cubeMapGenerator=new fh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Ro(6/s),16),xM),l=Math.min(2*a,em),h=2/l,u=2/a,d=Math.max(Math.sqrt(Math.max(s*s-u*u/3-h*h/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ph(a,!1,!1),n.texture.minFilter=dn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=MM());let m=this._blurMaterial.uniforms;return m.envMap.value=p.texture,m.falloff.value=-.5/(d*d),m.level.value=Math.log2(p.width/l),m.sourceSize.value=l,m.radius.value=a>16?Math.ceil(4*d/h):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===or||e.mapping===Mr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ro(i),em),SM);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ph(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function MM(){return oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var je={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Ui={basic:{uniforms:Rn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Rn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Rn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Rn([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Rn([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new rt(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Rn([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Rn([je.points,je.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Rn([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Rn([je.common,je.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Rn([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Rn([je.sprite,je.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:Rn([je.common,je.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:Rn([je.lights,je.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};Ui.physical={uniforms:Rn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var uh={r:0,b:0,g:0},wM=new dt,ym=new ft;ym.set(-1,0,0,0,1,0,0,0,1);function EM(r,e,t,n,i,s){let a=new rt(0),l=i===!0?0:1,h,u,d=null,p=0,m=null,_=new WeakMap,b=null;function M(N){let I=N.isScene===!0?N.background:null;if(I&&I.isTexture){let S=I.mapping;(S===or||S===Mr||S===bo||S===vo)&&N.backgroundBlurriness>0&&I.isPMREMTexture===!1?I=y(N):I=e.get(I)}return I}function y(N){let I=N.background,S=_.get(N);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},_.set(N,S));let E=N.backgroundBlurriness;if(S.texture!==I||S.version!==I.pmremVersion||S.blurriness!==E){let z=I.image;if(!(z&&(I.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;b===null&&(b=new b0(r)),S.renderTarget=b.fromTexture(I,E,S.renderTarget),S.texture!==I&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),I.addEventListener("dispose",S.onTextureDispose),S.texture=I),S.version=I.pmremVersion,S.blurriness=E}return S.renderTarget.texture}function v(N){let I=!1,S=M(N);S===null?P(a,l):S&&S.isColor&&(P(S,1),I=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function T(N,I){let S=M(I);S&&S.isCubeTexture?(u===void 0&&(u=new Ft(new Ri(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:Qr(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,z,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wM.makeRotationFromEuler(I.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ym),u.material.toneMapped=Et.getTransfer(S.colorSpace)!==Ht,(d!==S||p!==S.version||m!==r.toneMapping)&&(u.material.needsUpdate=!0,d=S,p=S.version,m=r.toneMapping),u.layers.enableAll(),N.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new Ft(new Dn(2,2),new Ci({name:"BackgroundMaterial",uniforms:Qr(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,h.material.toneMapped=Et.getTransfer(S.colorSpace)!==Ht,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||p!==S.version||m!==r.toneMapping)&&(h.material.needsUpdate=!0,d=S,p=S.version,m=r.toneMapping),h.layers.enableAll(),N.unshift(h,h.geometry,h.material,0,0,null))}function P(N,I){N.getRGB(uh,d0(r)),t.buffers.color.setClear(uh.r,uh.g,uh.b,I,s)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),_=new WeakMap,b!==null&&(b.dispose(),b=null)}return{getClearColor:function(){return a},setClearColor:function(N,I=1){a.set(N),l=I,P(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(N){l=N,P(a,l)},render:v,addToRenderList:T,dispose:A}}function TM(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=m(null),s=i,a=!1;function l(V,B,j,ee,re){let Z=!1,X=p(V,ee,j,B);s!==X&&(s=X,u(s.object)),Z=_(V,ee,j,re),Z&&b(V,ee,j,re),re!==null&&e.update(re,r.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,A(V,B,j,ee),re!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function h(){return r.createVertexArray()}function u(V){return r.bindVertexArray(V)}function d(V){return r.deleteVertexArray(V)}function p(V,B,j,ee){let re=ee.wireframe===!0,Z=n[B.id];Z===void 0&&(Z={},n[B.id]=Z);let X=V.isInstancedMesh===!0?V.id:0,ce=Z[X];ce===void 0&&(ce={},Z[X]=ce);let oe=ce[j.id];oe===void 0&&(oe={},ce[j.id]=oe);let ge=oe[re];return ge===void 0&&(ge=m(h()),oe[re]=ge),ge}function m(V){let B=[],j=[],ee=[];for(let re=0;re<t;re++)B[re]=0,j[re]=0,ee[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:j,attributeDivisors:ee,object:V,attributes:{},index:null}}function _(V,B,j,ee){let re=s.attributes,Z=B.attributes,X=0,ce=j.getAttributes();for(let oe in ce)if(ce[oe].location>=0){let Ee=re[oe],Ve=Z[oe];if(Ve===void 0&&(oe==="instanceMatrix"&&V.instanceMatrix&&(Ve=V.instanceMatrix),oe==="instanceColor"&&V.instanceColor&&(Ve=V.instanceColor)),Ee===void 0||Ee.attribute!==Ve||Ve&&Ee.data!==Ve.data)return!0;X++}return s.attributesNum!==X||s.index!==ee}function b(V,B,j,ee){let re={},Z=B.attributes,X=0,ce=j.getAttributes();for(let oe in ce)if(ce[oe].location>=0){let Ee=Z[oe];Ee===void 0&&(oe==="instanceMatrix"&&V.instanceMatrix&&(Ee=V.instanceMatrix),oe==="instanceColor"&&V.instanceColor&&(Ee=V.instanceColor));let Ve={};Ve.attribute=Ee,Ee&&Ee.data&&(Ve.data=Ee.data),re[oe]=Ve,X++}s.attributes=re,s.attributesNum=X,s.index=ee}function M(){let V=s.newAttributes;for(let B=0,j=V.length;B<j;B++)V[B]=0}function y(V){v(V,0)}function v(V,B){let j=s.newAttributes,ee=s.enabledAttributes,re=s.attributeDivisors;j[V]=1,ee[V]===0&&(r.enableVertexAttribArray(V),ee[V]=1),re[V]!==B&&(r.vertexAttribDivisor(V,B),re[V]=B)}function T(){let V=s.newAttributes,B=s.enabledAttributes;for(let j=0,ee=B.length;j<ee;j++)B[j]!==V[j]&&(r.disableVertexAttribArray(j),B[j]=0)}function P(V,B,j,ee,re,Z,X){X===!0?r.vertexAttribIPointer(V,B,j,re,Z):r.vertexAttribPointer(V,B,j,ee,re,Z)}function A(V,B,j,ee){M();let re=ee.attributes,Z=j.getAttributes(),X=B.defaultAttributeValues;for(let ce in Z){let oe=Z[ce];if(oe.location>=0){let ge=re[ce];if(ge===void 0&&(ce==="instanceMatrix"&&V.instanceMatrix&&(ge=V.instanceMatrix),ce==="instanceColor"&&V.instanceColor&&(ge=V.instanceColor)),ge!==void 0){let Ee=ge.normalized,Ve=ge.itemSize,De=e.get(ge);if(De===void 0)continue;let se=De.buffer,Me=De.type,Ne=De.bytesPerElement,We=Me===r.INT||Me===r.UNSIGNED_INT||ge.gpuType===El;if(ge.isInterleavedBufferAttribute){let Pe=ge.data,Xe=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,wt=ge.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let ve=0;ve<oe.locationSize;ve++)v(oe.location+ve,Pe.meshPerAttribute);V.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let ve=0;ve<oe.locationSize;ve++)y(oe.location+ve);r.bindBuffer(r.ARRAY_BUFFER,se);for(let ve=0;ve<oe.locationSize;ve++)P(oe.location+ve,Ve/oe.locationSize,Me,Ee,Xe*Ne,(wt+Ve/oe.locationSize*ve)*Ne,We)}else{if(ge.isInstancedBufferAttribute){for(let Pe=0;Pe<oe.locationSize;Pe++)v(oe.location+Pe,ge.meshPerAttribute);V.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Pe=0;Pe<oe.locationSize;Pe++)y(oe.location+Pe);r.bindBuffer(r.ARRAY_BUFFER,se);for(let Pe=0;Pe<oe.locationSize;Pe++)P(oe.location+Pe,Ve/oe.locationSize,Me,Ee,Ve*Ne,Ve/oe.locationSize*Pe*Ne,We)}}else if(X!==void 0){let Ee=X[ce];if(Ee!==void 0)switch(Ee.length){case 2:r.vertexAttrib2fv(oe.location,Ee);break;case 3:r.vertexAttrib3fv(oe.location,Ee);break;case 4:r.vertexAttrib4fv(oe.location,Ee);break;default:r.vertexAttrib1fv(oe.location,Ee)}}}}T()}function N(){z();for(let V in n){let B=n[V];for(let j in B){let ee=B[j];for(let re in ee){let Z=ee[re];for(let X in Z)d(Z[X].object),delete Z[X];delete ee[re]}}delete n[V]}}function I(V){if(n[V.id]===void 0)return;let B=n[V.id];for(let j in B){let ee=B[j];for(let re in ee){let Z=ee[re];for(let X in Z)d(Z[X].object),delete Z[X];delete ee[re]}}delete n[V.id]}function S(V){for(let B in n){let j=n[B];for(let ee in j){let re=j[ee];if(re[V.id]===void 0)continue;let Z=re[V.id];for(let X in Z)d(Z[X].object),delete Z[X];delete re[V.id]}}}function E(V){for(let B in n){let j=n[B],ee=V.isInstancedMesh===!0?V.id:0,re=j[ee];if(re!==void 0){for(let Z in re){let X=re[Z];for(let ce in X)d(X[ce].object),delete X[ce];delete re[Z]}delete j[ee],Object.keys(j).length===0&&delete n[B]}}}function z(){k(),a=!0,s!==i&&(s=i,u(s.object))}function k(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:z,resetDefaultState:k,dispose:N,releaseStatesOfGeometry:I,releaseStatesOfObject:E,releaseStatesOfProgram:S,initAttributes:M,enableAttribute:y,disableUnusedAttributes:T}}function AM(r,e,t){let n;function i(h){n=h}function s(h,u){r.drawArrays(n,h,u),t.update(u,n,1)}function a(h,u,d){d!==0&&(r.drawArraysInstanced(n,h,u,d),t.update(u,n,d))}function l(h,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_];t.update(m,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=l}function RM(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(S){return!(S!==Qn&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(S){let E=S===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==kn&&S!==An&&!E&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function h(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",d=h(u);d!==u&&(et("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),T=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),P=r.getParameter(r.MAX_VARYING_VECTORS),A=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),N=r.getParameter(r.MAX_SAMPLES),I=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:_,maxVertexTextures:b,maxTextureSize:M,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:T,maxVaryings:P,maxFragmentUniforms:A,maxSamples:N,samples:I}}function CM(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Mn,l=new ft,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let _=p.length!==0||m||n!==0||i;return i=m,n=p.length,_},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,m){t=d(p,m,0)},this.setState=function(p,m,_){let b=p.clippingPlanes,M=p.clipIntersection,y=p.clipShadows,v=r.get(p);if(!i||b===null||b.length===0||s&&!y)s?d(null):u();else{let T=s?0:n,P=T*4,A=v.clippingState||null;h.value=A,A=d(b,m,P,_);for(let N=0;N!==P;++N)A[N]=t[N];v.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(p,m,_,b){let M=p!==null?p.length:0,y=null;if(M!==0){if(y=h.value,b!==!0||y===null){let v=_+M*4,T=m.matrixWorldInverse;l.getNormalMatrix(T),(y===null||y.length<v)&&(y=new Float32Array(v));for(let P=0,A=_;P!==M;++P,A+=4)a.copy(p[P]).applyMatrix4(T,l),a.normal.toArray(y,A),y[A+3]=a.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,y}}var tm=256,PM=3,IM=20,xm=256,Sm=16,LM=3,FM=new H,DM=new rt,sa=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:l=FM}=s,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let p=h.autoClear,m=h.autoClearColor,_=h.autoClearDepth,b=h.autoClearStencil,M=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,M===null&&(e.background=h.getClearColor(DM));let y=new Zs(n,i,d);return y.position.copy(l),y.update(h,e),h.autoClear=p,h.autoClearColor=m,h.autoClearDepth=_,h.autoClearStencil=b,e.background=M,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tm,Ro(e))}_fromTexture(e,t){e.mapping===or||e.mapping===Mr?this._setSize(e.image.length===0?tm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ph(e,!1,!1),n=Math.log2(e)-PM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ph(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=NM(),this._integrationMaterial=kM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Sm);for(let a=0;a<=n;a++){let l=r.lodToRoughness(a,n);if(a>n-LM)s.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let h=l>0?Math.log2(t)+.5*Math.log2(6/(xm*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=h,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=UM());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function NM(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xm}u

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
	`)}function kM(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sm}},`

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
	`)}function UM(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${IM}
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
	`)}function OM(r){let e=new WeakMap,t=new WeakMap,n=null;function i(m,_=!1){return m==null?null:_?a(m):s(m)}function s(m){if(m&&m.isTexture){let _=m.mapping;if(_===bo||_===vo)if(e.has(m)){let b=e.get(m).texture;return l(b,m.mapping)}else{let b=m.image;if(b&&b.height>0){let M=new Io(b.height);return M.fromEquirectangularTexture(r,m),e.set(m,M),m.addEventListener("dispose",u),l(M.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let _=m.mapping,b=_===bo||_===vo,M=_===or||_===Mr;if(b||M){let y=t.get(m),v=y!==void 0?y.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==v)return n===null&&(n=new sa(r)),y=b?n.fromEquirectangular(m,y):n.fromCubemap(m,y),y.texture.pmremVersion=m.pmremVersion,t.set(m,y),y.texture;if(y!==void 0)return y.texture;{let T=m.image;return b&&T&&T.height>0||M&&T&&h(T)?(n===null&&(n=new sa(r)),y=b?n.fromEquirectangular(m):n.fromCubemap(m),y.texture.pmremVersion=m.pmremVersion,t.set(m,y),m.addEventListener("dispose",d),y.texture):null}}}return m}function l(m,_){return _===bo?m.mapping=or:_===vo&&(m.mapping=Mr),m}function h(m){let _=0,b=6;for(let M=0;M<b;M++)m[M]!==void 0&&_++;return _===b}function u(m){let _=m.target;_.removeEventListener("dispose",u);let b=e.get(_);b!==void 0&&(e.delete(_),b.dispose())}function d(m){let _=m.target;_.removeEventListener("dispose",d);let b=t.get(_);b!==void 0&&(t.delete(_),b.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:p}}function BM(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Jn("WebGLRenderer: "+n+" extension not supported."),i}}}function zM(r,e,t,n){let i={},s=new WeakMap,a=new FinalizationRegistry(b=>delete i[b]);function l(b){h(b.target)}function h(b){b.index!==null&&e.remove(b.index);for(let y in b.attributes)e.remove(b.attributes[y]);b.removeEventListener("dispose",l),delete i[b.id],a.unregister(b);let M=s.get(b);M&&(e.remove(M),s.delete(b)),n.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function u(b,M){return i[M.id]!==void 0||(M.addEventListener("dispose",l),i[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function d(b){let M=b.attributes;for(let y in M)e.update(M[y],r.ARRAY_BUFFER)}function p(b){let M=b.index,y=b.attributes.position,v=0;if(y===void 0)return;let T=M!==null?M.count:y.count-1,P=y.count>=65535?Us:ks,A=new P(Math.ceil(T/3)*6,1),N=A.array;if(M!==null){let S=M.array;v=M.version;for(let E=0,z=0;E<T;E+=3){let k=S[E+0],V=S[E+1],B=S[E+2];N[z++]=k,N[z++]=V,N[z++]=V,N[z++]=B,N[z++]=B,N[z++]=k}}else{v=y.version;for(let S=0,E=0;S<T;S+=3){let z=S+0,k=S+1,V=S+2;N[E++]=z,N[E++]=k,N[E++]=k,N[E++]=V,N[E++]=V,N[E++]=z}}A.version=v;let I=s.get(b);I&&e.remove(I),s.set(b,A)}function m(b){let M=s.get(b);if(M){let y=b.index;y!==null&&M.version<y.version&&p(b)}else p(b);return s.get(b)}function _(){for(let b in i){let M=i[b].deref();M!==void 0&&h(M)}}return{get:u,update:d,getWireframeAttribute:m,dispose:_}}function GM(r,e,t){let n;function i(p){n=p}let s,a;function l(p){s=p.type,a=p.bytesPerElement}function h(p,m){r.drawElements(n,m,s,p*a),t.update(m,n,1)}function u(p,m,_){_!==0&&(r.drawElementsInstanced(n,m,s,p*a,_),t.update(m,n,_))}function d(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,p,0,_);let M=0;for(let y=0;y<_;y++)M+=m[y];t.update(M,n,1)}this.setMode=i,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function HM(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,l){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=l*(s/3);break;case r.LINES:t.lines+=l*(s/2);break;case r.LINE_STRIP:t.lines+=l*(s-1);break;case r.LINE_LOOP:t.lines+=l*s;break;case r.POINTS:t.points+=l*s;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function VM(r,e,t){let n=new WeakMap,i=new Nt;function s(a,l,h){let u=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=d!==void 0?d.length:0,m=n.get(l);if(m===void 0||m.count!==p){let z=function(){S.dispose(),n.delete(l),l.removeEventListener("dispose",z)};m!==void 0&&m.texture.dispose();let _=l.morphAttributes.position!==void 0,b=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,y=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],P=0;_===!0&&(P=1),b===!0&&(P=2),M===!0&&(P=3);let A=l.attributes.position.count*P,N=1;A>e.maxTextureSize&&(N=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let I=new Float32Array(A*N*4*p),S=new za(I,A,N,p);S.type=An,S.needsUpdate=!0;let E=P*4;for(let k=0;k<p;k++){let V=y[k],B=v[k],j=T[k],ee=A*N*4*k;for(let re=0;re<V.count;re++){let Z=re*E;_===!0&&(i.fromBufferAttribute(V,re),I[ee+Z+0]=i.x,I[ee+Z+1]=i.y,I[ee+Z+2]=i.z,I[ee+Z+3]=0),b===!0&&(i.fromBufferAttribute(B,re),I[ee+Z+4]=i.x,I[ee+Z+5]=i.y,I[ee+Z+6]=i.z,I[ee+Z+7]=0),M===!0&&(i.fromBufferAttribute(j,re),I[ee+Z+8]=i.x,I[ee+Z+9]=i.y,I[ee+Z+10]=i.z,I[ee+Z+11]=j.itemSize===4?i.w:1)}}m={count:p,texture:S,size:new Le(A,N)},n.set(l,m),l.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let _=0;for(let M=0;M<u.length;M++)_+=u[M];let b=l.morphTargetsRelative?1:1-_;h.getUniforms().setValue(r,"morphTargetBaseInfluence",b),h.getUniforms().setValue(r,"morphTargetInfluences",u)}h.getUniforms().setValue(r,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",m.size)}return{update:s}}function WM(r,e,t,n,i){let s=new WeakMap;function a(u){let d=i.render.frame,p=u.geometry,m=e.get(u,p);if(s.get(m)!==d&&(e.update(m),s.set(m,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),s.get(u)!==d&&(t.update(u.instanceMatrix,r.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,r.ARRAY_BUFFER),s.set(u,d))),u.isSkinnedMesh){let _=u.skeleton;s.get(_)!==d&&(_.update(),s.set(_,d))}return m}function l(){s=new WeakMap}function h(u){let d=u.target;d.removeEventListener("dispose",h),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:l}}var qM={[Vu]:"LINEAR_TONE_MAPPING",[Wu]:"REINHARD_TONE_MAPPING",[qu]:"CINEON_TONE_MAPPING",[ju]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[Jr]:"NEUTRAL_TONE_MAPPING",[Xu]:"CUSTOM_TONE_MAPPING"};function jM(r,e,t,n,i,s){let a=new Hn(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,d=new on;d.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let p=new fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Ft(d,p),_=new Xr(-1,1,1,-1,0,1),b=null,M=null,y=!1,v,T=null,P=[],A=!1,N=performance.now();this.setSize=function(I,S){a.setSize(I,S),l!==null&&l.setSize(I,S),h!==null&&h.setSize(I,S);for(let E=0;E<P.length;E++){let z=P[E];z.setSize&&z.setSize(I,S)}},this.setEffects=function(I){P=I,A=P.length>0&&P[0].isRenderPass===!0;let S=a.width,E=a.height;P.length>0&&l===null&&(l=new Hn(S,E,{type:ui,depthBuffer:!1,stencilBuffer:!1}),h=new Hn(S,E,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let z=i===!0&&P.some(k=>k.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&u===null&&(u=new Qi(S,E),s===!0&&(u.format=Ni,u.type=Zr)),a.dispose(),a.depthTexture=z?u:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let k=0;k<P.length;k++){let V=P[k];V.setSize&&V.setSize(S,E),z&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(u)}},this.begin=function(I,S){if(y||I.toneMapping===Fi&&P.length===0)return!1;if(T=S,S!==null){let E=S.width,z=S.height;(a.width!==E||a.height!==z)&&this.setSize(E,z)}return A===!1&&I.setRenderTarget(a),v=I.toneMapping,I.toneMapping=Fi,!0},this.hasRenderPass=function(){return A},this.end=function(I){I.toneMapping=v,y=!0;let S=performance.now(),E=(S-N)/1e3;N=S;let z=a,k=l;for(let V=0;V<P.length;V++){let B=P[V];B.enabled!==!1&&(B.render(I,k,z,E),B.needsSwap!==!1&&(z=k,k=k===l?h:l))}if(b!==I.outputColorSpace||M!==I.toneMapping){b=I.outputColorSpace,M=I.toneMapping,p.defines={},Et.getTransfer(b)===Ht&&(p.defines.SRGB_TRANSFER="");let V=qM[M];V&&(p.defines[V]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=z.texture,I.setRenderTarget(T),I.render(m,_),T=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u!==null&&u.dispose(),d.dispose(),p.dispose()}}var Mm=new fn,wm=new Qi(1,1),Em=new $a(1),Tm=new za,Am=new nl,Rm=new Ka,nm=[],im=[],rm=new Float32Array(16),sm=new Float32Array(9),am=new Float32Array(4);function ca(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=nm[i];if(s===void 0&&(s=new Float32Array(i),nm[i]=s),e!==0){n.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,r[a].toArray(s,l)}return s}function gn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function _n(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function mh(r,e){let t=im[e];t===void 0&&(t=new Int32Array(e),im[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function XM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function KM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;r.uniform2fv(this.addr,e),_n(t,e)}}function $M(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;r.uniform3fv(this.addr,e),_n(t,e)}}function YM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;r.uniform4fv(this.addr,e),_n(t,e)}}function JM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;am.set(n),r.uniformMatrix2fv(this.addr,!1,am),_n(t,n)}}function ZM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;sm.set(n),r.uniformMatrix3fv(this.addr,!1,sm),_n(t,n)}}function QM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;rm.set(n),r.uniformMatrix4fv(this.addr,!1,rm),_n(t,n)}}function ew(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function tw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;r.uniform2iv(this.addr,e),_n(t,e)}}function nw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;r.uniform3iv(this.addr,e),_n(t,e)}}function iw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;r.uniform4iv(this.addr,e),_n(t,e)}}function rw(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function sw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;r.uniform2uiv(this.addr,e),_n(t,e)}}function aw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;r.uniform3uiv(this.addr,e),_n(t,e)}}function ow(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;r.uniform4uiv(this.addr,e),_n(t,e)}}function gh(r){return r.version===0&&(r.compareFunction=s0,r.needsUpdate=!0),r}function cw(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=gh(wm):s=Mm,t.setTexture2D(e||s,i)}function lw(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Am,i)}function hw(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=gh(Em):s=Rm,t.setTextureCube(e||s,i)}function uw(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Tm,i)}function dw(r){switch(r){case 5126:return XM;case 35664:return KM;case 35665:return $M;case 35666:return YM;case 35674:return JM;case 35675:return ZM;case 35676:return QM;case 5124:case 35670:return ew;case 35667:case 35671:return tw;case 35668:case 35672:return nw;case 35669:case 35673:return iw;case 5125:return rw;case 36294:return sw;case 36295:return aw;case 36296:return ow;case 35678:case 36198:case 36298:case 36306:case 35682:return cw;case 35679:case 36299:case 36307:return lw;case 35680:case 36300:case 36308:case 36293:return hw;case 36289:case 36303:case 36311:case 36292:return uw}}function fw(r,e){r.uniform1fv(this.addr,e)}function pw(r,e){let t=ca(e,this.size,2);r.uniform2fv(this.addr,t)}function mw(r,e){let t=ca(e,this.size,3);r.uniform3fv(this.addr,t)}function gw(r,e){let t=ca(e,this.size,4);r.uniform4fv(this.addr,t)}function _w(r,e){let t=ca(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function bw(r,e){let t=ca(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function vw(r,e){let t=ca(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function yw(r,e){r.uniform1iv(this.addr,e)}function xw(r,e){r.uniform2iv(this.addr,e)}function Sw(r,e){r.uniform3iv(this.addr,e)}function Mw(r,e){r.uniform4iv(this.addr,e)}function ww(r,e){r.uniform1uiv(this.addr,e)}function Ew(r,e){r.uniform2uiv(this.addr,e)}function Tw(r,e){r.uniform3uiv(this.addr,e)}function Aw(r,e){r.uniform4uiv(this.addr,e)}function Rw(r,e,t){let n=this.cache,i=e.length,s=mh(t,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=gh(wm):a=Mm;for(let l=0;l!==i;++l)t.setTexture2D(e[l]||a,s[l])}function Cw(r,e,t){let n=this.cache,i=e.length,s=mh(t,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Am,s[a])}function Pw(r,e,t){let n=this.cache,i=e.length,s=mh(t,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=gh(Em):a=Rm;for(let l=0;l!==i;++l)t.setTextureCube(e[l]||a,s[l])}function Iw(r,e,t){let n=this.cache,i=e.length,s=mh(t,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Tm,s[a])}function Lw(r){switch(r){case 5126:return fw;case 35664:return pw;case 35665:return mw;case 35666:return gw;case 35674:return _w;case 35675:return bw;case 35676:return vw;case 5124:case 35670:return yw;case 35667:case 35671:return xw;case 35668:case 35672:return Sw;case 35669:case 35673:return Mw;case 5125:return ww;case 36294:return Ew;case 36295:return Tw;case 36296:return Aw;case 35678:case 36198:case 36298:case 36306:case 35682:return Rw;case 35679:case 36299:case 36307:return Cw;case 35680:case 36300:case 36308:case 36293:return Pw;case 36289:case 36303:case 36311:case 36292:return Iw}}var v0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dw(t.type)}},y0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lw(t.type)}},x0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let l=i[s];l.setValue(e,t[l.id],n)}}},g0=/(\w+)(\])?(\[|\.)?/g;function om(r,e){r.seq.push(e),r.map[e.id]=e}function Fw(r,e,t){let n=r.name,i=n.length;for(g0.lastIndex=0;;){let s=g0.exec(n),a=g0.lastIndex,l=s[1],h=s[2]==="]",u=s[3];if(h&&(l=l|0),u===void 0||u==="["&&a+2===i){om(t,u===void 0?new v0(l,r,e):new y0(l,r,e));break}else{let p=t.map[l];p===void 0&&(p=new x0(l),om(t,p)),t=p}}}var ra=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),h=e.getUniformLocation(t,l.name);Fw(l,h,this)}let i=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let l=t[s],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function cm(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Dw=37297,Nw=0;function kw(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var lm=new ft;function Uw(r){Et._getMatrix(lm,Et.workingColorSpace,r);let e=`mat3( ${lm.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(r)){case Oa:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function hm(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+kw(r.getShaderSource(e),l)}else return s}function Ow(r,e){let t=Uw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bw={[Vu]:"Linear",[Wu]:"Reinhard",[qu]:"Cineon",[ju]:"ACESFilmic",[Ku]:"AgX",[Jr]:"Neutral",[Xu]:"Custom"};function zw(r,e){let t=Bw[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dh=new H;function Gw(){Et.getLuminanceCoefficients(dh);let r=dh.x.toFixed(4),e=dh.y.toFixed(4),t=dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function Vw(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ww(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,l=1;s.type===r.FLOAT_MAT2&&(l=2),s.type===r.FLOAT_MAT3&&(l=3),s.type===r.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:l}}return t}function Po(r){return r!==""}function um(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dm(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qw=/^[ \t]*#include +<([\w\d./]+)>/gm;function S0(r){return r.replace(qw,jw)}function jw(r,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return S0(t)}var Xw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fm(r){return r.replace(Xw,Kw)}function Kw(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function pm(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var $w={[ar]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function Yw(r){return $w[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jw={[Mr]:"ENVMAP_MODE_REFRACTION"};function Zw(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Jw[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qw={[Hu]:"ENVMAP_BLENDING_MULTIPLY",[Rp]:"ENVMAP_BLENDING_MIX",[Cp]:"ENVMAP_BLENDING_ADD"};function e2(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Qw[r.combine]||"ENVMAP_BLENDING_NONE"}function t2(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,l=t.fragmentShader,h=Yw(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Zw(t),p=e2(t),m=Hw(t),_=Vw(s),b=i.createProgram(),M,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Po).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Po).join(`
`),y.length>0&&(y+=`
`)):(M=[pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),y=[pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?zw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,Ow("linearToOutputTexel",t.outputColorSpace),Gw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),a=S0(a),a=um(a,t),a=dm(a,t),l=S0(l),l=um(l,t),l=dm(l,t),a=fm(a),l=fm(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,M=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",t.glslVersion===o0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===o0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let T=v+M+a,P=v+y+l,A=cm(i,i.VERTEX_SHADER,T),N=cm(i,i.FRAGMENT_SHADER,P);i.attachShader(b,A),i.attachShader(b,N),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function I(k){if(r.debug.checkShaderErrors){let V=i.getProgramInfoLog(b)||"",B=i.getShaderInfoLog(A)||"",j=i.getShaderInfoLog(N)||"",ee=V.trim(),re=B.trim(),Z=j.trim(),X=!0,ce=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,b,A,N);else{let oe=hm(i,A,"vertex"),ge=hm(i,N,"fragment");ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+ee+`
`+oe+`
`+ge)}else ee!==""?et("WebGLProgram: Program Info Log:",ee):(re===""||Z==="")&&(ce=!1);ce&&(k.diagnostics={runnable:X,programLog:ee,vertexShader:{log:re,prefix:M},fragmentShader:{log:Z,prefix:y}})}i.deleteShader(A),i.deleteShader(N),S=new ra(i,b),E=Ww(i,b)}let S;this.getUniforms=function(){return S===void 0&&I(this),S};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(b,Dw)),z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nw++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=A,this.fragmentShader=N,this}var n2=0,M0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new w0(e),t.set(e,n)),n}},w0=class{constructor(e){this.id=n2++,this.code=e,this.usedTimes=0}};function i2(r){return r===wr||r===Eo||r===To}function r2(r,e,t,n,i,s){let a=new Ds,l=new M0,h=new Set,u=[],d=new Map,p=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return h.add(S),S===0?"uv":`uv${S}`}function b(S,E,z,k,V,B){let j=k.fog,ee=V.geometry,re=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?k.environment:null,Z=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,X=e.get(S.envMap||re,Z),ce=m[S.type],oe=n.precision;S.precision!==null&&(oe=n.getMaxPrecision(S.precision),oe!==S.precision&&et("WebGLProgram.getParameters:",S.precision,"not supported, using",oe,"instead."));let ge=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Ee=ge!==void 0?ge.length:0,Ve=0;ee.morphAttributes.position!==void 0&&(Ve=1),ee.morphAttributes.normal!==void 0&&(Ve=2),ee.morphAttributes.color!==void 0&&(Ve=3);let De,se,Me,Ne;if(ce){let Ue=Ui[ce];De=Ue.vertexShader,se=Ue.fragmentShader}else{De=S.vertexShader,se=S.fragmentShader;let Ue=l.getVertexShaderStage(S),pt=l.getFragmentShaderStage(S);l.update(S,Ue,pt),Me=Ue.id,Ne=pt.id}let We=r.getRenderTarget(),Pe=r.state.buffers.depth.getReversed(),Xe=V.isInstancedMesh===!0,wt=V.isBatchedMesh===!0,ve=!!S.map,Fe=!!S.matcap,_t=!!X,K=_t&&X.isPMREMTexture===!0,he=!!S.aoMap,_e=!!S.lightMap,Ie=!!S.bumpMap&&S.wireframe===!1,Ce=!!S.normalMap,ot=!!S.displacementMap,Ye=!!S.emissiveMap,gt=!!S.metalnessMap,mt=!!S.roughnessMap,At=S.anisotropy>0,W=S.clearcoat>0,Wt=S.diffuseRoughness>0,bt=S.dispersion>0,kt=S.retroreflectivity>0,Te=S.iridescence>0,Ct=S.sheen>0,tt=S.transmission>0,ut=At&&!!S.anisotropyMap,U=W&&!!S.clearcoatMap,F=W&&!!S.clearcoatNormalMap,ie=W&&!!S.clearcoatRoughnessMap,we=Wt&&!!S.diffuseRoughnessMap,be=Te&&!!S.iridescenceMap,ke=Te&&!!S.iridescenceThicknessMap,ze=Ct&&!!S.sheenColorMap,de=Ct&&!!S.sheenRoughnessMap,fe=!!S.specularMap,Oe=!!S.specularColorMap,$e=!!S.specularIntensityMap,G=tt&&!!S.transmissionMap,ue=tt&&!!S.thicknessMap,ye=!!S.gradientMap,J=!!S.alphaMap,Q=S.alphaTest>0,Be=!!S.alphaHash,st=!!S.extensions,xe=Fi;S.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(xe=r.toneMapping);let ct=K?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Qe={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:De,fragmentShader:se,defines:S.defines,customVertexShaderID:Me,customFragmentShaderID:Ne,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:oe,batching:wt,batchingColor:wt&&V._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&V.instanceColor!==null,instancingMorph:Xe&&V.morphTexture!==null,outputColorSpace:We===null?r.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:ve,matcap:Fe,envMap:_t,envMapMode:_t&&X.mapping,envMapPMREM:K,envMapMaxLod:K?ct.length-1:null,envMapSize:K?ct[0].width:null,aoMap:he,lightMap:_e,bumpMap:Ie,normalMap:Ce,displacementMap:ot,emissiveMap:Ye,normalMapObjectSpace:Ce&&S.normalMapType===Fp,normalMapTangentSpace:Ce&&S.normalMapType===ch,packedNormalMap:Ce&&S.normalMapType===ch&&i2(S.normalMap.format),metalnessMap:gt,roughnessMap:mt,anisotropy:At,anisotropyMap:ut,clearcoat:W,clearcoatMap:U,clearcoatNormalMap:F,clearcoatRoughnessMap:ie,diffuseRoughness:Wt,diffuseRoughnessMap:we,dispersion:bt,retroreflection:kt,iridescence:Te,iridescenceMap:be,iridescenceThicknessMap:ke,sheen:Ct,sheenColorMap:ze,sheenRoughnessMap:de,specularMap:fe,specularColorMap:Oe,specularIntensityMap:$e,transmission:tt,transmissionMap:G,thicknessMap:ue,gradientMap:ye,opaque:S.transparent===!1&&S.blending===ea&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:Q,alphaHash:Be,combine:S.combine,mapUv:ve&&_(S.map.channel),aoMapUv:he&&_(S.aoMap.channel),lightMapUv:_e&&_(S.lightMap.channel),bumpMapUv:Ie&&_(S.bumpMap.channel),normalMapUv:Ce&&_(S.normalMap.channel),displacementMapUv:ot&&_(S.displacementMap.channel),emissiveMapUv:Ye&&_(S.emissiveMap.channel),metalnessMapUv:gt&&_(S.metalnessMap.channel),roughnessMapUv:mt&&_(S.roughnessMap.channel),anisotropyMapUv:ut&&_(S.anisotropyMap.channel),clearcoatMapUv:U&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:F&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&_(S.diffuseRoughnessMap.channel),iridescenceMapUv:be&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:de&&_(S.sheenRoughnessMap.channel),specularMapUv:fe&&_(S.specularMap.channel),specularColorMapUv:Oe&&_(S.specularColorMap.channel),specularIntensityMapUv:$e&&_(S.specularIntensityMap.channel),transmissionMapUv:G&&_(S.transmissionMap.channel),thicknessMapUv:ue&&_(S.thicknessMap.channel),alphaMapUv:J&&_(S.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(Ce||At),vertexNormals:!!ee.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!ee.attributes.uv&&(ve||J),fog:!!j,useFog:S.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||ee.attributes.normal===void 0&&Ce===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Pe,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:ee.attributes.position!==void 0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ve,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&z.length>0,shadowMapType:r.shadowMap.type,toneMapping:xe,decodeVideoTexture:ve&&S.map.isVideoTexture===!0&&Et.getTransfer(S.map.colorSpace)===Ht,decodeVideoTextureEmissive:Ye&&S.emissiveMap.isVideoTexture===!0&&Et.getTransfer(S.emissiveMap.colorSpace)===Ht,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Zn,flipSided:S.side===wn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:st&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&S.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Qe.vertexUv1s=h.has(1),Qe.vertexUv2s=h.has(2),Qe.vertexUv3s=h.has(3),h.clear(),Qe}function M(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let z in S.defines)E.push(z),E.push(S.defines[z]);return S.isRawShaderMaterial===!1&&(y(E,S),v(E,S)),E.push(S.customProgramCacheKey),E.join()}function y(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapPMREM),S.push(E.envMapMaxLod),S.push(E.envMapSize),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.diffuseRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.numSunLights),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numSunLightShadows),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbeGrids),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function v(S,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function T(S){let E=m[S.type],z;if(E){let k=Ui[E];z=$p.clone(k.uniforms)}else z=S.uniforms;return z}function P(S,E){let z=d.get(E);return z!==void 0?++z.usedTimes:(z=new t2(r,E,S,i),u.push(z),d.set(E,z)),z}function A(S){if(--S.usedTimes===0){let E=u.indexOf(S);u[E]=u[u.length-1],u.pop(),d.delete(S.cacheKey),S.destroy()}}function N(S){l.remove(S)}function I(){l.dispose()}return{getParameters:b,getProgramCacheKey:M,getUniforms:T,acquireProgram:P,releaseProgram:A,releaseShaderCache:N,programs:u,dispose:I}}function s2(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let l=r.get(a);return l===void 0&&(l={},r.set(a,l)),l}function n(a){r.delete(a)}function i(a,l,h){r.get(a)[l]=h}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function a2(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function mm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function gm(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(m){let _=0;return m.isInstancedMesh&&(_+=2),m.isSkinnedMesh&&(_+=1),_}function l(m,_,b,M,y,v){let T=r[e];return T===void 0?(T={id:m.id,object:m,geometry:_,material:b,materialVariant:a(m),groupOrder:M,renderOrder:m.renderOrder,z:y,group:v},r[e]=T):(T.id=m.id,T.object=m,T.geometry=_,T.material=b,T.materialVariant=a(m),T.groupOrder=M,T.renderOrder=m.renderOrder,T.z=y,T.group=v),e++,T}function h(m,_,b,M,y,v,T){T.reversedDepth===!0&&(y=-y);let P=l(m,_,b,M,y,v);b.transmission>0?n.push(P):b.transparent===!0?i.push(P):t.push(P)}function u(m,_,b,M,y,v){let T=l(m,_,b,M,y,v);b.transmission>0?n.unshift(T):b.transparent===!0?i.unshift(T):t.unshift(T)}function d(m,_){t.length>1&&t.sort(m||a2),n.length>1&&n.sort(_||mm),i.length>1&&i.sort(_||mm)}function p(){for(let m=e,_=r.length;m<_;m++){let b=r[m];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:h,unshift:u,finish:p,sort:d}}function o2(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new gm,r.set(n,[a])):i>=s.length?(a=new gm,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function c2(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new rt};break;case"SpotLight":t={position:new H,direction:new H,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new H,halfWidth:new H,halfHeight:new H};break}return r[e.id]=t,t}}}function l2(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var h2=0;function u2(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function d2(r){let e=new c2,t=l2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,s=new dt,a=new dt;function l(u){let d=0,p=0,m=0,_=0,b=0,M=0,y=0,v=0,T=0,P=0,A=0,N=0,I=0,S=0,E=0,z=0;u.sort(u2);for(let V=0,B=u.length;V<B;V++){let j=u[V],ee=j.color,re=j.intensity,Z=j.distance,X=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===wr?X=j.shadow.map.texture:X=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)d+=ee.r*re,p+=ee.g*re,m+=ee.b*re;else if(j.isSunLight){let ce=e.get(j);if(ce.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let oe=j.shadow,ge=t.get(j);ge.shadowIntensity=oe.intensity,ge.shadowBias=oe.bias,ge.shadowNormalBias=oe.normalBias,ge.shadowRadius=oe.radius,ge.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),n.sunShadow[b]=ge,n.sunShadowMap[b]=X;let Ee=oe.getViewportCount();for(let Ve=0;Ve<Ee;Ve++)n.sunShadowMatrix[M+Ve]=oe.getMatrix(Ve),n.sunShadowCascade[M+Ve]=oe._cascadeData[Ve];M+=Ee,b++}n.sun[_]=ce,_++}else if(j.isDirectionalLight){let ce=e.get(j);if(ce.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let oe=j.shadow,ge=t.get(j);ge.shadowIntensity=oe.intensity,ge.shadowBias=oe.bias,ge.shadowNormalBias=oe.normalBias,ge.shadowRadius=oe.radius,ge.shadowMapSize=oe.mapSize,n.directionalShadow[y]=ge,n.directionalShadowMap[y]=X,n.directionalShadowMatrix[y]=j.shadow.matrix,N++}n.directional[y]=ce,y++}else if(j.isSpotLight){let ce=e.get(j);ce.position.setFromMatrixPosition(j.matrixWorld),ce.color.copy(ee).multiplyScalar(re),ce.distance=Z,ce.coneCos=Math.cos(j.angle),ce.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),ce.decay=j.decay,n.spot[T]=ce;let oe=j.shadow;if(j.map&&(n.spotLightMap[E]=j.map,E++,oe.updateMatrices(j),j.castShadow&&z++),n.spotLightMatrix[T]=oe.matrix,j.castShadow){let ge=t.get(j);ge.shadowIntensity=oe.intensity,ge.shadowBias=oe.bias,ge.shadowNormalBias=oe.normalBias,ge.shadowRadius=oe.radius,ge.shadowMapSize=oe.mapSize,n.spotShadow[T]=ge,n.spotShadowMap[T]=X,S++}T++}else if(j.isRectAreaLight){let ce=e.get(j);ce.color.copy(ee).multiplyScalar(re),ce.halfWidth.set(j.width*.5,0,0),ce.halfHeight.set(0,j.height*.5,0),n.rectArea[P]=ce,P++}else if(j.isPointLight){let ce=e.get(j);if(ce.color.copy(j.color).multiplyScalar(j.intensity),ce.distance=j.distance,ce.decay=j.decay,j.castShadow){let oe=j.shadow,ge=t.get(j);ge.shadowIntensity=oe.intensity,ge.shadowBias=oe.bias,ge.shadowNormalBias=oe.normalBias,ge.shadowRadius=oe.radius,ge.shadowMapSize=oe.mapSize,ge.shadowCameraNear=oe.camera.near,ge.shadowCameraFar=oe.camera.far,n.pointShadow[v]=ge,n.pointShadowMap[v]=X,n.pointShadowMatrix[v]=j.shadow.matrix,I++}n.point[v]=ce,v++}else if(j.isHemisphereLight){let ce=e.get(j);ce.skyColor.copy(j.color).multiplyScalar(re),ce.groundColor.copy(j.groundColor).multiplyScalar(re),n.hemi[A]=ce,A++}}P>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=m;let k=n.hash;(k.sunLength!==_||k.directionalLength!==y||k.pointLength!==v||k.spotLength!==T||k.rectAreaLength!==P||k.hemiLength!==A||k.numSunShadows!==b||k.numDirectionalShadows!==N||k.numPointShadows!==I||k.numSpotShadows!==S||k.numSpotMaps!==E)&&(n.sun.length=_,n.directional.length=y,n.spot.length=T,n.rectArea.length=P,n.point.length=v,n.hemi.length=A,n.sunShadow.length=b,n.sunShadowMap.length=b,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+E-z,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=z,k.sunLength=_,k.directionalLength=y,k.pointLength=v,k.spotLength=T,k.rectAreaLength=P,k.hemiLength=A,k.numSunShadows=b,k.numDirectionalShadows=N,k.numPointShadows=I,k.numSpotShadows=S,k.numSpotMaps=E,n.version=h2++)}function h(u,d){let p=0,m=0,_=0,b=0,M=0,y=0,v=d.matrixWorldInverse;for(let T=0,P=u.length;T<P;T++){let A=u[T];if(A.isSunLight){let N=n.sun[p];N.direction.setFromMatrixPosition(A.matrixWorld),N.direction.transformDirection(v),p++}else if(A.isDirectionalLight){let N=n.directional[m];N.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),N.direction.sub(i),N.direction.transformDirection(v),m++}else if(A.isSpotLight){let N=n.spot[b];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(v),N.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),N.direction.sub(i),N.direction.transformDirection(v),b++}else if(A.isRectAreaLight){let N=n.rectArea[M];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(v),a.identity(),s.copy(A.matrixWorld),s.premultiply(v),a.extractRotation(s),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),M++}else if(A.isPointLight){let N=n.point[_];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(v),_++}else if(A.isHemisphereLight){let N=n.hemi[y];N.direction.setFromMatrixPosition(A.matrixWorld),N.direction.transformDirection(v),y++}}}return{setup:l,setupView:h,state:n}}function _m(r){let e=new d2(r),t=[],n=[],i=[];function s(p){d.camera=p,t.length=0,n.length=0,i.length=0}function a(p){p.isLightProbeGrid?i.push(p):t.push(p)}function l(p){n.push(p)}function h(){e.setup(t),i.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function u(p){e.setupView(t,p)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function f2(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),l;return a===void 0?(l=new _m(r),e.set(i,[l])):s>=a.length?(l=new _m(r),a.push(l)):l=a[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var p2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m2=`uniform sampler2D shadow_pass;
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
}`,g2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],_2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],bm=new dt,Co=new H,_0=new H;function b2(r,e,t){let n=new xr,i=new Le,s=new Le,a=new Nt,l=new pl,h=new ml,u={},d=t.maxTextureSize,p={[Li]:wn,[wn]:Li,[Zn]:Zn},m=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:p2,fragmentShader:m2}),_=m.clone();_.defines.HORIZONTAL_PASS=1;let b=new on;b.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ft(b,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let v=this.type;this.render=function(I,S,E){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;this.type===lp&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let z=r.getRenderTarget(),k=r.getActiveCubeFace(),V=r.getActiveMipmapLevel(),B=r.state;B.setBlending($r),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let j=v!==this.type;j&&S.traverse(function(ee){ee.material&&(Array.isArray(ee.material)?ee.material.forEach(re=>re.needsUpdate=!0):ee.material.needsUpdate=!0)});for(let ee=0,re=I.length;ee<re;ee++){let Z=I[ee],X=Z.shadow;if(X===void 0){et("WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let ce=X.getFrameExtents();i.multiply(ce),s.copy(X.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(s.x=Math.floor(d/ce.x),i.x=s.x*ce.x,X.mapSize.x=s.x),i.y>d&&(s.y=Math.floor(d/ce.y),i.y=s.y*ce.y,X.mapSize.y=s.y));let oe=r.state.buffers.depth.getReversed();if(X.camera._reversedDepth=oe,X.map===null||j===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Qs){if(Z.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Hn(i.x,i.y,{format:wr,type:ui,minFilter:dn,magFilter:dn,generateMipmaps:!1}),X.map.texture.name=Z.name+".shadowMap",X.map.depthTexture=new Qi(i.x,i.y,An),X.map.depthTexture.name=Z.name+".shadowMapDepth",X.map.depthTexture.format=Ti,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Kt,X.map.depthTexture.magFilter=Kt}else Z.isPointLight?(X.map=new Io(i.x),X.map.depthTexture=new $a(i.x,hi)):(X.map=new Hn(i.x,i.y),X.map.depthTexture=new Qi(i.x,i.y,hi)),X.map.depthTexture.name=Z.name+".shadowMap",X.map.depthTexture.format=Ti,this.type===ar?(X.map.depthTexture.compareFunction=oe?r0:i0,X.map.depthTexture.minFilter=dn,X.map.depthTexture.magFilter=dn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Kt,X.map.depthTexture.magFilter=Kt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==i.x||X.map.height!==i.y)&&X.map.setSize(i.x,i.y);let ge=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Z.isPointLight!==!0&&X.updateMatrices(Z,E);let Ee=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:E.layers;for(let Ve=0;Ve<ge;Ve++){let De=X.getCamera(Ve);if(Z.isPointLight){let se=X.camera,Me=X.matrix,Ne=Z.distance||se.far;Ne!==se.far&&(se.far=Ne,se.updateProjectionMatrix()),Co.setFromMatrixPosition(Z.matrixWorld),se.position.copy(Co),_0.copy(se.position),_0.add(g2[Ve]),se.up.copy(_2[Ve]),se.lookAt(_0),se.updateMatrixWorld(),Me.makeTranslation(-Co.x,-Co.y,-Co.z),bm.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),X._frustum.setFromProjectionMatrix(bm,se.coordinateSystem,se.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)r.setRenderTarget(X.map,Ve),r.clear();else{Ve===0&&(r.setRenderTarget(X.map),r.clear());let se=X.getViewport(Ve);a.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),B.viewport(a)}n=X.getFrustum(Ve),A(S,E,De,Z,Ee,this.type)}X.isPointLightShadow!==!0&&this.type===Qs&&T(X,E),X.needsUpdate=!1}v=this.type,y.needsUpdate=!1,r.setRenderTarget(z,k,V)};function T(I,S){let E=e.update(M);m.defines.VSM_SAMPLES!==I.blurSamples&&(m.defines.VSM_SAMPLES=I.blurSamples,_.defines.VSM_SAMPLES=I.blurSamples,m.needsUpdate=!0,_.needsUpdate=!0),I.mapPass===null?I.mapPass=new Hn(i.x,i.y,{format:wr,type:ui}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),m.uniforms.shadow_pass.value=I.map.depthTexture,m.uniforms.resolution.value.set(I.map.width,I.map.height),m.uniforms.radius.value=I.radius,r.setRenderTarget(I.mapPass),r.clear(),r.renderBufferDirect(S,null,E,m,M,null),_.uniforms.shadow_pass.value=I.mapPass.texture,_.uniforms.resolution.value.set(I.map.width,I.map.height),_.uniforms.radius.value=I.radius,r.setRenderTarget(I.map),r.clear(),r.renderBufferDirect(S,null,E,_,M,null)}function P(I,S,E,z){let k=null,V=E.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(V!==void 0)k=V;else if(k=E.isPointLight===!0?h:l,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let B=k.uuid,j=S.uuid,ee=u[B];ee===void 0&&(ee={},u[B]=ee);let re=ee[j];re===void 0&&(re=k.clone(),ee[j]=re,S.addEventListener("dispose",N)),k=re}if(k.visible=S.visible,k.wireframe=S.wireframe,z===Qs?k.side=S.shadowSide!==null?S.shadowSide:S.side:k.side=S.shadowSide!==null?S.shadowSide:p[S.side],k.alphaMap=S.alphaMap,k.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,k.map=S.map,k.clipShadows=S.clipShadows,k.clippingPlanes=S.clippingPlanes,k.clipIntersection=S.clipIntersection,k.displacementMap=S.displacementMap,k.displacementScale=S.displacementScale,k.displacementBias=S.displacementBias,k.wireframeLinewidth=S.wireframeLinewidth,k.linewidth=S.linewidth,E.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let B=r.properties.get(k);B.light=E}return k}function A(I,S,E,z,k,V){if(I.visible===!1)return;if(I.layers.test(k)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&V===Qs)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,I.matrixWorld);let ee=e.update(I),re=I.material;if(Array.isArray(re)){let Z=ee.groups;for(let X=0,ce=Z.length;X<ce;X++){let oe=Z[X],ge=re[oe.materialIndex];if(ge&&ge.visible){let Ee=P(I,ge,z,V);I.onBeforeShadow(r,I,S,E,ee,Ee,oe),r.renderBufferDirect(E,null,ee,Ee,I,oe),I.onAfterShadow(r,I,S,E,ee,Ee,oe)}}}else if(re.visible){let Z=P(I,re,z,V);I.onBeforeShadow(r,I,S,E,ee,Z,null),r.renderBufferDirect(E,null,ee,Z,I,null),I.onAfterShadow(r,I,S,E,ee,Z,null)}}let j=I.children;for(let ee=0,re=j.length;ee<re;ee++)A(j[ee],S,E,z,k,V)}function N(I){I.target.removeEventListener("dispose",N);for(let E in u){let z=u[E],k=I.target.uuid;k in z&&(z[k].dispose(),delete z[k])}}}function v2(r,e){function t(){let G=!1,ue=new Nt,ye=null,J=new Nt(0,0,0,0);return{setMask:function(Q){ye!==Q&&!G&&(r.colorMask(Q,Q,Q,Q),ye=Q)},setLocked:function(Q){G=Q},setClear:function(Q,Be,st,xe,ct){ct===!0&&(Q*=xe,Be*=xe,st*=xe),ue.set(Q,Be,st,xe),J.equals(ue)===!1&&(r.clearColor(Q,Be,st,xe),J.copy(ue))},reset:function(){G=!1,ye=null,J.set(-1,0,0,0)}}}function n(){let G=!1,ue=!1,ye=null,J=null,Q=null;return{setReversed:function(Be){if(ue!==Be){let st=e.get("EXT_clip_control");Be?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),ue=Be;let xe=Q;Q=null,this.setClear(xe)}},getReversed:function(){return ue},setTest:function(Be){Be?Pe(r.DEPTH_TEST):Xe(r.DEPTH_TEST)},setMask:function(Be){ye!==Be&&!G&&(r.depthMask(Be),ye=Be)},setFunc:function(Be){if(ue&&(Be=Vp[Be]),J!==Be){switch(Be){case Xc:r.depthFunc(r.NEVER);break;case Kc:r.depthFunc(r.ALWAYS);break;case $c:r.depthFunc(r.LESS);break;case Rs:r.depthFunc(r.LEQUAL);break;case Yc:r.depthFunc(r.EQUAL);break;case Jc:r.depthFunc(r.GEQUAL);break;case Zc:r.depthFunc(r.GREATER);break;case Qc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}J=Be}},setLocked:function(Be){G=Be},setClear:function(Be){Q!==Be&&(Q=Be,ue&&(Be=1-Be),r.clearDepth(Be))},reset:function(){G=!1,ye=null,J=null,Q=null,ue=!1}}}function i(){let G=!1,ue=null,ye=null,J=null,Q=null,Be=null,st=null,xe=null,ct=null;return{setTest:function(Qe){G||(Qe?Pe(r.STENCIL_TEST):Xe(r.STENCIL_TEST))},setMask:function(Qe){ue!==Qe&&!G&&(r.stencilMask(Qe),ue=Qe)},setFunc:function(Qe,Ue,pt){(ye!==Qe||J!==Ue||Q!==pt)&&(r.stencilFunc(Qe,Ue,pt),ye=Qe,J=Ue,Q=pt)},setOp:function(Qe,Ue,pt){(Be!==Qe||st!==Ue||xe!==pt)&&(r.stencilOp(Qe,Ue,pt),Be=Qe,st=Ue,xe=pt)},setLocked:function(Qe){G=Qe},setClear:function(Qe){ct!==Qe&&(r.clearStencil(Qe),ct=Qe)},reset:function(){G=!1,ue=null,ye=null,J=null,Q=null,Be=null,st=null,xe=null,ct=null}}}let s=new t,a=new n,l=new i,h={},u=new WeakMap,d={},p={},m={},_=new WeakMap,b=[],M=null,y=!1,v=null,T=null,P=null,A=null,N=null,I=null,S=null,E=new rt(0,0,0),z=0,k=!1,V=null,B=null,j=null,ee=null,re=null,Z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ce=0,oe=r.getParameter(r.VERSION);oe.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(oe)[1]),X=ce>=1):oe.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),X=ce>=2);let ge=null,Ee={},Ve=r.getParameter(r.SCISSOR_BOX),De=r.getParameter(r.VIEWPORT),se=new Nt().fromArray(Ve),Me=new Nt().fromArray(De);function Ne(G,ue,ye,J){let Q=new Uint8Array(4),Be=r.createTexture();r.bindTexture(G,Be),r.texParameteri(G,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(G,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let st=0;st<ye;st++)G===r.TEXTURE_3D||G===r.TEXTURE_2D_ARRAY?r.texImage3D(ue,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,Q):r.texImage2D(ue+st,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Q);return Be}let We={};We[r.TEXTURE_2D]=Ne(r.TEXTURE_2D,r.TEXTURE_2D,1),We[r.TEXTURE_CUBE_MAP]=Ne(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[r.TEXTURE_2D_ARRAY]=Ne(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),We[r.TEXTURE_3D]=Ne(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Pe(r.DEPTH_TEST),a.setFunc(Rs),Ce(!1),ot(ku),Pe(r.CULL_FACE),_e($r);function Pe(G){d[G]!==!0&&(r.enable(G),d[G]=!0)}function Xe(G){d[G]!==!1&&(r.disable(G),d[G]=!1)}function wt(G,ue){return G===r.FRAMEBUFFER?m[r.DRAW_FRAMEBUFFER]===ue&&m[r.READ_FRAMEBUFFER]===ue?!1:(r.bindFramebuffer(r.FRAMEBUFFER,ue),m[r.DRAW_FRAMEBUFFER]=ue,m[r.READ_FRAMEBUFFER]=ue,!0):m[G]===ue?!1:(r.bindFramebuffer(G,ue),m[G]=ue,!0)}function ve(G){return G===r.FRAMEBUFFER&&(G=r.DRAW_FRAMEBUFFER),m[G]||null}function Fe(G,ue){let ye=b,J=!1;if(G){ye=_.get(ue),ye===void 0&&(ye=[],_.set(ue,ye));let Q=G.textures;if(ye.length!==Q.length||ye[0]!==r.COLOR_ATTACHMENT0){for(let Be=0,st=Q.length;Be<st;Be++)ye[Be]=r.COLOR_ATTACHMENT0+Be;ye.length=Q.length,J=!0}}else ye[0]!==r.BACK&&(ye[0]=r.BACK,J=!0);J&&r.drawBuffers(ye)}function _t(G){return M!==G?(r.useProgram(G),M=G,!0):!1}let K={[Yr]:r.FUNC_ADD,[up]:r.FUNC_SUBTRACT,[dp]:r.FUNC_REVERSE_SUBTRACT};K[fp]=r.MIN,K[pp]=r.MAX;let he={[mp]:r.ZERO,[gp]:r.ONE,[_p]:r.SRC_COLOR,[zu]:r.SRC_ALPHA,[Mp]:r.SRC_ALPHA_SATURATE,[xp]:r.DST_COLOR,[vp]:r.DST_ALPHA,[bp]:r.ONE_MINUS_SRC_COLOR,[Gu]:r.ONE_MINUS_SRC_ALPHA,[Sp]:r.ONE_MINUS_DST_COLOR,[yp]:r.ONE_MINUS_DST_ALPHA,[wp]:r.CONSTANT_COLOR,[Ep]:r.ONE_MINUS_CONSTANT_COLOR,[Tp]:r.CONSTANT_ALPHA,[Ap]:r.ONE_MINUS_CONSTANT_ALPHA};function _e(G,ue,ye,J,Q,Be,st,xe,ct,Qe){if(G===$r){y===!0&&(Xe(r.BLEND),y=!1);return}if(y===!1&&(Pe(r.BLEND),y=!0),G!==hp){if(G!==v||Qe!==k){if((T!==Yr||N!==Yr)&&(r.blendEquation(r.FUNC_ADD),T=Yr,N=Yr),Qe)switch(G){case ea:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Uu:r.blendFunc(r.ONE,r.ONE);break;case Ou:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Bu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:ht("WebGLState: Invalid blending: ",G);break}else switch(G){case ea:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Uu:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ou:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",G);break}P=null,A=null,I=null,S=null,E.set(0,0,0),z=0,v=G,k=Qe}return}Q=Q||ue,Be=Be||ye,st=st||J,(ue!==T||Q!==N)&&(r.blendEquationSeparate(K[ue],K[Q]),T=ue,N=Q),(ye!==P||J!==A||Be!==I||st!==S)&&(r.blendFuncSeparate(he[ye],he[J],he[Be],he[st]),P=ye,A=J,I=Be,S=st),(xe.equals(E)===!1||ct!==z)&&(r.blendColor(xe.r,xe.g,xe.b,ct),E.copy(xe),z=ct),v=G,k=!1}function Ie(G,ue){G.side===Zn?Xe(r.CULL_FACE):Pe(r.CULL_FACE);let ye=G.side===wn;ue&&(ye=!ye),Ce(ye),G.blending===ea&&G.transparent===!1?_e($r):_e(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);let J=G.stencilWrite;l.setTest(J),J&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),gt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Pe(r.SAMPLE_ALPHA_TO_COVERAGE):Xe(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(G){V!==G&&(G?r.frontFace(r.CW):r.frontFace(r.CCW),V=G)}function ot(G){G!==op?(Pe(r.CULL_FACE),G!==B&&(G===ku?r.cullFace(r.BACK):G===cp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Xe(r.CULL_FACE),B=G}function Ye(G){G!==j&&(X&&r.lineWidth(G),j=G)}function gt(G,ue,ye){G?(Pe(r.POLYGON_OFFSET_FILL),(ee!==ue||re!==ye)&&(ee=ue,re=ye,a.getReversed()&&(ue=-ue,ye=-ye),r.polygonOffset(ue,ye))):Xe(r.POLYGON_OFFSET_FILL)}function mt(G){G?Pe(r.SCISSOR_TEST):Xe(r.SCISSOR_TEST)}function At(G){G===void 0&&(G=r.TEXTURE0+Z-1),ge!==G&&(r.activeTexture(G),ge=G)}function W(G,ue,ye){ye===void 0&&(ge===null?ye=r.TEXTURE0+Z-1:ye=ge);let J=Ee[ye];J===void 0&&(J={type:void 0,texture:void 0},Ee[ye]=J),(J.type!==G||J.texture!==ue)&&(ge!==ye&&(r.activeTexture(ye),ge=ye),r.bindTexture(G,ue||We[G]),J.type=G,J.texture=ue)}function Wt(){let G=Ee[ge];G!==void 0&&G.type!==void 0&&(r.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function bt(){try{r.compressedTexImage2D(...arguments)}catch(G){ht("WebGLState:",G)}}function kt(){try{r.compressedTexImage3D(...arguments)}catch(G){ht("WebGLState:",G)}}function Te(){try{r.texSubImage2D(...arguments)}catch(G){ht("WebGLState:",G)}}function Ct(){try{r.texSubImage3D(...arguments)}catch(G){ht("WebGLState:",G)}}function tt(){try{r.compressedTexSubImage2D(...arguments)}catch(G){ht("WebGLState:",G)}}function ut(){try{r.compressedTexSubImage3D(...arguments)}catch(G){ht("WebGLState:",G)}}function U(){try{r.texStorage2D(...arguments)}catch(G){ht("WebGLState:",G)}}function F(){try{r.texStorage3D(...arguments)}catch(G){ht("WebGLState:",G)}}function ie(){try{r.texImage2D(...arguments)}catch(G){ht("WebGLState:",G)}}function we(){try{r.texImage3D(...arguments)}catch(G){ht("WebGLState:",G)}}function be(G){return p[G]!==void 0?p[G]:r.getParameter(G)}function ke(G,ue){p[G]!==ue&&(r.pixelStorei(G,ue),p[G]=ue)}function ze(G){se.equals(G)===!1&&(r.scissor(G.x,G.y,G.z,G.w),se.copy(G))}function de(G){Me.equals(G)===!1&&(r.viewport(G.x,G.y,G.z,G.w),Me.copy(G))}function fe(G,ue){let ye=u.get(ue);ye===void 0&&(ye=new WeakMap,u.set(ue,ye));let J=ye.get(G);J===void 0&&(J=r.getUniformBlockIndex(ue,G.name),r.uniformBlockBinding(ue,J,J),ye.set(G,J))}function Oe(G,ue,ye){let Q=u.get(ue).get(G);h[Q]!==ye&&(r.bindBufferBase(r.UNIFORM_BUFFER,Q,ye),h[Q]=ye)}function $e(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),d={},p={},ge=null,Ee={},m={},h={},_=new WeakMap,b=[],M=null,y=!1,v=null,T=null,P=null,A=null,N=null,I=null,S=null,E=new rt(0,0,0),z=0,k=!1,V=null,B=null,j=null,ee=null,re=null,se.set(0,0,r.canvas.width,r.canvas.height),Me.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:Pe,disable:Xe,bindFramebuffer:wt,getBoundFramebuffer:ve,drawBuffers:Fe,useProgram:_t,setBlending:_e,setMaterial:Ie,setFlipSided:Ce,setCullFace:ot,setLineWidth:Ye,setPolygonOffset:gt,setScissorTest:mt,activeTexture:At,bindTexture:W,unbindTexture:Wt,compressedTexImage2D:bt,compressedTexImage3D:kt,texImage2D:ie,texImage3D:we,pixelStorei:ke,getParameter:be,updateUBOMapping:fe,uniformBlockBinding:Oe,texStorage2D:U,texStorage3D:F,texSubImage2D:Te,texSubImage3D:Ct,compressedTexSubImage2D:tt,compressedTexSubImage3D:ut,scissor:ze,viewport:de,reset:$e}}function y2(r,e,t,n,i,s,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Le,d=new WeakMap,p=new Set,m,_=new WeakMap,b=new Set,M=new FinalizationRegistry(U=>b.delete(U)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(U,F){return y?new OffscreenCanvas(U,F):Is("canvas")}function T(U,F,ie){let we=1,be=ut(U);if((be.width>ie||be.height>ie)&&(we=ie/Math.max(be.width,be.height)),we<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ke=Math.floor(we*be.width),ze=Math.floor(we*be.height);m===void 0&&(m=v(ke,ze));let de=F?v(ke,ze):m;return de.width=ke,de.height=ze,de.getContext("2d").drawImage(U,0,0,ke,ze),et("WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+ke+"x"+ze+")."),de}else return"data"in U&&et("WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),U;return U}function P(U){return U.type===An&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function A(U){r.generateMipmap(U)}function N(U){return U.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?r.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function I(U,F,ie,we,be,ke=!1){if(U!==null){if(r[U]!==void 0)return r[U];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ze;we&&(ze=e.get("EXT_texture_norm16"),ze||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=F;if(F===r.RED&&(ie===r.FLOAT&&(de=r.R32F),ie===r.HALF_FLOAT&&(de=r.R16F),ie===r.UNSIGNED_BYTE&&(de=r.R8),ie===r.UNSIGNED_SHORT&&ze&&(de=ze.R16_EXT),ie===r.SHORT&&ze&&(de=ze.R16_SNORM_EXT)),F===r.RED_INTEGER&&(ie===r.UNSIGNED_BYTE&&(de=r.R8UI),ie===r.UNSIGNED_SHORT&&(de=r.R16UI),ie===r.UNSIGNED_INT&&(de=r.R32UI),ie===r.BYTE&&(de=r.R8I),ie===r.SHORT&&(de=r.R16I),ie===r.INT&&(de=r.R32I)),F===r.RG&&(ie===r.FLOAT&&(de=r.RG32F),ie===r.HALF_FLOAT&&(de=r.RG16F),ie===r.UNSIGNED_BYTE&&(de=r.RG8),ie===r.UNSIGNED_SHORT&&ze&&(de=ze.RG16_EXT),ie===r.SHORT&&ze&&(de=ze.RG16_SNORM_EXT)),F===r.RG_INTEGER&&(ie===r.UNSIGNED_BYTE&&(de=r.RG8UI),ie===r.UNSIGNED_SHORT&&(de=r.RG16UI),ie===r.UNSIGNED_INT&&(de=r.RG32UI),ie===r.BYTE&&(de=r.RG8I),ie===r.SHORT&&(de=r.RG16I),ie===r.INT&&(de=r.RG32I)),F===r.RGB_INTEGER&&(ie===r.UNSIGNED_BYTE&&(de=r.RGB8UI),ie===r.UNSIGNED_SHORT&&(de=r.RGB16UI),ie===r.UNSIGNED_INT&&(de=r.RGB32UI),ie===r.BYTE&&(de=r.RGB8I),ie===r.SHORT&&(de=r.RGB16I),ie===r.INT&&(de=r.RGB32I)),F===r.RGBA_INTEGER&&(ie===r.UNSIGNED_BYTE&&(de=r.RGBA8UI),ie===r.UNSIGNED_SHORT&&(de=r.RGBA16UI),ie===r.UNSIGNED_INT&&(de=r.RGBA32UI),ie===r.BYTE&&(de=r.RGBA8I),ie===r.SHORT&&(de=r.RGBA16I),ie===r.INT&&(de=r.RGBA32I)),F===r.RGB&&(ie===r.UNSIGNED_SHORT&&ze&&(de=ze.RGB16_EXT),ie===r.SHORT&&ze&&(de=ze.RGB16_SNORM_EXT),ie===r.UNSIGNED_INT_5_9_9_9_REV&&(de=r.RGB9_E5),ie===r.UNSIGNED_INT_10F_11F_11F_REV&&(de=r.R11F_G11F_B10F)),F===r.RGBA){let fe=ke?Oa:Et.getTransfer(be);ie===r.FLOAT&&(de=r.RGBA32F),ie===r.HALF_FLOAT&&(de=r.RGBA16F),ie===r.UNSIGNED_BYTE&&(de=fe===Ht?r.SRGB8_ALPHA8:r.RGBA8),ie===r.UNSIGNED_SHORT&&ze&&(de=ze.RGBA16_EXT),ie===r.SHORT&&ze&&(de=ze.RGBA16_SNORM_EXT),ie===r.UNSIGNED_SHORT_4_4_4_4&&(de=r.RGBA4),ie===r.UNSIGNED_SHORT_5_5_5_1&&(de=r.RGB5_A1)}return(de===r.R16F||de===r.R32F||de===r.RG16F||de===r.RG32F||de===r.RGBA16F||de===r.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function S(U,F){let ie;return U?F===null||F===hi||F===Zr?ie=r.DEPTH24_STENCIL8:F===An?ie=r.DEPTH32F_STENCIL8:F===na&&(ie=r.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===hi||F===Zr?ie=r.DEPTH_COMPONENT24:F===An?ie=r.DEPTH_COMPONENT32F:F===na&&(ie=r.DEPTH_COMPONENT16),ie}function E(U,F){return P(U)===!0||U.isFramebufferTexture&&U.minFilter!==Kt&&U.minFilter!==dn?Math.log2(Math.max(F.width,F.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?F.mipmaps.length:1}function z(U){let F=new WeakRef(U);n.get(U).__ref=F,b.add(F),M.register(U,F,F)}function k(U){let F=n.get(U).__ref;F!==void 0&&(b.delete(F),M.unregister(F))}function V(U){j(U.target)}function B(U){ee(U.target)}function j(U){U.removeEventListener("dispose",V),k(U),Z(U),U.isVideoTexture&&d.delete(U),U.isHTMLTexture&&p.delete(U)}function ee(U){U.removeEventListener("dispose",B),k(U),ce(U)}function re(){for(let U of b){let F=U.deref();F!==void 0&&(F.isRenderTarget===!0?ee(F):j(F))}b.clear(),p.clear()}function Z(U){let F=n.get(U);if(F.__webglInit===void 0)return;let ie=U.source,we=_.get(ie);if(we){let be=we[F.__cacheKey];be.usedTimes--,be.usedTimes===0&&X(U),Object.keys(we).length===0&&_.delete(ie)}n.remove(U)}function X(U){let F=n.get(U);r.deleteTexture(F.__webglTexture);let ie=U.source,we=_.get(ie);delete we[F.__cacheKey],a.memory.textures--}function ce(U){let F=n.get(U);F.__depthDisposeCallback&&F.__depthDisposeCallback();let ie=U.depthTexture;if(ie&&ie.renderTarget===U&&j(ie),U.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(F.__webglFramebuffer[be]))for(let ke=0;ke<F.__webglFramebuffer[be].length;ke++)r.deleteFramebuffer(F.__webglFramebuffer[be][ke]);else r.deleteFramebuffer(F.__webglFramebuffer[be]);F.__webglDepthbuffer&&r.deleteRenderbuffer(F.__webglDepthbuffer[be])}else{if(Array.isArray(F.__webglFramebuffer))for(let be=0;be<F.__webglFramebuffer.length;be++)r.deleteFramebuffer(F.__webglFramebuffer[be]);else r.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&r.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&r.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let be=0;be<F.__webglColorRenderbuffer.length;be++)F.__webglColorRenderbuffer[be]&&r.deleteRenderbuffer(F.__webglColorRenderbuffer[be]);F.__webglDepthRenderbuffer&&r.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let we=U.textures;for(let be=0,ke=we.length;be<ke;be++){let ze=n.get(we[be]);ze.__webglTexture&&(r.deleteTexture(ze.__webglTexture),a.memory.textures--),n.remove(we[be])}n.remove(U)}let oe=0;function ge(){oe=0}function Ee(){return oe}function Ve(U){oe=U}function De(){let U=oe;return U>=i.maxTextures&&et("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+i.maxTextures),oe+=1,U}function se(U){let F=[];return F.push(U.wrapS),F.push(U.wrapT),F.push(U.wrapR||0),F.push(U.magFilter),F.push(U.minFilter),F.push(U.anisotropy),F.push(U.internalFormat),F.push(U.format),F.push(U.type),F.push(U.generateMipmaps),F.push(U.mipmapsAutoUpdate),F.push(U.premultiplyAlpha),F.push(U.flipY),F.push(U.unpackAlignment),F.push(U.colorSpace),F.join()}function Me(U,F){let ie=n.get(U);if(U.isVideoTexture&&Ct(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ie.__version!==U.version){let we=U.image;if(we===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(ie,U,F);return}}else U.isExternalTexture&&(ie.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,ie.__webglTexture,r.TEXTURE0+F)}function Ne(U,F){let ie=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ie.__version!==U.version){_e(ie,U,F);return}else U.isExternalTexture&&(ie.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,ie.__webglTexture,r.TEXTURE0+F)}function We(U,F){let ie=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ie.__version!==U.version){_e(ie,U,F);return}t.bindTexture(r.TEXTURE_3D,ie.__webglTexture,r.TEXTURE0+F)}function Pe(U,F){let ie=n.get(U);if(U.version>0&&ie.__version!==U.version){Ie(ie,U,F);return}t.bindTexture(r.TEXTURE_CUBE_MAP,ie.__webglTexture,r.TEXTURE0+F)}let Xe={[br]:r.REPEAT,[$n]:r.CLAMP_TO_EDGE,[Cs]:r.MIRRORED_REPEAT},wt={[Kt]:r.NEAREST,[ta]:r.NEAREST_MIPMAP_NEAREST,[yo]:r.NEAREST_MIPMAP_LINEAR,[dn]:r.LINEAR,[wl]:r.LINEAR_MIPMAP_NEAREST,[Di]:r.LINEAR_MIPMAP_LINEAR},ve={[Np]:r.NEVER,[s0]:r.ALWAYS,[kp]:r.LESS,[i0]:r.LEQUAL,[Up]:r.EQUAL,[r0]:r.GEQUAL,[Op]:r.GREATER,[Bp]:r.NOTEQUAL};function Fe(U,F){let ie=F.magFilter,we=F.minFilter;if(F.type===An&&F.format!==Ti&&F.format!==Ni&&e.has("OES_texture_float_linear")===!1&&((ie!==Kt||we!==Kt&&we!==ta)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ie=Kt,we=we!==Kt&&we!==dn&&F.mipmaps.length>0?ta:Kt),r.texParameteri(U,r.TEXTURE_WRAP_S,Xe[F.wrapS]),r.texParameteri(U,r.TEXTURE_WRAP_T,Xe[F.wrapT]),(U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY)&&r.texParameteri(U,r.TEXTURE_WRAP_R,Xe[F.wrapR]),r.texParameteri(U,r.TEXTURE_MAG_FILTER,wt[ie]),r.texParameteri(U,r.TEXTURE_MIN_FILTER,wt[we]),F.compareFunction&&(r.texParameteri(U,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(U,r.TEXTURE_COMPARE_FUNC,ve[F.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===Kt||F.minFilter!==yo&&F.minFilter!==Di||F.type===An&&e.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||n.get(F).__currentAnisotropy){let be=e.get("EXT_texture_filter_anisotropic");r.texParameterf(U,be.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,i.getMaxAnisotropy())),n.get(F).__currentAnisotropy=F.anisotropy}}}function _t(U,F){let ie=!1;U.__webglInit===void 0&&(U.__webglInit=!0,F.addEventListener("dispose",V),z(F));let we=F.source,be=_.get(we);be===void 0&&(be={},_.set(we,be));let ke=se(F);if(ke!==U.__cacheKey){be[ke]===void 0&&(be[ke]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),be[ke].usedTimes++;let ze=be[U.__cacheKey];ze!==void 0&&(be[U.__cacheKey].usedTimes--,ze.usedTimes===0&&X(F)),U.__cacheKey=ke,U.__webglTexture=be[ke].texture}return ie}function K(U,F,ie){return Math.floor(Math.floor(U/ie)/F)}function he(U,F,ie,we){let ke=U.updateRanges;if(ke.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,F.width,F.height,ie,we,F.data);else{ke.sort(($e,G)=>$e.start-G.start);let ze=0;for(let $e=1;$e<ke.length;$e++){let G=ke[ze],ue=ke[$e],ye=G.start+G.count,J=K(ue.start,F.width,4),Q=K(G.start,F.width,4);ue.start<=ye+1&&J===Q&&K(ue.start+ue.count-1,F.width,4)===J?G.count=Math.max(G.count,ue.start+ue.count-G.start):(++ze,ke[ze]=ue)}ke.length=ze+1;let de=t.getParameter(r.UNPACK_ROW_LENGTH),fe=t.getParameter(r.UNPACK_SKIP_PIXELS),Oe=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,F.width);for(let $e=0,G=ke.length;$e<G;$e++){let ue=ke[$e],ye=Math.floor(ue.start/4),J=Math.ceil(ue.count/4),Q=ye%F.width,Be=Math.floor(ye/F.width),st=J,xe=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(r.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(r.TEXTURE_2D,0,Q,Be,st,xe,ie,we,F.data)}U.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,de),t.pixelStorei(r.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(r.UNPACK_SKIP_ROWS,Oe)}}function _e(U,F,ie){let we=r.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(we=r.TEXTURE_2D_ARRAY),F.isData3DTexture&&(we=r.TEXTURE_3D);let be=_t(U,F),ke=F.source;t.bindTexture(we,U.__webglTexture,r.TEXTURE0+ie);let ze=n.get(ke);if(ke.version!==ze.__version||be===!0){if(t.activeTexture(r.TEXTURE0+ie),(typeof ImageBitmap<"u"&&F.image instanceof ImageBitmap)===!1){let xe=Et.getPrimaries(Et.workingColorSpace),ct=F.colorSpace===cr?null:Et.getPrimaries(F.colorSpace),Qe=F.colorSpace===cr||xe===ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,F.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(r.UNPACK_ALIGNMENT,F.unpackAlignment);let fe=T(F.image,!1,i.maxTextureSize);fe=tt(F,fe);let Oe=s.convert(F.format,F.colorSpace),$e=s.convert(F.type),G=I(F.internalFormat,Oe,$e,F.normalized,F.colorSpace,F.isVideoTexture);Fe(we,F);let ue,ye=F.mipmaps,J=F.isVideoTexture!==!0,Q=ze.__version===void 0||be===!0,Be=ke.dataReady,st=E(F,fe);if(F.isDepthTexture)G=S(F.format===Ni,F.type),Q&&(J?t.texStorage2D(r.TEXTURE_2D,1,G,fe.width,fe.height):t.texImage2D(r.TEXTURE_2D,0,G,fe.width,fe.height,0,Oe,$e,null));else if(F.isDataTexture)if(ye.length>0){J&&Q&&t.texStorage2D(r.TEXTURE_2D,st,G,ye[0].width,ye[0].height);for(let xe=0,ct=ye.length;xe<ct;xe++)ue=ye[xe],J?Be&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,ue.width,ue.height,Oe,$e,ue.data):t.texImage2D(r.TEXTURE_2D,xe,G,ue.width,ue.height,0,Oe,$e,ue.data);F.generateMipmaps=!1}else J?(Q&&t.texStorage2D(r.TEXTURE_2D,st,G,fe.width,fe.height),Be&&he(F,fe,Oe,$e)):t.texImage2D(r.TEXTURE_2D,0,G,fe.width,fe.height,0,Oe,$e,fe.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){J&&Q&&t.texStorage3D(r.TEXTURE_2D_ARRAY,st,G,ye[0].width,ye[0].height,fe.depth);for(let xe=0,ct=ye.length;xe<ct;xe++)if(ue=ye[xe],F.format!==Qn)if(Oe!==null)if(J){if(Be)if(F.layerUpdates.size>0){let Qe=m0(ue.width,ue.height,F.format,F.type);for(let Ue of F.layerUpdates){let pt=ue.data.subarray(Ue*Qe/ue.data.BYTES_PER_ELEMENT,(Ue+1)*Qe/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,Ue,ue.width,ue.height,1,Oe,pt)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,0,ue.width,ue.height,fe.depth,Oe,ue.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,xe,G,ue.width,ue.height,fe.depth,0,ue.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?Be&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,0,ue.width,ue.height,fe.depth,Oe,$e,ue.data):t.texImage3D(r.TEXTURE_2D_ARRAY,xe,G,ue.width,ue.height,fe.depth,0,Oe,$e,ue.data);F.layerUpdates.size>0&&F.clearLayerUpdates()}else{J&&Q&&t.texStorage2D(r.TEXTURE_2D,st,G,ye[0].width,ye[0].height);for(let xe=0,ct=ye.length;xe<ct;xe++)ue=ye[xe],F.format!==Qn?Oe!==null?J?Be&&t.compressedTexSubImage2D(r.TEXTURE_2D,xe,0,0,ue.width,ue.height,Oe,ue.data):t.compressedTexImage2D(r.TEXTURE_2D,xe,G,ue.width,ue.height,0,ue.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?Be&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,ue.width,ue.height,Oe,$e,ue.data):t.texImage2D(r.TEXTURE_2D,xe,G,ue.width,ue.height,0,Oe,$e,ue.data)}else if(F.isDataArrayTexture)if(J){if(Q&&t.texStorage3D(r.TEXTURE_2D_ARRAY,st,G,fe.width,fe.height,fe.depth),Be)if(F.layerUpdates.size>0){let xe=m0(fe.width,fe.height,F.format,F.type);for(let ct of F.layerUpdates){let Qe=fe.data.subarray(ct*xe/fe.data.BYTES_PER_ELEMENT,(ct+1)*xe/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ct,fe.width,fe.height,1,Oe,$e,Qe)}F.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Oe,$e,fe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,G,fe.width,fe.height,fe.depth,0,Oe,$e,fe.data);else if(F.isData3DTexture)J?(Q&&t.texStorage3D(r.TEXTURE_3D,st,G,fe.width,fe.height,fe.depth),Be&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Oe,$e,fe.data)):t.texImage3D(r.TEXTURE_3D,0,G,fe.width,fe.height,fe.depth,0,Oe,$e,fe.data);else if(F.isFramebufferTexture){if(Q)if(J)t.texStorage2D(r.TEXTURE_2D,st,G,fe.width,fe.height);else{let xe=fe.width,ct=fe.height;for(let Qe=0;Qe<st;Qe++)t.texImage2D(r.TEXTURE_2D,Qe,G,xe,ct,0,Oe,$e,null),xe>>=1,ct>>=1}}else if(F.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let xe=r.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),fe.hasAttribute("drawable")||fe.setAttribute("drawable",""),fe.parentNode!==xe){xe.appendChild(fe),p.add(F),xe.onpaint=pt=>{let en=pt.changedElements;for(let On of p)en.includes(On.image)&&(On.needsUpdate=!0)},xe.requestPaint();return}let ct;try{ct=xe.getElementImageDefaultSize(fe)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;xe.requestPaint();return}let Qe=Math.ceil(ct.width),Ue=Math.ceil(ct.height);if(Qe===0||Ue===0)return;(Q||U.__width!==Qe||U.__height!==Ue)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Qe,Ue,0,r.RGBA,r.UNSIGNED_BYTE,null),U.__width=Qe,U.__height=Ue),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,fe,{width:Qe,height:Ue}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ye.length>0){if(J&&Q){let xe=ut(ye[0]);t.texStorage2D(r.TEXTURE_2D,st,G,xe.width,xe.height)}for(let xe=0,ct=ye.length;xe<ct;xe++)ue=ye[xe],J?Be&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,Oe,$e,ue):t.texImage2D(r.TEXTURE_2D,xe,G,Oe,$e,ue);F.generateMipmaps=!1}else if(J){if(Q){let xe=ut(fe);t.texStorage2D(r.TEXTURE_2D,st,G,xe.width,xe.height)}Be&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Oe,$e,fe)}else t.texImage2D(r.TEXTURE_2D,0,G,Oe,$e,fe);P(F)&&F.mipmapsAutoUpdate===!0&&A(we),ze.__version=ke.version,F.onUpdate&&F.onUpdate(F)}U.__version=F.version}function Ie(U,F,ie){if(F.image.length!==6)return;let we=_t(U,F),be=F.source;t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+ie);let ke=n.get(be);if(be.version!==ke.__version||we===!0){t.activeTexture(r.TEXTURE0+ie);let ze=Et.getPrimaries(Et.workingColorSpace),de=F.colorSpace===cr?null:Et.getPrimaries(F.colorSpace),fe=F.colorSpace===cr||ze===de?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,F.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,F.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Oe=F.isCompressedTexture||F.image[0].isCompressedTexture,$e=F.image[0]&&F.image[0].isDataTexture,G=[];for(let Ue=0;Ue<6;Ue++)!Oe&&!$e?G[Ue]=T(F.image[Ue],!0,i.maxCubemapSize):G[Ue]=$e?F.image[Ue].image:F.image[Ue],G[Ue]=tt(F,G[Ue]);let ue=G[0],ye=s.convert(F.format,F.colorSpace),J=s.convert(F.type),Q=I(F.internalFormat,ye,J,F.normalized,F.colorSpace),Be=F.isVideoTexture!==!0,st=ke.__version===void 0||we===!0,xe=be.dataReady,ct=E(F,ue);Fe(r.TEXTURE_CUBE_MAP,F);let Qe;if(F.isDepthTexture){if(Q=S(F.format===Ni,F.type),st)if(Be)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Q,ue.width,ue.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Q,ue.width,ue.height,0,ye,J,null)}else if(Oe){Be&&st&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ct,Q,ue.width,ue.height);for(let Ue=0;Ue<6;Ue++){Qe=G[Ue].mipmaps;for(let pt=0;pt<Qe.length;pt++){let en=Qe[pt];F.format!==Qn?ye!==null?Be?xe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt,0,0,en.width,en.height,ye,en.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt,Q,en.width,en.height,0,en.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?xe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt,0,0,en.width,en.height,ye,J,en.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt,Q,en.width,en.height,0,ye,J,en.data)}}}else{if(Qe=F.mipmaps,Be&&st){Qe.length>0&&ct++;let Ue=ut(G[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ct,Q,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if($e){Be?xe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,G[Ue].width,G[Ue].height,ye,J,G[Ue].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Q,G[Ue].width,G[Ue].height,0,ye,J,G[Ue].data);for(let pt=0;pt<Qe.length;pt++){let On=Qe[pt].image[Ue].image;Be?xe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt+1,0,0,On.width,On.height,ye,J,On.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt+1,Q,On.width,On.height,0,ye,J,On.data)}}else{Be?xe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,ye,J,G[Ue]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Q,ye,J,G[Ue]);for(let pt=0;pt<Qe.length;pt++){let en=Qe[pt];Be?xe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt+1,0,0,ye,J,en.image[Ue]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt+1,Q,ye,J,en.image[Ue])}}}P(F)&&F.mipmapsAutoUpdate===!0&&A(r.TEXTURE_CUBE_MAP),ke.__version=be.version,F.onUpdate&&F.onUpdate(F)}U.__version=F.version}function Ce(U,F,ie,we,be,ke){let ze=s.convert(ie.format,ie.colorSpace),de=s.convert(ie.type),fe=I(ie.internalFormat,ze,de,ie.normalized,ie.colorSpace),Oe=n.get(F),$e=n.get(ie);if($e.__renderTarget=F,!Oe.__hasExternalTextures){let G=Math.max(1,F.width>>ke),ue=Math.max(1,F.height>>ke);be===r.TEXTURE_3D||be===r.TEXTURE_2D_ARRAY?t.texImage3D(be,ke,fe,G,ue,F.depth,0,ze,de,null):t.texImage2D(be,ke,fe,G,ue,0,ze,de,null)}t.bindFramebuffer(r.FRAMEBUFFER,U),Te(F)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,we,be,$e.__webglTexture,0,kt(F)):(be===r.TEXTURE_2D||be>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,we,be,$e.__webglTexture,ke),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ot(U,F,ie){if(r.bindRenderbuffer(r.RENDERBUFFER,U),F.depthBuffer){let we=F.depthTexture,be=we&&we.isDepthTexture?we.type:null,ke=S(F.stencilBuffer,be),ze=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Te(F)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,kt(F),ke,F.width,F.height):ie?r.renderbufferStorageMultisample(r.RENDERBUFFER,kt(F),ke,F.width,F.height):r.renderbufferStorage(r.RENDERBUFFER,ke,F.width,F.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ze,r.RENDERBUFFER,U)}else{let we=F.textures;for(let be=0;be<we.length;be++){let ke=we[be],ze=s.convert(ke.format,ke.colorSpace),de=s.convert(ke.type),fe=I(ke.internalFormat,ze,de,ke.normalized,ke.colorSpace);Te(F)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,kt(F),fe,F.width,F.height):ie?r.renderbufferStorageMultisample(r.RENDERBUFFER,kt(F),fe,F.width,F.height):r.renderbufferStorage(r.RENDERBUFFER,fe,F.width,F.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ye(U,F,ie){let we=F.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,U),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let be=n.get(F.depthTexture);be.__renderTarget=F;let ke=we?F.depthTexture.image[0]:F.depthTexture.image;(!be.__webglTexture||ke.width!==F.width||ke.height!==F.height)&&(ke.width=F.width,ke.height=F.height,F.depthTexture.needsUpdate=!0),we?Pe(F.depthTexture,0):Me(F.depthTexture,0);let ze=be.__webglTexture,de=kt(F),fe=we?r.TEXTURE_CUBE_MAP_POSITIVE_X+ie:r.TEXTURE_2D,Oe=F.depthTexture.format===Ni?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(F.depthTexture.format===Ti)Te(F)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Oe,fe,ze,0,de):r.framebufferTexture2D(r.FRAMEBUFFER,Oe,fe,ze,0);else if(F.depthTexture.format===Ni)Te(F)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Oe,fe,ze,0,de):r.framebufferTexture2D(r.FRAMEBUFFER,Oe,fe,ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(U){let F=n.get(U),ie=U.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==U.depthTexture){let we=U.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),we){let be=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,we.removeEventListener("dispose",be)};we.addEventListener("dispose",be),F.__depthDisposeCallback=be}F.__boundDepthTexture=we}if(U.depthTexture&&!F.__autoAllocateDepthBuffer)if(ie)for(let we=0;we<6;we++)Ye(F.__webglFramebuffer[we],U,we);else U.texture.mipmaps.length>0?Ye(F.__webglFramebuffer[0],U,0):Ye(F.__webglFramebuffer,U,0);else if(ie){F.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(r.FRAMEBUFFER,F.__webglFramebuffer[we]),F.__webglDepthbuffer[we]===void 0)F.__webglDepthbuffer[we]=r.createRenderbuffer(),ot(F.__webglDepthbuffer[we],U,!1);else{let be=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ke=F.__webglDepthbuffer[we];r.bindRenderbuffer(r.RENDERBUFFER,ke),r.framebufferRenderbuffer(r.FRAMEBUFFER,be,r.RENDERBUFFER,ke)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=r.createRenderbuffer(),ot(F.__webglDepthbuffer,U,!1);else{let be=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ke=F.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ke),r.framebufferRenderbuffer(r.FRAMEBUFFER,be,r.RENDERBUFFER,ke)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function mt(U,F,ie){let we=n.get(U);F!==void 0&&Ce(we.__webglFramebuffer,U,U.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ie!==void 0&&gt(U)}function At(U){let F=U.texture,ie=n.get(U),we=n.get(F);U.addEventListener("dispose",B),z(U);let be=U.textures,ke=U.isWebGLCubeRenderTarget===!0,ze=be.length>1;if(ze||(we.__webglTexture===void 0&&(we.__webglTexture=r.createTexture()),we.__version=F.version,a.memory.textures++),ke){ie.__webglFramebuffer=[];for(let de=0;de<6;de++)if(F.mipmaps.length>0){ie.__webglFramebuffer[de]=[];for(let fe=0;fe<F.mipmaps.length;fe++)ie.__webglFramebuffer[de][fe]=r.createFramebuffer()}else ie.__webglFramebuffer[de]=r.createFramebuffer()}else{if(F.mipmaps.length>0){ie.__webglFramebuffer=[];for(let de=0;de<F.mipmaps.length;de++)ie.__webglFramebuffer[de]=r.createFramebuffer()}else ie.__webglFramebuffer=r.createFramebuffer();if(ze)for(let de=0,fe=be.length;de<fe;de++){let Oe=n.get(be[de]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=r.createTexture(),a.memory.textures++)}if(U.samples>0&&Te(U)===!1){ie.__webglMultisampledFramebuffer=r.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let de=0;de<be.length;de++){let fe=be[de];ie.__webglColorRenderbuffer[de]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ie.__webglColorRenderbuffer[de]);let Oe=s.convert(fe.format,fe.colorSpace),$e=s.convert(fe.type),G=I(fe.internalFormat,Oe,$e,fe.normalized,fe.colorSpace,U.isXRRenderTarget===!0),ue=kt(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,ue,G,U.width,U.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,ie.__webglColorRenderbuffer[de])}r.bindRenderbuffer(r.RENDERBUFFER,null),U.depthBuffer&&(ie.__webglDepthRenderbuffer=r.createRenderbuffer(),ot(ie.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ke){t.bindTexture(r.TEXTURE_CUBE_MAP,we.__webglTexture),Fe(r.TEXTURE_CUBE_MAP,F);for(let de=0;de<6;de++)if(F.mipmaps.length>0)for(let fe=0;fe<F.mipmaps.length;fe++)Ce(ie.__webglFramebuffer[de][fe],U,F,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+de,fe);else Ce(ie.__webglFramebuffer[de],U,F,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);P(F)?A(r.TEXTURE_CUBE_MAP):F.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),t.unbindTexture()}else if(ze){for(let de=0,fe=be.length;de<fe;de++){let Oe=be[de],$e=n.get(Oe),G=r.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(G=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(G,$e.__webglTexture),Fe(G,Oe),Ce(ie.__webglFramebuffer,U,Oe,r.COLOR_ATTACHMENT0+de,G,0),P(Oe)&&A(G)}t.unbindTexture()}else{let de=r.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(de=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(de,we.__webglTexture),Fe(de,F),F.mipmaps.length>0)for(let fe=0;fe<F.mipmaps.length;fe++)Ce(ie.__webglFramebuffer[fe],U,F,r.COLOR_ATTACHMENT0,de,fe);else Ce(ie.__webglFramebuffer,U,F,r.COLOR_ATTACHMENT0,de,0);P(F)?A(de):F.mipmaps.length>0&&r.texParameteri(de,r.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&gt(U)}function W(U){let F=U.textures;for(let ie=0,we=F.length;ie<we;ie++){let be=F[ie];if(P(be)&&be.mipmapsAutoUpdate===!0){let ke=N(U),ze=n.get(be).__webglTexture;t.bindTexture(ke,ze),A(ke),t.unbindTexture()}}}let Wt=[];function bt(U){if(U.samples>0){if(Te(U)===!1){let F=U.textures,ie=U.width,we=U.height,be=r.COLOR_BUFFER_BIT,ke=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ze=n.get(U),de=F.length>1;if(de)for(let Oe=0;Oe<F.length;Oe++)t.bindFramebuffer(r.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Oe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ze.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Oe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Oe=0;Oe<F.length;Oe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(be|=r.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(be|=r.STENCIL_BUFFER_BIT)),de){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ze.__webglColorRenderbuffer[Oe]);let $e=n.get(F[Oe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$e,0)}r.blitFramebuffer(0,0,ie,we,0,0,ie,we,be,r.NEAREST),h===!0&&(Wt.length=0,Wt.push(r.COLOR_ATTACHMENT0+Oe),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Wt.push(ke),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),de)for(let Oe=0;Oe<F.length;Oe++){t.bindFramebuffer(r.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Oe,r.RENDERBUFFER,ze.__webglColorRenderbuffer[Oe]);let $e=n.get(F[Oe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ze.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Oe,r.TEXTURE_2D,$e,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&h){let F=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[F])}}}function kt(U){return Math.min(i.maxSamples,U.samples)}function Te(U){let F=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function Ct(U){let F=a.render.frame;d.get(U)!==F&&(d.set(U,F),U.update())}function tt(U,F){let ie=U.colorSpace,we=U.format,be=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ie!==In&&ie!==cr&&(Et.getTransfer(ie)===Ht?(we!==Qn||be!==kn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",ie)),F}function ut(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(u.width=U.naturalWidth||U.width,u.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(u.width=U.displayWidth,u.height=U.displayHeight):(u.width=U.width,u.height=U.height),u}this.allocateTextureUnit=De,this.resetTextureUnits=ge,this.getTextureUnits=Ee,this.setTextureUnits=Ve,this.setTexture2D=Me,this.setTexture2DArray=Ne,this.setTexture3D=We,this.setTextureCube=Pe,this.rebindTextures=mt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Te,this.dispose=re}function x2(r,e){function t(n,i=cr){let s,a=Et.getTransfer(i);if(n===kn)return r.UNSIGNED_BYTE;if(n===Tl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Zu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yu)return r.BYTE;if(n===Ju)return r.SHORT;if(n===na)return r.UNSIGNED_SHORT;if(n===El)return r.INT;if(n===hi)return r.UNSIGNED_INT;if(n===An)return r.FLOAT;if(n===ui)return r.HALF_FLOAT;if(n===e0)return r.ALPHA;if(n===t0)return r.RGB;if(n===Qn)return r.RGBA;if(n===Ti)return r.DEPTH_COMPONENT;if(n===Ni)return r.DEPTH_STENCIL;if(n===Rl)return r.RED;if(n===Cl)return r.RED_INTEGER;if(n===wr)return r.RG;if(n===Pl)return r.RG_INTEGER;if(n===Il)return r.RGBA_INTEGER;if(n===xo||n===So||n===Mo||n===wo)if(a===Ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===xo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===xo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Fl||n===Dl||n===Nl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ll)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Ul||n===Ol||n===Bl||n===zl||n===Eo||n===Gl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===kl||n===Ul)return a===Ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ol)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bl)return s.COMPRESSED_R11_EAC;if(n===zl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return s.COMPRESSED_RG11_EAC;if(n===Gl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hl||n===Vl||n===Wl||n===ql||n===jl||n===Xl||n===Kl||n===$l||n===Yl||n===Jl||n===Zl||n===Ql||n===eh||n===th)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Hl)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kl)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eh)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===th)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nh||n===ih||n===rh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===nh)return a===Ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ih)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===ah||n===To||n===oh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===sh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ah)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var S2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M2=`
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

}`,E0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ci({vertexShader:S2,fragmentShader:M2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},T0=class extends Ai{constructor(e,t){super();let n=this,i=null,s=1,a=null,l="local-floor",h=1,u=null,d=null,p=null,m=null,_=null,b=null,M=typeof XRWebGLBinding<"u",y=new E0,v={},T=t.getContextAttributes(),P=null,A=null,N=[],I=[],S=new Le,E=null,z=null,k=new sn;k.viewport=new Nt;let V=new sn;V.viewport=new Nt;let B=[k,V],j=new Ml,ee=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let Me=N[se];return Me===void 0&&(Me=new Ns,N[se]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(se){let Me=N[se];return Me===void 0&&(Me=new Ns,N[se]=Me),Me.getGripSpace()},this.getHand=function(se){let Me=N[se];return Me===void 0&&(Me=new Ns,N[se]=Me),Me.getHandSpace()};function Z(se){let Me=I.indexOf(se.inputSource);if(Me===-1)return;let Ne=N[Me];Ne!==void 0&&(Ne.update(se.inputSource,se.frame,u||a),Ne.dispatchEvent({type:se.type,data:se.inputSource}))}function X(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",ce);for(let se=0;se<N.length;se++){let Me=I[se];Me!==null&&(I[se]=null,N[se].disconnect(Me))}ee=null,re=null,y.reset();for(let se in v)delete v[se];if(e.setRenderTarget(P),_=null,m=null,p=null,i=null,A=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),z!==null){let se=z.camera;se.fov=z.fov,se.zoom=z.zoom,se.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){s=se,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){l=se,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(se){u=se},this.getBaseLayer=function(){return m!==null?m:_},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return b},this.getSession=function(){return i},this.setSession=async function(se){if(i=se,i!==null){if(P=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",X),i.addEventListener("inputsourceschange",ce),T.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,We=null,Pe=null;T.depth&&(Pe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=T.stencil?Ni:Ti,We=T.stencil?Zr:hi);let Xe={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};p=this.getBinding(),m=p.createProjectionLayer(Xe),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),A=new Hn(m.textureWidth,m.textureHeight,{format:Qn,type:kn,depthTexture:new Qi(m.textureWidth,m.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Ne={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(i,t,Ne),i.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),A=new Hn(_.framebufferWidth,_.framebufferHeight,{format:Qn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await i.requestReferenceSpace(l),De.setContext(i),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ce(se){for(let Me=0;Me<se.removed.length;Me++){let Ne=se.removed[Me],We=I.indexOf(Ne);We>=0&&(I[We]=null,N[We].disconnect(Ne))}for(let Me=0;Me<se.added.length;Me++){let Ne=se.added[Me],We=I.indexOf(Ne);if(We===-1){for(let Xe=0;Xe<N.length;Xe++)if(Xe>=I.length){I.push(Ne),We=Xe;break}else if(I[Xe]===null){I[Xe]=Ne,We=Xe;break}if(We===-1)break}let Pe=N[We];Pe&&Pe.connect(Ne)}}function oe(se,Me){Me===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(Me.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(i===null)return;let Me=se.near,Ne=se.far;y.texture!==null&&(y.depthNear>0&&(Me=y.depthNear),y.depthFar>0&&(Ne=y.depthFar)),j.near=V.near=k.near=Me,j.far=V.far=k.far=Ne,(ee!==j.near||re!==j.far)&&(i.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,re=j.far),j.layers.mask=se.layers.mask|6,k.layers.mask=j.layers.mask&-5,V.layers.mask=j.layers.mask&-3;let We=se.parent,Pe=j.cameras;oe(j,We);for(let Xe=0;Xe<Pe.length;Xe++)oe(Pe[Xe],We);j.projectionMatrix.copy(k.projectionMatrix),j.projectionMatrixInverse.copy(k.projectionMatrixInverse),z===null&&se.isPerspectiveCamera&&(z={camera:se,fov:se.fov,zoom:se.zoom}),ge(se,j,We)};function ge(se,Me,Ne){Ne===null?se.matrix.copy(Me.matrixWorld):(se.matrix.copy(Ne.matrixWorld),se.matrix.invert(),se.matrix.multiply(Me.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(Me.projectionMatrix),se.projectionMatrixInverse.copy(Me.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Vr*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(m===null&&_===null))return h},this.setFoveation=function(se){h=se,m!==null&&(m.fixedFoveation=se),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=se)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(j)},this.getCameraTexture=function(se){return v[se]};let Ee=null;function Ve(se,Me){if(d=Me.getViewerPose(u||a),b=Me,d!==null){let Ne=d.views;_!==null&&(e.setRenderTargetFramebuffer(A,_.framebuffer),e.setRenderTarget(A));let We=!1;Ne.length!==j.cameras.length&&(j.cameras.length=0,We=!0);for(let ve=0;ve<Ne.length;ve++){let Fe=Ne[ve],_t=null;if(_!==null)_t=_.getViewport(Fe);else{let he=p.getViewSubImage(m,Fe);_t=he.viewport,ve===0&&(e.setRenderTargetTextures(A,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(A))}let K=B[ve];K===void 0&&(K=new sn,K.layers.enable(ve),K.viewport=new Nt,B[ve]=K),K.matrix.fromArray(Fe.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Fe.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(_t.x,_t.y,_t.width,_t.height),ve===0&&(j.matrix.copy(K.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),We===!0&&j.cameras.push(K)}let Pe=i.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&M){p=n.getBinding();let ve=p.getDepthInformation(Ne[0]);ve&&ve.isValid&&ve.texture&&y.init(ve,i.renderState)}if(Pe&&Pe.includes("camera-access")&&M){e.state.unbindTexture(),p=n.getBinding();for(let ve=0;ve<Ne.length;ve++){let Fe=Ne[ve].camera;if(Fe){let _t=v[Fe];_t||(_t=new Ya,v[Fe]=_t);let K=p.getCameraImage(Fe);_t.sourceTexture=K}}}}for(let Ne=0;Ne<N.length;Ne++){let We=I[Ne],Pe=N[Ne];We!==null&&Pe!==void 0&&Pe.update(We,Me,u||a)}Ee&&Ee(se,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),b=null}let De=new vm;De.setAnimationLoop(Ve),this.setAnimationLoop=function(se){Ee=se},this.dispose=function(){}}},w2=new dt,Cm=new ft;Cm.set(-1,0,0,0,1,0,0,0,1);function E2(r,e){function t(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function n(y,v){v.color.getRGB(y.fogColor.value,d0(r)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function i(y,v,T,P,A){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?s(y,v):v.isMeshLambertMaterial?(s(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(s(y,v),p(y,v)):v.isMeshPhongMaterial?(s(y,v),d(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(s(y,v),m(y,v),v.isMeshPhysicalMaterial&&_(y,v,A)):v.isMeshMatcapMaterial?(s(y,v),b(y,v)):v.isMeshDepthMaterial?s(y,v):v.isMeshDistanceMaterial?(s(y,v),M(y,v)):v.isMeshNormalMaterial?s(y,v):v.isLineBasicMaterial?(a(y,v),v.isLineDashedMaterial&&l(y,v)):v.isPointsMaterial?h(y,v,T,P):v.isSpriteMaterial?u(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function s(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,t(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===wn&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,t(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===wn&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,t(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,t(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);let T=e.get(v),P=T.envMap,A=T.envMapRotation;P&&(y.envMap.value=P,y.envMapRotation.value.setFromMatrix4(w2.makeRotationFromEuler(A)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Cm),y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,y.aoMapTransform))}function a(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform))}function l(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function h(y,v,T,P){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*T,y.scale.value=P*.5,v.map&&(y.map.value=v.map,t(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function u(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function d(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function p(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function m(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function _(y,v,T){y.ior.value=v.ior,v.diffuseRoughness>0&&(y.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===wn&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.retroreflectivity>0&&(y.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=T.texture,y.transmissionSamplerSize.value.set(T.width,T.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,v){v.matcap&&(y.matcap.value=v.matcap)}function M(y,v){let T=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(T.matrixWorld),y.nearDistance.value=T.shadow.camera.near,y.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function T2(r,e,t,n){let i={},s={};function a(T,P){let A=P.program;n.uniformBlockBinding(T,A,i[T.id])}function l(T,P){let A=i[T.id];A===void 0&&(b(T),A=h(T),i[T.id]=A,T.addEventListener("dispose",y));let N=P.program;n.updateUBOMapping(T,N);let I=e.render.frame;s[T.id]!==I&&(u(T),s[T.id]=I)}function h(T){let P=r.createBuffer(),A=T.__size,N=T.usage;return r.bindBuffer(r.UNIFORM_BUFFER,P),r.bufferData(r.UNIFORM_BUFFER,A,N),r.bindBuffer(r.UNIFORM_BUFFER,null),P}function u(T){let P=i[T.id],A=T.uniforms,N=T.__cache;r.bindBuffer(r.UNIFORM_BUFFER,P);for(let I=0,S=A.length;I<S;I++){let E=A[I];if(Array.isArray(E))for(let z=0,k=E.length;z<k;z++)d(E[z],I,z,N);else d(E,I,0,N)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(T,P,A,N){if(m(T,P,A,N)===!0){let I=T.__offset,S=T.value;if(Array.isArray(S)){let E=0;for(let z=0;z<S.length;z++){let k=S[z],V=M(k,!0);p(k,T.__data,E),E+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else p(S,T.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,I,T.__data)}}function p(T,P,A){typeof T=="number"||typeof T=="boolean"?P[A]=T:T.isMatrix3?(P[A]=T.elements[0],P[A+1]=T.elements[1],P[A+2]=T.elements[2],P[A+3]=0,P[A+4]=T.elements[3],P[A+5]=T.elements[4],P[A+6]=T.elements[5],P[A+7]=0,P[A+8]=T.elements[6],P[A+9]=T.elements[7],P[A+10]=T.elements[8],P[A+11]=0):ArrayBuffer.isView(T)?P.set(T.subarray(0,P.length-A),A):T.toArray(P,A)}function m(T,P,A,N){let I=T.value,S=P+"_"+A;if(Array.isArray(I)){N[S]===void 0&&(N[S]=[]);let E=N[S],z=!1;for(let k=0;k<I.length;k++)_(I[k],E,k)===!0&&(z=!0);return z}return _(I,N,S)}function _(T,P,A){if(P[A]===void 0)return typeof T=="number"||typeof T=="boolean"?P[A]=T:ArrayBuffer.isView(T)?P[A]=T.slice():P[A]=T.clone(),!0;{let N=P[A];if(typeof T=="number"||typeof T=="boolean"){if(N!==T)return P[A]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(N.equals(T)===!1)return N.copy(T),!0}}return!1}function b(T){let P=T.uniforms,A=0,N=16;for(let S=0,E=P.length;S<E;S++){let z=Array.isArray(P[S])?P[S]:[P[S]];for(let k=0,V=z.length;k<V;k++){let B=z[k],j=Array.isArray(B.value)?B.value:[B.value],ee=Array.isArray(P[S])||Array.isArray(B.value),re=A;for(let X=0,ce=j.length;X<ce;X++){let oe=j[X],ge=M(oe,ee),Ee=A%N,Ve=Ee%ge.boundary,De=Ee+Ve;A+=Ve,De!==0&&N-De<ge.storage&&(A+=N-De),X===0&&(re=A),A+=ge.storage}let Z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Z((A-re)/Float32Array.BYTES_PER_ELEMENT),B.__offset=re}}let I=A%N;return I>0&&(A+=N-I),T.__size=A,T.__cache={},this}function M(T,P){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=16,A.storage=48):T.isMatrix4?(A.boundary=16,A.storage=64):T.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(A.boundary=16,A.storage=T.byteLength):et("WebGLRenderer: Unsupported uniform value type.",T),P===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function y(T){let P=T.target;P.removeEventListener("dispose",y),r.deleteBuffer(i[P.id]),delete i[P.id],delete s[P.id]}function v(){for(let T in i)r.deleteBuffer(i[T]);i={},s={}}return{bind:a,update:l,dispose:v}}var A2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function R2(){return ki===null&&(ki=new Gs(A2,16,16,wr,ui),ki.name="DFG_LUT",ki.minFilter=dn,ki.magFilter=dn,ki.wrapS=$n,ki.wrapT=$n,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var aa=class{constructor(e={}){let{canvas:t=zp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:_=kn}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=a;let M=_,y=new Set([Il,Pl,Cl]),v=new Set([kn,hi,na,Zr,Tl,Al]),T=new Uint32Array(4),P=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,I=null,S=[],E=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,V=!1,B=null,j=null,ee=null,re=null;this._outputColorSpace=Yt;let Z=0,X=0,ce=null,oe=-1,ge=null,Ee=new Nt,Ve=new Nt,De=null,se=new rt(0),Me=0,Ne=t.width,We=t.height,Pe=1,Xe=null,wt=null,ve=new Nt(0,0,Ne,We),Fe=new Nt(0,0,Ne,We),_t=!1,K=new xr,he=new il,_e=!1,Ie=!1,Ce=new dt,ot=new H,Ye=new Nt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function At(){return ce===null?Pe:1}let W=n;function Wt(D,q){return t.getContext(D,q)}let bt,kt,Te,Ct,tt,ut,U,F,ie,we,be,ke,ze,de,fe,Oe,$e,G,ue,ye,J,Q,Be;try{let D={alpha:!0,depth:i,stencil:s,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),W===null){let q="webgl2";if(W=Wt(q,D),W===null)throw Wt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(D){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),ht("WebGLRenderer: "+D.message),D}function st(){bt=new BM(W),bt.init(),J=new x2(W,bt),kt=new RM(W,bt,e,J),Te=new v2(W,bt),kt.reversedDepthBuffer&&m&&Te.buffers.depth.setReversed(!0),j=W.createFramebuffer(),ee=W.createFramebuffer(),re=W.createFramebuffer(),Ct=new HM(W),tt=new s2,ut=new y2(W,bt,Te,tt,kt,J,Ct),U=new OM(k),F=new Gy(W),Q=new TM(W,F),ie=new zM(W,F,Ct,Q),we=new WM(W,ie,F,Q,Ct),G=new VM(W,kt,ut),fe=new CM(tt),be=new r2(k,U,bt,kt,Q,fe),ke=new E2(k,tt),ze=new o2,de=new f2(bt),$e=new EM(k,U,Te,we,b,h),Oe=new b2(k,we,kt),Be=new T2(W,Ct,kt,Te),ue=new AM(W,bt,Ct),ye=new GM(W,bt,Ct),Ct.programs=be.programs,k.capabilities=kt,k.extensions=bt,k.properties=tt,k.renderLists=ze,k.shadowMap=Oe,k.state=Te,k.info=Ct}M!==kn&&(z=new jM(M,t.width,t.height,l,i,s));let xe=new T0(k,W);this.xr=xe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let D=bt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=bt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(D){D===void 0||D===Pe||(Pe=D,this.setSize(Ne,We,!1))},this.getSize=function(D){return D.set(Ne,We)},this.setSize=function(D,q,ae=!0){if(xe.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=D,We=q,t.width=Math.floor(D*Pe),t.height=Math.floor(q*Pe),ae===!0&&(t.style.width=D+"px",t.style.height=q+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,D,q)},this.getDrawingBufferSize=function(D){return D.set(Ne*Pe,We*Pe).floor()},this.setDrawingBufferSize=function(D,q,ae){Ne=D,We=q,Pe=ae,t.width=Math.floor(D*ae),t.height=Math.floor(q*ae),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,D,q)},this.setEffects=function(D){if(M===kn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let q=0;q<D.length;q++)if(D[q].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(Ee)},this.getViewport=function(D){return D.copy(ve)},this.setViewport=function(D,q,ae,ne){D.isVector4?ve.set(D.x,D.y,D.z,D.w):ve.set(D,q,ae,ne),Te.viewport(Ee.copy(ve).multiplyScalar(At()).round())},this.getScissor=function(D){return D.copy(Fe)},this.setScissor=function(D,q,ae,ne){D.isVector4?Fe.set(D.x,D.y,D.z,D.w):Fe.set(D,q,ae,ne),Te.scissor(Ve.copy(Fe).multiplyScalar(At()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(D){Te.setScissorTest(_t=D)},this.setOpaqueSort=function(D){Xe=D},this.setTransparentSort=function(D){wt=D},this.getClearColor=function(D){return D.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(D=!0,q=!0,ae=!0){let ne=0;if(D){let $=!1;if(ce!==null){let Ge=ce.texture.format;$=y.has(Ge)}if($){let Ge=ce.texture.type,Je=v.has(Ge),He=$e.getClearColor(),qe=$e.getClearAlpha(),nt=He.r,lt=He.g,Rt=He.b;Je?(T[0]=nt,T[1]=lt,T[2]=Rt,T[3]=qe,W.clearBufferuiv(W.COLOR,0,T)):(P[0]=nt,P[1]=lt,P[2]=Rt,P[3]=qe,W.clearBufferiv(W.COLOR,0,P))}else ne|=W.COLOR_BUFFER_BIT}q&&(ne|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ne|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&W.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),B=D},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),z!==null&&z.dispose(),$e.dispose(),ze.dispose(),de.dispose(),ut.dispose(),tt.dispose(),U.dispose(),we.dispose(),ie.dispose(),Q.dispose(),Be.dispose(),be.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Cr),xe.removeEventListener("sessionend",hs),zi.stop()};function ct(D){D.preventDefault(),Ba("WebGLRenderer: Context Lost."),V=!0}function Qe(){Ba("WebGLRenderer: Context Restored."),V=!1;let D=Ct.autoReset,q=Oe.enabled,ae=Oe.autoUpdate,ne=Oe.needsUpdate,$=Oe.type;st(),Ct.autoReset=D,Oe.enabled=q,Oe.autoUpdate=ae,Oe.needsUpdate=ne,Oe.type=$}function Ue(D){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function pt(D){let q=D.target;q.removeEventListener("dispose",pt),en(q)}function en(D){On(D),tt.remove(D)}function On(D){let q=tt.get(D).programs;q!==void 0&&(q.forEach(function(ae){be.releaseProgram(ae)}),(D.isShaderMaterial||D.isNodeMaterial)&&be.releaseShaderCache(D))}this.renderBufferDirect=function(D,q,ae,ne,$,Ge){q===null&&(q=gt);let Je=$.isMesh&&$.matrixWorld.determinantAffine()<0,He=hr(D,q,ae,ne,$);Te.setMaterial(ne,Je);let qe=ae.index,nt=1;if(ne.wireframe===!0){if(qe=ie.getWireframeAttribute(ae),qe===void 0)return;nt=2}let lt=ae.drawRange,Rt=ae.attributes.position,Ze=lt.start*nt,xt=(lt.start+lt.count)*nt;Ge!==null&&(Ze=Math.max(Ze,Ge.start*nt),xt=Math.min(xt,(Ge.start+Ge.count)*nt)),qe!==null?(Ze=Math.max(Ze,0),xt=Math.min(xt,qe.count)):Rt!=null&&(Ze=Math.max(Ze,0),xt=Math.min(xt,Rt.count));let $t=xt-Ze;if($t<0||$t===1/0)return;Q.setup($,ne,He,ae,qe);let R,at=ue;if(qe!==null&&(R=F.get(qe),at=ye,at.setIndex(R)),$.isMesh)ne.wireframe===!0?(Te.setLineWidth(ne.wireframeLinewidth*At()),at.setMode(W.LINES)):at.setMode(W.TRIANGLES);else if($.isLine){let bn=ne.linewidth;bn===void 0&&(bn=1),Te.setLineWidth(bn*At()),$.isLineSegments?at.setMode(W.LINES):$.isLineLoop?at.setMode(W.LINE_LOOP):at.setMode(W.LINE_STRIP)}else $.isPoints?at.setMode(W.POINTS):$.isSprite&&at.setMode(W.TRIANGLES);if($.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))at.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let bn=$._multiDrawStarts,Ke=$._multiDrawCounts,tn=$._multiDrawCount,Dt=qe?F.get(qe).bytesPerElement:1,Gi=tt.get(ne).currentProgram.getUniforms();for(let vn=0;vn<tn;vn++)Gi.setValue(W,"_gl_DrawID",vn),at.render(bn[vn]/Dt,Ke[vn])}else if($.isInstancedMesh)at.renderInstances(Ze,$t,$.count);else if(ae.isInstancedBufferGeometry){let bn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ke=Math.min(ae.instanceCount,bn);at.renderInstances(Ze,$t,Ke)}else at.render(Ze,$t)};function jn(D,q,ae,ne){B!==null&&D.isNodeMaterial&&B.setObject(ne,D),_e===!0&&fe.setState(D,ae,!1),D.transparent===!0&&D.side===Zn&&D.forceSinglePass===!1?(D.side=wn,D.needsUpdate=!0,Pr(D,q,ne),D.side=Li,D.needsUpdate=!0,Pr(D,q,ne),D.side=Zn):Pr(D,q,ne)}this.compile=function(D,q,ae=null){ae===null&&(ae=D),B!==null&&B.renderStart(D,q,ae),I=de.get(ae),I.init(q),E.push(I),ae.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(I.pushLight($),$.castShadow&&I.pushShadow($))}),D!==ae&&D.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(I.pushLight($),$.castShadow&&I.pushShadow($))}),I.setupLights(),B!==null&&B.updateLights(I.state.lightsArray),Ie=this.localClippingEnabled,_e=fe.init(this.clippingPlanes,Ie),_e===!0&&fe.setGlobalState(this.clippingPlanes,q),B!==null&&Oe.render(I.state.shadowsArray,ae,q);let ne=new Set;return D.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ge=$.material;if(Ge)if(Array.isArray(Ge))for(let Je=0;Je<Ge.length;Je++){let He=Ge[Je];jn(He,ae,q,$),ne.add(He)}else jn(Ge,ae,q,$),ne.add(Ge)}),I=E.pop(),B!==null&&B.renderEnd(),ne},this.compileAsync=function(D,q,ae=null){let ne=this.compile(D,q,ae);return new Promise($=>{function Ge(){if(ne.forEach(function(Je){let qe=tt.get(Je).currentProgram;(qe===void 0||qe.isReady())&&ne.delete(Je)}),ne.size===0){$(D);return}setTimeout(Ge,10)}bt.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let pa=null;function ls(D){pa&&pa(D)}function Cr(){zi.stop()}function hs(){zi.start()}let zi=new vm;zi.setAnimationLoop(ls),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(D){pa=D,xe.setAnimationLoop(D),D===null?zi.stop():zi.start()},xe.addEventListener("sessionstart",Cr),xe.addEventListener("sessionend",hs),this.render=function(D,q){if(q!==void 0&&q.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;B!==null&&B.renderStart(D,q);let ae=xe.enabled===!0&&xe.isPresenting===!0,ne=z!==null&&(ce===null||ae)&&z.begin(k,ce);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(q),q=xe.getCamera()),D.isScene===!0&&D.onBeforeRender(k,D,q,ce),I=de.get(D,E.length),I.init(q),I.state.textureUnits=ut.getTextureUnits(),E.push(I),Ce.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?he.setFromArrayCamera(q):K.setFromProjectionMatrix(Ce,Yn,q.reversedDepth),Ie=this.localClippingEnabled,_e=fe.init(this.clippingPlanes,Ie),N=ze.get(D,S.length),N.init(),S.push(N),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Je=k.xr.getDepthSensingMesh();Je!==null&&ma(Je,q,-1/0,k.sortObjects)}ma(D,q,0,k.sortObjects),N.finish(),B!==null&&B.updateLights(I.state.lightsArray),k.sortObjects===!0&&N.sort(Xe,wt),mt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,mt&&$e.addToRenderList(N,D),this.info.autoReset===!0&&this.info.reset(),_e===!0&&fe.beginShadows();let $=I.state.shadowsArray;if(Oe.render($,D,q),_e===!0&&fe.endShadows(),(ne&&z.hasRenderPass())===!1){let Je=N.opaque,He=N.transmissive;if(I.setupLights(),q.isArrayCamera){let qe=q.cameras;if(He.length>0)for(let nt=0,lt=qe.length;nt<lt;nt++){let Rt=qe[nt];ga(Je,He,D,Rt)}mt&&$e.render(D);for(let nt=0,lt=qe.length;nt<lt;nt++){let Rt=qe[nt];Ko(N,D,Rt,Rt.viewport)}}else He.length>0&&ga(Je,He,D,q),mt&&$e.render(D),Ko(N,D,q)}ce!==null&&X===0&&(ut.updateMultisampleRenderTarget(ce),ut.updateRenderTargetMipmap(ce)),ne&&z.end(k),D.isScene===!0&&D.onAfterRender(k,D,q),Q.resetDefaultState(),oe=-1,ge=null,E.pop(),E.length>0?(I=E[E.length-1],ut.setTextureUnits(I.state.textureUnits),_e===!0&&fe.setGlobalState(k.clippingPlanes,I.state.camera)):I=null,S.pop(),S.length>0?N=S[S.length-1]:N=null,B!==null&&B.renderEnd()};function ma(D,q,ae,ne){if(D.visible===!1)return;if(D.layers.test(q.layers)){if(D.isGroup)ae=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(q);else if(D.isLight)I.pushLight(D),D.castShadow&&I.pushShadow(D);else if(D.isSprite){let Je=q.isArrayCamera?he:K;if(!D.frustumCulled||D.intersectsFrustum(Je)){ne&&Ye.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Ce);let He=we.update(D),qe=D.material;qe.visible&&N.push(D,He,qe,ae,Ye.z,null,q)}}else if(D.isMesh||D.isLine||D.isPoints){let Je=q.isArrayCamera?he:K;if(!D.frustumCulled||D.intersectsFrustum(Je)){let He=we.update(D),qe=D.material;if(ne&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ye.copy(D.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Ye.copy(He.boundingSphere.center)),Ye.applyMatrix4(D.matrixWorld).applyMatrix4(Ce)),Array.isArray(qe)){let nt=He.groups;for(let lt=0,Rt=nt.length;lt<Rt;lt++){let Ze=nt[lt],xt=qe[Ze.materialIndex];xt&&xt.visible&&N.push(D,He,xt,ae,Ye.z,Ze,q)}}else qe.visible&&N.push(D,He,qe,ae,Ye.z,null,q)}}}let Ge=D.children;for(let Je=0,He=Ge.length;Je<He;Je++)ma(Ge[Je],q,ae,ne)}function Ko(D,q,ae,ne){let{opaque:$,transmissive:Ge,transparent:Je}=D;I.setupLightsView(ae),_e===!0&&fe.setGlobalState(k.clippingPlanes,ae),ne&&Te.viewport(Ee.copy(ne)),$.length>0&&us($,q,ae),Ge.length>0&&us(Ge,q,ae),Je.length>0&&us(Je,q,ae),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function ga(D,q,ae,ne){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[ne.id]===void 0){let Ze=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[ne.id]=new Hn(1,1,{generateMipmaps:!0,type:Ze?ui:kn,minFilter:Di,samples:Math.max(4,kt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Ge=I.state.transmissionRenderTarget[ne.id],Je=ne.viewport||Ee;Ge.setSize(Je.z*k.transmissionResolutionScale,Je.w*k.transmissionResolutionScale);let He=k.getRenderTarget(),qe=k.getActiveCubeFace(),nt=k.getActiveMipmapLevel();k.setRenderTarget(Ge),k.getClearColor(se),Me=k.getClearAlpha(),Me<1&&k.setClearColor(16777215,.5),k.clear(),mt&&$e.render(ae);let lt=k.toneMapping;k.toneMapping=Fi;let Rt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),I.setupLightsView(ne),_e===!0&&fe.setGlobalState(k.clippingPlanes,ne),us(D,ae,ne),ut.updateMultisampleRenderTarget(Ge),ut.updateRenderTargetMipmap(Ge),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let xt=0,$t=q.length;xt<$t;xt++){let R=q[xt],{object:at,geometry:bn,material:Ke,group:tn}=R;if(Ke.side===Zn&&at.layers.test(ne.layers)){let Dt=Ke.side;Ke.side=wn,Ke.needsUpdate=!0,$o(at,ae,ne,bn,Ke,tn),Ke.side=Dt,Ke.needsUpdate=!0,Ze=!0}}Ze===!0&&(ut.updateMultisampleRenderTarget(Ge),ut.updateRenderTargetMipmap(Ge))}k.setRenderTarget(He,qe,nt),k.setClearColor(se,Me),Rt!==void 0&&(ne.viewport=Rt),k.toneMapping=lt}function us(D,q,ae){let ne=q.isScene===!0?q.overrideMaterial:null;for(let $=0,Ge=D.length;$<Ge;$++){let Je=D[$],{object:He,geometry:qe,group:nt}=Je,lt=Je.material;lt.allowOverride===!0&&ne!==null&&(lt=ne),He.layers.test(ae.layers)&&$o(He,q,ae,qe,lt,nt)}}function $o(D,q,ae,ne,$,Ge){B!==null&&$.isNodeMaterial&&B.setObject(D,$),D.onBeforeRender(k,q,ae,ne,$,Ge),D.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(k,q,ae,ne,D,Ge),$.transparent===!0&&$.side===Zn&&$.forceSinglePass===!1?($.side=wn,$.needsUpdate=!0,k.renderBufferDirect(ae,q,ne,$,D,Ge),$.side=Li,$.needsUpdate=!0,k.renderBufferDirect(ae,q,ne,$,D,Ge),$.side=Zn):k.renderBufferDirect(ae,q,ne,$,D,Ge),D.onAfterRender(k,q,ae,ne,$,Ge)}function Yo(D){let q=0;for(let ae of D)ae.texture!==null&&q++;return q}function Pr(D,q,ae){q.isScene!==!0&&(q=gt);let ne=tt.get(D),$=I.state.lights,Ge=I.state.shadowsArray,Je=$.state.version,He=be.getParameters(D,$.state,Ge,q,ae,I.state.lightProbeGridArray),qe=be.getProgramCacheKey(He),nt=ne.programs;ne.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?q.environment:null,ne.fog=q.fog;let lt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;ne.envMap=U.get(D.envMap||ne.environment,lt),ne.envMapRotation=ne.environment!==null&&D.envMap===null?q.environmentRotation:D.envMapRotation,nt===void 0&&(D.addEventListener("dispose",pt),nt=new Map,ne.programs=nt,ne.programVariants=new Map);let Rt=nt.get(qe);if(Rt!==void 0){if(ne.currentProgram===Rt&&ne.lightsStateVersion===Je)return _a(D,He),Rt}else He.uniforms=be.getUniforms(D),B!==null&&D.isNodeMaterial&&B.build(D,ae,He),D.onBeforeCompile(He,k),Rt=be.acquireProgram(He,qe),nt.set(qe,Rt),ne.uniforms=He.uniforms;let Ze=ne.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ze.clippingPlanes=fe.uniform),_a(D,He),ne.needsLights=ur(D),ne.lightsStateVersion=Je,ne.needsLights&&(Ze.ambientLightColor.value=$.state.ambient,Ze.sunLights.value=$.state.sun,Ze.sunLightShadows.value=$.state.sunShadow,Ze.directionalLights.value=$.state.directional,Ze.directionalLightShadows.value=$.state.directionalShadow,Ze.spotLights.value=$.state.spot,Ze.spotLightShadows.value=$.state.spotShadow,Ze.rectAreaLights.value=$.state.rectArea,Ze.ltc_1.value=$.state.rectAreaLTC1,Ze.ltc_2.value=$.state.rectAreaLTC2,Ze.pointLights.value=$.state.point,Ze.pointLightShadows.value=$.state.pointShadow,Ze.hemisphereLights.value=$.state.hemi,Ze.sunShadowMatrix.value=$.state.sunShadowMatrix,Ze.sunShadowCascade.value=$.state.sunShadowCascade,Ze.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ze.spotLightMatrix.value=$.state.spotLightMatrix,Ze.spotLightMap.value=$.state.spotLightMap,Ze.pointShadowMatrix.value=$.state.pointShadowMatrix),ne.numLightProbeGrids=Yo(I.state.lightProbeGridArray),ne.currentProgram=Rt,ne.uniformsList=null,Rt}function zt(D,q,ae,ne,$){let Ge=tt.get(D),Je=Ge.currentProgram.id+","+ne+","+$,He=Ge.programVariants.get(Je);return He===void 0?(He=Pr(D,q,ae),Ge.programVariants.set(Je,He)):(Ge.currentProgram=He,Ge.uniformsList=null,Ge.outputColorSpace=ne,Ge.toneMapping=$),He}function Jo(D){if(D.uniformsList===null){let q=D.currentProgram.getUniforms();D.uniformsList=ra.seqWithValue(q.seq,D.uniforms)}return D.uniformsList}function _a(D,q){let ae=tt.get(D);ae.outputColorSpace=q.outputColorSpace,ae.batching=q.batching,ae.batchingColor=q.batchingColor,ae.instancing=q.instancing,ae.instancingColor=q.instancingColor,ae.instancingMorph=q.instancingMorph,ae.skinning=q.skinning,ae.morphTargets=q.morphTargets,ae.morphNormals=q.morphNormals,ae.morphColors=q.morphColors,ae.morphTargetsCount=q.morphTargetsCount,ae.numClippingPlanes=q.numClippingPlanes,ae.numIntersection=q.numClipIntersection,ae.vertexAlphas=q.vertexAlphas,ae.vertexTangents=q.vertexTangents,ae.toneMapping=q.toneMapping}function hr(D,q,ae,ne,$){q.isScene!==!0&&(q=gt),ut.resetTextureUnits();let Ge=q.fog,Je=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?q.environment:null,He=ce===null?k.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Et.workingColorSpace,qe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,nt=U.get(ne.envMap||Je,qe),lt=ne.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Rt=!!ae.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ze=!!ae.morphAttributes.position,xt=!!ae.morphAttributes.normal,$t=!!ae.morphAttributes.color,R=Fi;ne.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(R=k.toneMapping);let at=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,bn=at!==void 0?at.length:0,Ke=tt.get(ne),tn=I.state.lights;if(_e===!0&&(Ie===!0||D!==ge)){let Ut=D===ge&&ne.id===oe;fe.setState(ne,D,Ut)}let Dt=!1,Gi=!1;ne.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==tn.state.version||$.isBatchedMesh&&Ke.batching===!1||!$.isBatchedMesh&&Ke.batching===!0||$.isBatchedMesh&&Ke.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ke.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ke.instancing===!1||!$.isInstancedMesh&&Ke.instancing===!0||$.isSkinnedMesh&&Ke.skinning===!1||!$.isSkinnedMesh&&Ke.skinning===!0||$.isInstancedMesh&&Ke.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ke.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ke.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ke.instancingMorph===!1&&$.morphTexture!==null||Ke.envMap!==nt||ne.fog===!0&&Ke.fog!==Ge||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==fe.numPlanes||Ke.numIntersection!==fe.numIntersection)||Ke.vertexAlphas!==lt||Ke.vertexTangents!==Rt||Ke.morphTargets!==Ze||Ke.morphNormals!==xt||Ke.morphColors!==$t||Ke.morphTargetsCount!==bn||Ke.numLightProbeGrids!==Yo(I.state.lightProbeGridArray)?Dt=!0:(Ke.outputColorSpace!==He||Ke.toneMapping!==R)&&(Gi=!0):(Dt=!0,Ke.__version=ne.version);let vn=Ke.currentProgram;(Dt===!0||Gi===!0)&&(vn=Gi===!0?zt(ne,q,$,He,R):Pr(ne,q,$),B&&ne.isNodeMaterial&&B.onUpdateProgram(ne,vn,Ke));let ds=!1,bi=!1,Hi=!1,It=vn.getUniforms(),cn=Ke.uniforms;if(Te.useProgram(vn.program)&&(ds=!0,bi=!0,Hi=!0),ne.id!==oe&&(oe=ne.id,bi=!0),ds||ge!==D){Te.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),It.setValue(W,"projectionMatrix",D.projectionMatrix),It.setValue(W,"viewMatrix",D.matrixWorldInverse);let jt=It.map.cameraPosition;jt!==void 0&&jt.setValue(W,ot.setFromMatrixPosition(D.matrixWorld)),kt.logarithmicDepthBuffer&&It.setValue(W,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&It.setValue(W,"isOrthographic",D.isOrthographicCamera===!0),ge!==D&&(ge=D,bi=!0,Hi=!0)}if(Ke.needsLights&&(tn.state.sunShadowMap.length>0&&It.setValue(W,"sunShadowMap",tn.state.sunShadowMap,ut),tn.state.directionalShadowMap.length>0&&It.setValue(W,"directionalShadowMap",tn.state.directionalShadowMap,ut),tn.state.spotShadowMap.length>0&&It.setValue(W,"spotShadowMap",tn.state.spotShadowMap,ut),tn.state.pointShadowMap.length>0&&It.setValue(W,"pointShadowMap",tn.state.pointShadowMap,ut)),$.isSkinnedMesh){It.setOptional(W,$,"bindMatrix"),It.setOptional(W,$,"bindMatrixInverse");let Ut=$.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),It.setValue(W,"boneTexture",Ut.boneTexture,ut))}$.isBatchedMesh&&(It.setOptional(W,$,"batchingTexture"),It.setValue(W,"batchingTexture",$._matricesTexture,ut),It.setOptional(W,$,"batchingIdTexture"),It.setValue(W,"batchingIdTexture",$._indirectTexture,ut),It.setOptional(W,$,"batchingColorTexture"),$._colorsTexture!==null&&It.setValue(W,"batchingColorTexture",$._colorsTexture,ut));let Bt=ae.morphAttributes;if((Bt.position!==void 0||Bt.normal!==void 0||Bt.color!==void 0)&&G.update($,ae,vn),(bi||Ke.receiveShadow!==$.receiveShadow)&&(Ke.receiveShadow=$.receiveShadow,It.setValue(W,"receiveShadow",$.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&q.environment!==null&&(cn.envMapIntensity.value=q.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=R2()),bi){if(It.setValue(W,"toneMappingExposure",k.toneMappingExposure),Ke.needsLights&&ba(cn,Hi),Ge&&ne.fog===!0&&ke.refreshFogUniforms(cn,Ge),ke.refreshMaterialUniforms(cn,ne,Pe,We,I.state.transmissionRenderTarget[D.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Ut=A,jt=0;for(let Cn of I.state.lightProbeGridArray)Cn.texture!==null&&(Ut.textures[jt]=Cn.texture,Ut.min[jt]=Cn.boundingBox.min,Ut.max[jt]=Cn.boundingBox.max,Ut.resolution[jt]=Cn.resolution,Ut.intensity[jt]=Cn.intensity,jt++);for(let Cn in Ut)Ut[Cn].length=jt;cn.probesSH.value=Ut.textures,cn.probesMin.value=Ut.min,cn.probesMax.value=Ut.max,cn.probesResolution.value=Ut.resolution,cn.probesIntensity.value=Ut.intensity}ra.upload(W,Jo(Ke),cn,ut)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(ra.upload(W,Jo(Ke),cn,ut),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&It.setValue(W,"center",$.center),It.setValue(W,"modelViewMatrix",$.modelViewMatrix),It.setValue(W,"normalMatrix",$.normalMatrix),It.setValue(W,"modelMatrix",$.matrixWorld),ne.uniformsGroups!==void 0){let Ut=ne.uniformsGroups;for(let jt=0,Cn=Ut.length;jt<Cn;jt++){let dr=Ut[jt];Be.update(dr,vn),Be.bind(dr,vn)}}return vn}function ba(D,q){D.ambientLightColor.needsUpdate=q,D.sunLights.needsUpdate=q,D.sunLightShadows.needsUpdate=q,D.directionalLights.needsUpdate=q,D.directionalLightShadows.needsUpdate=q,D.pointLights.needsUpdate=q,D.pointLightShadows.needsUpdate=q,D.spotLights.needsUpdate=q,D.spotLightShadows.needsUpdate=q,D.rectAreaLights.needsUpdate=q,D.hemisphereLights.needsUpdate=q}function ur(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(D,q,ae){let ne=tt.get(D);ne.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),tt.get(D.texture).__webglTexture=q,tt.get(D.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ae,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,q){let ae=tt.get(D);ae.__webglFramebuffer=q,ae.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(D,q=0,ae=0){ce=D,Z=q,X=ae;let ne=null,$=!1,Ge=!1;if(D){let He=tt.get(D);if(He.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(W.FRAMEBUFFER,He.__webglFramebuffer),Ee.copy(D.viewport),Ve.copy(D.scissor),De=D.scissorTest,Te.viewport(Ee),Te.scissor(Ve),Te.setScissorTest(De),oe=-1;return}else if(He.__webglFramebuffer===void 0)ut.setupRenderTarget(D);else if(He.__hasExternalTextures)ut.rebindTextures(D,tt.get(D.texture).__webglTexture,tt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let lt=D.depthTexture;if(He.__boundDepthTexture!==lt){if(lt!==null&&tt.has(lt)&&(D.width!==lt.image.width||D.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(D)}}let qe=D.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ge=!0);let nt=tt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(nt[q])?ne=nt[q][ae]:ne=nt[q],$=!0):D.samples>0&&ut.useMultisampledRTT(D)===!1?ne=tt.get(D).__webglMultisampledFramebuffer:Array.isArray(nt)?ne=nt[ae]:ne=nt,Ee.copy(D.viewport),Ve.copy(D.scissor),De=D.scissorTest}else Ee.copy(ve).multiplyScalar(Pe).round(),Ve.copy(Fe).multiplyScalar(Pe).round(),De=_t;if(ae!==0&&(ne=j),Te.bindFramebuffer(W.FRAMEBUFFER,ne)&&Te.drawBuffers(D,ne),Te.viewport(Ee),Te.scissor(Ve),Te.setScissorTest(De),$){let He=tt.get(D.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,He.__webglTexture,ae)}else if(Ge){let He=q;for(let qe=0;qe<D.textures.length;qe++){let nt=tt.get(D.textures[qe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+qe,nt.__webglTexture,ae,He)}}else if(D!==null&&ae!==0){let He=tt.get(D.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,He.__webglTexture,ae)}oe=-1};function va(D){let q=tt.get(D);return(q.__readFormat!==D.format||q.__readType!==D.type)&&(q.__readFormat=D.format,q.__readType=D.type,q.__formatReadable=kt.textureFormatReadable(D.format),q.__typeReadable=kt.textureTypeReadable(D.type)),q}this.readRenderTargetPixels=function(D,q,ae,ne,$,Ge,Je,He=0){if(!(D&&D.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=tt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Je!==void 0&&(qe=qe[Je]),Array.isArray(qe)&&(qe=qe[0]),qe){let nt=Te.getBoundFramebuffer(W.READ_FRAMEBUFFER);Te.bindFramebuffer(W.READ_FRAMEBUFFER,qe);try{let lt=D.textures[He],Rt=lt.format,Ze=lt.type;D.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+He);let xt=va(lt);if(xt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=D.width-ne&&ae>=0&&ae<=D.height-$&&W.readPixels(q,ae,ne,$,J.convert(Rt),J.convert(Ze),Ge)}finally{Te.bindFramebuffer(W.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(D,q,ae,ne,$,Ge,Je,He=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=tt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Je!==void 0&&(qe=qe[Je]),Array.isArray(qe)&&(qe=qe[0]),qe)if(q>=0&&q<=D.width-ne&&ae>=0&&ae<=D.height-$){let nt=Te.getBoundFramebuffer(W.READ_FRAMEBUFFER);Te.bindFramebuffer(W.READ_FRAMEBUFFER,qe);let lt=D.textures[He],Rt=lt.format,Ze=lt.type;D.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+He);let xt=va(lt);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,$t),W.bufferData(W.PIXEL_PACK_BUFFER,Ge.byteLength,W.STREAM_READ),W.readPixels(q,ae,ne,$,J.convert(Rt),J.convert(Ze),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(W.READ_FRAMEBUFFER,nt);let R=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Hp(W,R,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,$t),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ge),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer($t),W.deleteSync(R),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,q=null,ae=0){let ne=Math.pow(2,-ae),$=Math.floor(D.image.width*ne),Ge=Math.floor(D.image.height*ne),Je=q!==null?q.x:0,He=q!==null?q.y:0;ut.setTexture2D(D,0),Te.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ae,0,0,Je,He,$,Ge),Te.unbindTexture()},this.copyTextureToTexture=function(D,q,ae=null,ne=null,$=0,Ge=0){let Je,He,qe,nt,lt,Rt,Ze,xt,$t,R=D.isCompressedTexture?D.mipmaps[Ge]:D.image;if(ae!==null)Je=ae.max.x-ae.min.x,He=ae.max.y-ae.min.y,qe=ae.isBox3?ae.max.z-ae.min.z:1,nt=ae.min.x,lt=ae.min.y,Rt=ae.isBox3?ae.min.z:0;else{let It=Math.pow(2,-$);Je=Math.floor(D.width*It),He=Math.floor(D.height*It),D.isDataArrayTexture?qe=R.depth:D.isData3DTexture?qe=Math.floor(R.depth*It):qe=1,nt=0,lt=0,Rt=0}ne!==null?(Ze=ne.x,xt=ne.y,$t=ne.z):(Ze=0,xt=0,$t=0);let at=J.convert(q.format),bn=J.convert(q.type),Ke;q.isData3DTexture?(ut.setTexture3D(q,0),Ke=W.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ut.setTexture2DArray(q,0),Ke=W.TEXTURE_2D_ARRAY):(ut.setTexture2D(q,0),Ke=W.TEXTURE_2D),Te.activeTexture(W.TEXTURE0),Te.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,q.flipY),Te.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Te.pixelStorei(W.UNPACK_ALIGNMENT,q.unpackAlignment);let tn=Te.getParameter(W.UNPACK_ROW_LENGTH),Dt=Te.getParameter(W.UNPACK_IMAGE_HEIGHT),Gi=Te.getParameter(W.UNPACK_SKIP_PIXELS),vn=Te.getParameter(W.UNPACK_SKIP_ROWS),ds=Te.getParameter(W.UNPACK_SKIP_IMAGES);Te.pixelStorei(W.UNPACK_ROW_LENGTH,R.width),Te.pixelStorei(W.UNPACK_IMAGE_HEIGHT,R.height),Te.pixelStorei(W.UNPACK_SKIP_PIXELS,nt),Te.pixelStorei(W.UNPACK_SKIP_ROWS,lt),Te.pixelStorei(W.UNPACK_SKIP_IMAGES,Rt);let bi=D.isDataArrayTexture||D.isData3DTexture,Hi=q.isDataArrayTexture||q.isData3DTexture;if(D.isDepthTexture){let It=tt.get(D),cn=tt.get(q),Bt=tt.get(It.__renderTarget),Ut=tt.get(cn.__renderTarget);Te.bindFramebuffer(W.READ_FRAMEBUFFER,Bt.__webglFramebuffer),Te.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let jt=0;jt<qe;jt++)bi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,tt.get(D).__webglTexture,$,Rt+jt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,tt.get(q).__webglTexture,Ge,$t+jt)),W.blitFramebuffer(nt,lt,nt+Je,lt+He,Ze,xt,Ze+Je,xt+He,W.DEPTH_BUFFER_BIT,W.NEAREST);Te.bindFramebuffer(W.READ_FRAMEBUFFER,null),Te.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if($!==0||D.isRenderTargetTexture||tt.has(D)){let It=tt.get(D),cn=tt.get(q);Te.bindFramebuffer(W.READ_FRAMEBUFFER,ee),Te.bindFramebuffer(W.DRAW_FRAMEBUFFER,re);for(let Bt=0;Bt<qe;Bt++)bi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,It.__webglTexture,$,Rt+Bt):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,It.__webglTexture,$),Hi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,cn.__webglTexture,Ge,$t+Bt):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,cn.__webglTexture,Ge),$!==0?W.blitFramebuffer(nt,lt,nt+Je,lt+He,Ze,xt,Ze+Je,xt+He,W.COLOR_BUFFER_BIT,W.NEAREST):Hi?W.copyTexSubImage3D(Ke,Ge,Ze,xt,$t+Bt,nt,lt,Je,He):W.copyTexSubImage2D(Ke,Ge,Ze,xt,nt,lt,Je,He);Te.bindFramebuffer(W.READ_FRAMEBUFFER,null),Te.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Hi?D.isDataTexture||D.isData3DTexture?W.texSubImage3D(Ke,Ge,Ze,xt,$t,Je,He,qe,at,bn,R.data):q.isCompressedArrayTexture?W.compressedTexSubImage3D(Ke,Ge,Ze,xt,$t,R.width,R.height,qe,at,R.data):W.texSubImage3D(Ke,Ge,Ze,xt,$t,Je,He,qe,at,bn,R):D.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ge,Ze,xt,Je,He,at,bn,R.data):D.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ge,Ze,xt,R.width,R.height,at,R.data):W.texSubImage2D(W.TEXTURE_2D,Ge,Ze,xt,Je,He,at,bn,R);Te.pixelStorei(W.UNPACK_ROW_LENGTH,tn),Te.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Dt),Te.pixelStorei(W.UNPACK_SKIP_PIXELS,Gi),Te.pixelStorei(W.UNPACK_SKIP_ROWS,vn),Te.pixelStorei(W.UNPACK_SKIP_IMAGES,ds),Ge===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&W.generateMipmap(Ke),Te.unbindTexture()},this.initRenderTarget=function(D){tt.get(D).__webglFramebuffer===void 0&&ut.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ut.setTextureCube(D,0):D.isData3DTexture?ut.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ut.setTexture2DArray(D,0):ut.setTexture2D(D,0),Te.unbindTexture()},this.resetState=function(){Z=0,X=0,ce=null,Te.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var Pm=`<mujoco model="panda">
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
`;var ei=Math.SQRT1_2,Lm=[[[0,0,.333],[1,0,0,0]],[[0,0,0],[ei,-ei,0,0]],[[0,-.316,0],[ei,ei,0,0]],[[.0825,0,0],[ei,ei,0,0]],[[-.0825,.384,0],[ei,-ei,0,0]],[[0,0,0],[ei,ei,0,0]],[[.088,0,0],[ei,ei,0,0]]],R0=[[0,0,.107+.103],[.9238795,0,0,-.3826834]],Im=[[-2.8,2.8],[-1.7,1.7],[-2.8,2.8],[-3,-.12],[-2.8,2.8],[.05,3.7],[-2.8,2.8]],es=(r,e)=>[r[0]*e[0]-r[1]*e[1]-r[2]*e[2]-r[3]*e[3],r[0]*e[1]+r[1]*e[0]+r[2]*e[3]-r[3]*e[2],r[0]*e[2]-r[1]*e[3]+r[2]*e[0]+r[3]*e[1],r[0]*e[3]+r[1]*e[2]-r[2]*e[1]+r[3]*e[0]],Oi=(r,e)=>{let[t,n,i,s]=r,a=2*(i*e[2]-s*e[1]),l=2*(s*e[0]-n*e[2]),h=2*(n*e[1]-i*e[0]);return[e[0]+t*a+i*h-s*l,e[1]+t*l+s*a-n*h,e[2]+t*h+n*l-i*a]},C2=(r,e)=>[r[1]*e[2]-r[2]*e[1],r[2]*e[0]-r[0]*e[2],r[0]*e[1]-r[1]*e[0]];function C0(r){let e=[0,0,0],t=[1,0,0,0],n=[],i=[];Lm.forEach(([a,l],h)=>{let u=Oi(t,a);e=[e[0]+u[0],e[1]+u[1],e[2]+u[2]],t=es(t,l),n.push(Oi(t,[0,0,1])),i.push(e),t=es(t,[Math.cos(r[h]/2),0,0,Math.sin(r[h]/2)])});let s=Oi(t,R0[0]);return e=[e[0]+s[0],e[1]+s[1],e[2]+s[2]],t=es(t,R0[1]),{p:e,r:t,axes:n,origins:i}}function Fm(r,e=.04){let t=[0,0,0],n=[1,0,0,0],i=[{p:t,r:n}],s=(a,l)=>{let h=Oi(n,a);t=[t[0]+h[0],t[1]+h[1],t[2]+h[2]],n=es(n,l)};Lm.forEach(([a,l],h)=>{s(a,l),n=es(n,[Math.cos(r[h]/2),0,0,Math.sin(r[h]/2)]),i.push({p:t,r:n})}),s([0,0,.107],R0[1]),i.push({p:t,r:n});for(let a of[1,-1]){let l=Oi(n,[0,a*e,.0584]);i.push({p:t.map((h,u)=>h+l[u]),r:a>0?n:es(n,[0,0,0,1])})}return i}function Lo(r){let e=(r+Math.PI/2)/2;return[0,Math.cos(e),Math.sin(e),0]}function P2(r,e){for(let i=0;i<6;i++){let s=i;for(let a=i+1;a<6;a++)Math.abs(r[a][i])>Math.abs(r[s][i])&&(s=a);[r[i],r[s]]=[r[s],r[i]],[e[i],e[s]]=[e[s],e[i]];for(let a=i+1;a<6;a++){let l=r[a][i]/r[i][i];for(let h=i;h<6;h++)r[a][h]-=l*r[i][h];e[a]-=l*e[i]}}let n=new Array(6);for(let i=5;i>=0;i--){let s=e[i];for(let a=i+1;a<6;a++)s-=r[i][a]*n[a];n[i]=s/r[i][i]}return n}function Fo(r,e,t,n,{damping:i=.02,bias:s=.02,maxStep:a=.05}={}){let{p:l,r:h,axes:u,origins:d}=C0(r),p=[e[0]-l[0],e[1]-l[1],e[2]-l[2]],m=es(t,[h[0],-h[1],-h[2],-h[3]]),_=m[0]<0?-2:2,b=[...p,_*m[1],_*m[2],_*m[3]],M=u.map((N,I)=>[...C2(N,[l[0]-d[I][0],l[1]-d[I][1],l[2]-d[I][2]]),...N]),y=r.map((N,I)=>s*(n[I]-N)),v=b.map((N,I)=>N-M.reduce((S,E,z)=>S+E[I]*y[z],0)),T=Array.from({length:6},(N,I)=>Array.from({length:6},(S,E)=>M.reduce((z,k)=>z+k[I]*k[E],I===E?i*i:0))),P=P2(T,v);return{q:r.map((N,I)=>{let S=y[I]+M[I].reduce((E,z,k)=>E+z*P[k],0);return Math.min(Im[I][1],Math.max(Im[I][0],N+Math.max(-a,Math.min(a,S))))}),posErr:Math.hypot(...p),rotErr:Math.hypot(b[3],b[4],b[5])}}var Vt=.026,_h={x:.57,pitch:.084,heading:Math.PI},Oo={x:.27,y:0,hx:.45,hy:.57,t:.04},Do={rMin:.32,rMax:.74,xMin:.2,xMax:.68,yMax:.5},fi=.002,I2=.13,No=.039,L2=.034,pi={p:[.44,0,.31],yaw:-Math.PI/2},{PI:qn,hypot:Jt,atan2:bh,abs:Un,min:ko,max:ti,cos:ts,sin:ns,sqrt:vh,exp:r3}=Math,P0=r=>r-2*qn*Math.round(r/(2*qn)),is=(r,e,t)=>ko(t,ti(e,r)),Uo=[{n:[0,0,1],up:[-1,0,0]},{n:[1,0,0],up:[0,0,1]},{n:[0,0,-1],up:[1,0,0]},{n:[-1,0,0],up:[0,0,-1]},{n:[0,1,0],up:[-1,0,0]},{n:[0,-1,0],up:[-1,0,0]}];function Dm(r,e){let t=Pm;for(let s=e.length;s<5;s++)t=t.replace(new RegExp(`<body name="block${s}"[\\s\\S]*?</body>`),"");let n=r.MjModel.from_xml_string(t),i=new r.MjData(n);return new I0(r,n,i,e)}var I0=class{constructor(e,t,n,i){Object.assign(this,{mj:e,model:t,data:n,letters:i}),this.n=i.length,this.nbody=t.nbody,this.names=Array.from({length:t.nbody},(s,a)=>t.body(a).name),this.armBody=this.names.indexOf("link0"),this.aq=7*this.n,this.av=6*this.n,this.row=i.map((s,a)=>a),this.settled=i.map(()=>!1),this.task("line"),this.drag=null,this.gaze=null,this.stats={placed:0,lost:0},this.reset()}task(e){let t=this.n-1>>1,n=(i,s)=>[_h.x,(i-(this.n-1)/2)*_h.pitch,Vt*(1+2*s)];if(e==="swap"){let i=this.n-1;[this.row[0],this.row[i]]=[this.row[i],this.row[0]]}this.slots=[],this.under=[],this.build=e==="stack"?[this.row[t],...this.row.filter((i,s)=>s!==t)]:[...this.row],this.build.forEach((i,s)=>{this.slots[i]=e==="stack"?n(t,s):n(s,0),this.under[i]=e==="stack"&&s?this.build[s-1]:null}),this.settled.fill(!1)}reset(e=Math.random){this.mj.mj_resetData(this.model,this.data);let n=[0,-.55,0,-2.45,0,1.9,qn/4];for(let a=0;a<200;a++)n=Fo(n,pi.p,Lo(pi.yaw),this.rest(pi.p,pi.yaw,n)).q;this.q=n,this.qPrev=[...n];let{qpos:i,ctrl:s}=this.data;n.forEach((a,l)=>{i[this.aq+l]=a,s[l]=a}),i[this.aq+7]=i[this.aq+8]=s[7]=No,this.ref={p:[...pi.p],v:[0,0,0],yaw:pi.yaw,w:0},this.scatter(e,!0),this.mj.mj_forward(this.model,this.data),this.read(),this.go("observe")}scatter(e=Math.random,t=!1){let n=[];for(let a=0;a<this.n;a++){let l,h=0;do{let u=.35+.17*e(),d=-.34+.68*e();l=[u,d]}while(h++<300&&(Jt(...l)<.38||n.some(u=>Jt(u[0]-l[0],u[1]-l[1])<.105)||this.slots.some(u=>Jt(u[0]-l[0],u[1]-l[1])<.078)));n.push(l)}let{qpos:i,qvel:s}=this.data;n.forEach((a,l)=>{if(t){let h=(e()-.5)*2*qn;i.set([a[0],a[1],Vt,ts(h/2),0,0,ns(h/2)],7*l),s.fill(0,6*l,6*l+6)}else if(this.held!==l){let d=i[7*l],p=i[7*l+1];s.set([(a[0]-d)/.42,(a[1]-p)/.42,9.81*.42/2+.25*e(),9*(e()-.5),9*(e()-.5),8*(e()-.5)],6*l)}}),this.settled.fill(!1)}rest(e,t,n){let i=bh(e[1],e[0]);return[i,-.4,0,-2.2,0,1.9,n?n[6]:i-t-qn/4]}read(){let{qpos:e,qvel:t,xpos:n,xmat:i}=this.data;this.blocks=this.letters.map((s,a)=>{let l=7*a,h=6*a,u=[e[l+3],e[l+4],e[l+5],e[l+6]],d=0,p=-2;Uo.forEach((_,b)=>{let M=Oi(u,_.n)[2];M>p&&(p=M,d=b)});let m=Oi(u,Uo[d].up);return{i:a,p:[e[l],e[l+1],e[l+2]],quat:u,flat:p,heading:bh(m[1],m[0]),speed:Jt(t[h],t[h+1],t[h+2])+.03*Jt(t[h+3],t[h+4],t[h+5])}}),this.width=e[this.aq+7]+e[this.aq+8],this.tcp=C0(Array.from({length:7},(s,a)=>e[this.aq+a])).p;for(let s of this.build){let a=this.blocks[s],l=this.slots[s],h=this.under[s],u=Jt(a.p[0]-l[0],a.p[1]-l[1]),d=Un(P0(a.heading-_h.heading)),p=this.settled[a.i]?1.6:1;this.settled[a.i]=a.flat>.995&&Un(a.p[2]-l[2])<.004&&(h===null||this.settled[h])&&u<.007*p&&d<.09*p&&this.drag?.block!==a.i&&this.held!==a.i}}get done(){return this.settled.every(Boolean)}reachable(e){let t=Jt(e[0],e[1]);return e[2]>0&&t>Do.rMin&&t<Do.rMax&&e[0]>Do.xMin&&e[0]<Do.xMax&&Un(e[1])<Do.yMax}grasps(e,t,n){let i=[];for(let s=0;s<4;s++){let a=this.unwind(e.heading+s*qn/2,e.p),l=this.unwind(n+s*qn/2,t);if(a===null||l===null)continue;let h=0;for(let u of this.blocks)if(u.i!==e.i)for(let d of[-1,1]){let p=e.p[0]+d*.049*ts(a),m=e.p[1]+d*.049*ns(a),_=ts(-u.heading),b=ns(-u.heading),M=p-u.p[0],y=m-u.p[1],v=Jt(ti(0,Un(_*M-b*y)-Vt),ti(0,Un(b*M+_*y)-Vt));v<.015&&u.p[2]>e.p[2]-Vt&&(h+=.015-v)}for(let u of this.blocks)if(u.i!==e.i&&u.p[2]+Vt>e.p[2]+.04){let d=u.p[0]-e.p[0],p=u.p[1]-e.p[1],m=ts(a),_=ns(a);Jt(d,p)>1.2*Vt&&(h+=is(1.25*Vt-Jt(ti(0,Un(m*d+_*p)-.102),ti(0,Un(m*p-_*d)-.034)),0,.015))}i.push({yaw:a,place:l,hit:h,cost:Un(a-this.ref.yaw)+.5*Un(l-a)+400*h})}return i.sort((s,a)=>s.cost-a.cost)}unwind(e,t){let n=bh(t[1],t[0])-qn/4,i=P0(n-e);return Un(i)<2.65?n-i:null}plan(){let e=this.blocks.filter(s=>!this.settled[s.i]&&this.drag?.block!==s.i&&this.reachable(s.p)&&!this.blocks.some(a=>a.i!==s.i&&a.p[2]>s.p[2]+Vt&&Jt(a.p[0]-s.p[0],a.p[1]-s.p[1])<1.7*Vt)),t=(s,a)=>Jt(s[0]-a[0],s[1]-a[1])<.062,n=(s,a)=>this.blocks.some(l=>l.i!==a&&t(l.p,s)&&l.p[2]>s[2]-Vt),i=[];for(let s of e){let a=this.slots[s.i],l=this.under[s.i],h=n(a,s.i)||l!==null&&!this.settled[l],u=a,d=_h.heading;if(h&&(!(this.slots.some(_=>t(s.p,_))||this.blocks.some(_=>_.i!==s.i&&t(s.p,_.p)&&s.p[2]>_.p[2]+Vt))||(u=this.parking(s.i),d=s.heading,!u)))continue;let p=this.grasps(s,u,d)[0];p&&i.push({block:s.i,slot:u,parked:h,...p,score:this.build.indexOf(s.i)+(h?20:0)+900*p.hit+6*(this.skip?.[s.i]??0)})}return i.sort((s,a)=>s.score-a.score)[0]}parking(e){for(let t=0;t<60;t++){let n=[.4+.02*(t%5),(t%2*2-1)*(.05+.01*t),Vt];if(this.blocks.every(i=>i.i===e||Jt(i.p[0]-n[0],i.p[1]-n[1])>.11))return n}return null}go(e){this.state=e,this.t=0}drop(){this.held=null,this.grip=No}lose(){this.stats.lost++,this.skip??={},this.drop(),this.go("recover")}funnel(e,t,n,i=9){let s=Jt(e[0]-this.ref.p[0],e[1]-this.ref.p[1]),a=Un(n-this.ref.yaw),l=is(i*ti(0,s-.004)+.5*ti(0,a-.04),0,ti(this.clearance-t,0));return this.goal={p:[e[0],e[1],t+l],yaw:n},Jt(e[0]-this.tcp[0],e[1]-this.tcp[1],t-this.tcp[2])+.02*a}think(){this.t+=fi;let e=this.job,t=e&&this.blocks[e.block],n=this.drag?.block,i=ti(0,...this.blocks.filter(s=>s.i!==this.held&&s.i!==e?.block).map(s=>s.i===n?0:s.p[2]+Vt));switch(this.clearance=is(i+.085+(this.held==null?0:.02),I2,.34),this.speed=1,this.state){case"observe":{this.held=null,this.grip=No;let s=this.t>.15&&this.plan();if(s)return this.job=s,this.go("reach");this.job=null;let a=n!=null?this.blocks[n].p:null;if(a){let l=Jt(a[0],a[1])||1,h=is(l,.36,.62)/l;this.goal={p:[a[0]*h,a[1]*h,ti(.3,a[2]+.16)],yaw:this.unwind(bh(a[1],a[0])-qn/2,a)??pi.yaw},this.speed=.8}else{let l=this.gaze??[0,0];this.goal={p:[pi.p[0]+.03*l[1],pi.p[1]+.12*l[0],pi.p[2]+.02*l[1]],yaw:pi.yaw+.25*l[0]},this.speed=.45}return}case"reach":{if(n===e.block||!this.reachable(t.p)||this.settled[e.block])return this.go("observe");let s=this.unwind(t.heading+qn/2*Math.round((e.yaw-t.heading)/(qn/2)),t.p);if(s===null||Un(s-e.yaw)>.5)return this.go("observe");e.yaw=s;let a=t.speed<.04,l=a?is(t.p[2],Vt-.002,.3):this.clearance,h=this.funnel(t.p,l,s);return this.grip=No,a&&h<.004?this.go("grasp"):this.t>6?((this.skip??={})[e.block]=(this.skip[e.block]??0)+1,this.go("observe")):void 0}case"grasp":{if(this.grip=0,n===e.block)return this.lose();if(this.t<.16)return;if(this.width<2*Vt-.012)return this.lose();if(this.t>.24){this.held=e.block,this.settled[e.block]=!1;let s=ts(this.ref.yaw),a=ns(this.ref.yaw),l=t.p[0]-this.tcp[0],h=t.p[1]-this.tcp[1];return e.off=[s*l+a*h,-a*l+s*h,t.p[2]-this.tcp[2]],e.twist=P0(t.heading-(e.yaw-qn/2*Math.round((e.yaw-t.heading)/(qn/2)))),this.stuck=this.near=0,this.go("carry")}return}case"carry":{{let b=ts(this.ref.yaw),M=ns(this.ref.yaw),y=t.p[0]-this.tcp[0],v=t.p[1]-this.tcp[1],T=.03;e.off=[b*y+M*v,-M*y+b*v,t.p[2]-this.tcp[2]].map((P,A)=>e.off[A]+T*(P-e.off[A]))}let s=ts(e.place),a=ns(e.place),[l,h]=e.off,u=[e.slot[0]-(s*l-a*h),e.slot[1]-(a*l+s*h)],d=Jt(t.p[0]-this.tcp[0],t.p[1]-this.tcp[1],t.p[2]-this.tcp[2]);if(this.stuck=n===e.block&&this.pull>1.6?this.stuck+fi:0,this.stuck>.06||d>.03||this.width<2*Vt-.012)return this.lose();if(!e.parked&&this.blocks.some(b=>b.i!==e.block&&b.p[2]>e.slot[2]-Vt&&Jt(b.p[0]-e.slot[0],b.p[1]-e.slot[1])<.05)&&Jt(u[0]-this.tcp[0],u[1]-this.tcp[1])<.12){let b=this.parking(e.block);b&&(e.slot=b,e.parked=!0)}if(this.t<.18){this.goal={p:[this.ref.p[0],this.ref.p[1],this.clearance],yaw:this.ref.yaw};return}let p=e.slot[2]-e.off[2]+8e-4,m=this.funnel(u,p,e.place-e.twist,7);this.grip=0;let _=Jt(t.p[0]-e.slot[0],t.p[1]-e.slot[1]);return this.near=t.p[2]<e.slot[2]+.0025&&m<.006?this.near+fi:0,this.near>0&&(_<8e-4||this.near>.35)?(this.stats.placed++,this.go("release")):this.t>8?this.lose():void 0}case"release":return this.grip=L2,this.t<.14?void 0:(this.held=null,this.skip&&(this.skip[e.block]=0),this.goal={p:[this.ref.p[0],this.ref.p[1],ti(this.clearance,e.slot[2]+.1)],yaw:this.ref.yaw},this.tcp[2]>e.slot[2]+.059?this.go("observe"):void 0);case"recover":if(this.grip=No,this.goal={p:[this.ref.p[0],this.ref.p[1],ti(this.clearance,.2)],yaw:this.ref.yaw},this.t>.45)return this.go("observe")}}track(){let{ref:e,goal:t}=this,n=.95*this.speed,i=4.2*this.speed,s=t.p.map((b,M)=>b-e.p[M]),a=Jt(...s),l=ko(n,vh(2*.55*i*a),11*a),u=s.map(b=>a>1e-9?b/a*l:0).map((b,M)=>b-e.v[M]),d=Jt(...u),p=d>i*fi?i*fi/d:1;e.v=e.v.map((b,M)=>b+p*u[M]),e.p=e.p.map((b,M)=>b+fi*e.v[M]);let m=t.yaw-e.yaw,_=is(Math.sign(m)*ko(vh(14*Un(m)),11*Un(m)),-3.4,3.4);e.w+=is(_-e.w,-14*fi,14*fi),e.yaw+=fi*e.w,this.qPrev=this.q,this.q=Fo(this.q,e.p,Lo(e.yaw),this.rest(e.p,e.yaw,this.q),{bias:.012,maxStep:.006}).q}push(){let{data:e,drag:t}=this,{xfrc_applied:n,qvel:i,qpos:s}=e;n.fill(0),this.pull=0;let a=t?.body!=null?.12:1;if(a!==this.soft){let{actuator_gainprm:l,actuator_biasprm:h}=this.model;this.gains??={g:l.slice(),b:h.slice(),n:l.length/this.model.nu,m:h.length/this.model.nu};let u=this.gains;for(let d=0;d<7;d++)l[d*u.n]=u.g[d*u.n]*a,h[d*u.m+1]=u.b[d*u.m+1]*a,h[d*u.m+2]=u.b[d*u.m+2]*vh(a);this.soft=a,this.softKv=vh(a)/a}if(t)if(t.block!=null){let l=t.block,h=7*l,u=6*l,d=.07,p=6*(this.names.indexOf("block0")+l),m=this.held===l,_=[0,1,2].map(y=>d*(420*(t.target[y]-s[h+y])-38*i[u+y])+(y===2?d*9.81:0)),b=Jt(..._),M=ko(1,9/b);if(_.forEach((y,v)=>{n[p+v]=y*M}),this.pull=m?b:0,!m){let y=this.blocks[l],v=y.quat,T=[0,0,1],P=-2;for(let N of Uo){let I=Oi(v,N.n);I[2]>P&&(P=I[2],T=I)}let A=Oi(v,[i[u+3],i[u+4],i[u+5]]);n[p+3]=.012*T[1]-4e-4*A[0],n[p+4]=-.012*T[0]-4e-4*A[1],n[p+5]=-4e-4*A[2]}}else{let l=3*t.body,h=e.xpos,u=t.local,d=e.xmat,p=9*t.body,m=e.xipos,_=[0,1,2].map(A=>h[l+A]+d[p+3*A]*u[0]+d[p+3*A+1]*u[1]+d[p+3*A+2]*u[2]),b=_.map((A,N)=>260*(t.target[N]-A)),M=Jt(...b),y=ko(1,55/(M||1)),v=b.map(A=>A*y),T=_.map((A,N)=>A-m[l+N]),P=6*t.body;n.set([...v,T[1]*v[2]-T[2]*v[1],T[2]*v[0]-T[0]*v[2],T[0]*v[1]-T[1]*v[0]],P),t.point=_}}rescue(){let{qpos:e,qvel:t}=this.data;this.away??=this.letters.map(()=>0),this.blocks.forEach((n,i)=>{let s=this.drag?.block!==i&&this.held!==i&&!this.reachable(n.p);if(this.away[i]=s?this.away[i]+fi:0,this.away[i]>1.6||n.p[2]<-.9){let a=this.parking(i)??[.45,0];e.set([a[0],a[1],.3,1,0,0,0],7*i),t.fill(0,6*i,6*i+6),this.away[i]=0,this.respawned=i}})}step(){this.read(),this.rescue(),this.drag?.body==null&&(this.think(),this.track()),this.push();let{ctrl:e}=this.data,t=[200,200,150,150,40,40,20],n=[2400,2400,1800,1800,900,900,500];for(let i=0;i<7;i++)e[i]=this.q[i]+(this.drag?.body==null?t[i]/n[i]*(this.q[i]-this.qPrev[i])/fi:0);e[7]=this.grip,this.mj.mj_step(this.model,this.data)}};function km(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},l=r[0].morphTargetsRelative,h=new on;h.morphTargetsRelative=l;let u=0;for(let d=0;d<r.length;++d){let p=r[d],m=0,_=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let b in p.attributes){if(!n.has(b))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+b+'" attribute exists among all geometries, or in none of them.'),null;s[b]===void 0&&(s[b]=[]),s[b].push(p.attributes[b]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(l!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let b in p.morphAttributes){if(!i.has(b))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[b].length!==r[0].morphAttributes[b].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+b+'" morph attribute.'),null;a[b]===void 0&&(a[b]=[]),a[b].push(p.morphAttributes[b]),_++}if(_!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let b;if(t)b=p.index.count;else if(p.attributes.position!==void 0)b=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;h.addGroup(u,b,d),u+=b}}if(t){let d=0,p=[];for(let m=0;m<r.length;++m){let _=r[m].index;for(let b=0;b<_.count;++b)p.push(_.getX(b)+d);d+=r[m].attributes.position.count}h.setIndex(p)}for(let d in s){let p=Nm(s[d]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;h.setAttribute(d,p)}for(let d in a){let p=a[d][0].length;if(p!==0){h.morphAttributes=h.morphAttributes||{},h.morphAttributes[d]=[];for(let m=0;m<p;++m){let _=[];for(let M=0;M<a[d].length;++M)_.push(a[d][M][m]);let b=Nm(_);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;h.morphAttributes[d].push(b)}}}return h}function Nm(r){let e,t,n,i=-1,s=0;for(let u=0;u<r.length;++u){let d=r[u];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=d.isInterleavedBufferAttribute?An:d.gpuType;if(i===-1&&(i=p),i!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*t}let a=new e(s),l=new xn(a,t,n),h=0;for(let u=0;u<r.length;++u){let d=r[u];if(d.isInterleavedBufferAttribute){let p=h/t;for(let m=0,_=d.count;m<_;m++)for(let b=0;b<t;b++){let M=d.getComponent(m,b);l.setComponent(m+p,b,M)}}else a.set(d.array,h);h+=d.count*t}return i!==void 0&&(l.gpuType=i),l}var F2=new Float64Array(1),o3=new Int32Array(F2.buffer);function L0(r,e){if(e===n0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===ia||e===Ao){let t=r.getIndex();if(t===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)s.push(l);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===ia)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function Um(r){let e=new Map,t=new Map,n=r.clone();return Om(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),l=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=l.map(function(h){return t.get(h)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Om(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Om(r.children[n],e.children[n],t)}var ha=class extends Ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new B0(t)}),this.register(function(t){return new z0(t)}),this.register(function(t){return new G0(t)}),this.register(function(t){return new Y0(t)}),this.register(function(t){return new J0(t)}),this.register(function(t){return new Z0(t)}),this.register(function(t){return new V0(t)}),this.register(function(t){return new W0(t)}),this.register(function(t){return new q0(t)}),this.register(function(t){return new j0(t)}),this.register(function(t){return new O0(t)}),this.register(function(t){return new X0(t)}),this.register(function(t){return new H0(t)}),this.register(function(t){return new $0(t)}),this.register(function(t){return new K0(t)}),this.register(function(t){return new k0(t)}),this.register(function(t){return new yh(t,Tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new yh(t,Tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Q0(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let u=sr.extractUrlBase(e);a=sr.resolveURL(u,this.path)}else a=sr.extractUrlBase(e);this.manager.itemStart(e);let l=function(u){i?i(u):console.error(u),s.manager.itemError(e),s.manager.itemEnd(e)},h=new $s(this.manager);h.setPriority(this.priority),h.setCache(this.cache),h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(e,function(u){try{s.parse(u,a,function(d){t(d),s.manager.itemEnd(e)},l)}catch(d){l(d)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},l={},h=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(h.decode(new Uint8Array(e,0,4))===Vm){try{a[Tt.KHR_BINARY_GLTF]=new ed(e)}catch(p){i&&i(p);return}s=JSON.parse(a[Tt.KHR_BINARY_GLTF].content)}else s=JSON.parse(h.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new od(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let p=this.pluginCallbacks[d](u);p.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[p.name]=p,a[p.name]=!0}if(s.extensionsUsed)for(let d=0;d<s.extensionsUsed.length;++d){let p=s.extensionsUsed[d],m=s.extensionsRequired||[];switch(p){case Tt.KHR_MATERIALS_UNLIT:a[p]=new U0;break;case Tt.KHR_DRACO_MESH_COMPRESSION:a[p]=new td(s,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:a[p]=new nd;break;case Tt.KHR_MESH_QUANTIZATION:a[p]=new id;break;default:m.indexOf(p)>=0&&l[p]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}u.setExtensions(a),u.setPlugins(l),u.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function D2(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function Qt(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},k0=class{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,h=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],u,d=new rt(16777215);h.color!==void 0&&d.setRGB(h.color[0],h.color[1],h.color[2],In);let p=h.range!==void 0?h.range:0;switch(h.type){case"directional":u=new rr(d),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new go(d),u.distance=p;break;case"spot":u=new mo(d),u.distance=p,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,u.angle=h.spot.outerConeAngle,u.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return u.position.set(0,0,0),Bi(u,h),h.intensity!==void 0&&(u.intensity=h.intensity),u.name=t.createUniqueName(h.name||"light_"+e),i=Promise.resolve(u),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],l=(s.extensions&&s.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(h){return n._getNodeRef(t.cache,l,h)})}},U0=class{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return pn}extendParams(e,t,n){let i=[];e.color=new rt(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],In),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Yt))}return Promise.all(i)}},O0=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},B0=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(s,s)}return Promise.all(i)}},z0=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},G0=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},H0=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},V0=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new rt(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],In)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Yt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},W0=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},q0=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new rt().setRGB(s[0],s[1],s[2],In),Promise.all(i)}},j0=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},X0=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new rt().setRGB(s[0],s[1],s[2],In),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Yt)),Promise.all(i)}},K0=class{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},$0=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Y0=class{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},J0=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],l=i.images[a.source],h=n.textureLoader;if(l.uri){let u=n.options.manager.getHandler(l.uri);u!==null&&(h=u)}return n.loadTextureImage(e,a.source,h)}},Z0=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],l=i.images[a.source],h=n.textureLoader;if(l.uri){let u=n.options.manager.getHandler(l.uri);u!==null&&(h=u)}return n.loadTextureImage(e,a.source,h)}},yh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(l){let h=i.byteOffset||0,u=i.byteLength||0,d=i.count,p=i.byteStride,m=new Uint8Array(l,h,u);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,p,m,i.mode,i.filter).then(function(_){return _.buffer}):a.ready.then(function(){let _=new ArrayBuffer(d*p);return a.decodeGltfBuffer(new Uint8Array(_),d,p,m,i.mode,i.filter),_})})}else return null}},Q0=class{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let u of i.primitives)if(u.mode!==ni.TRIANGLES&&u.mode!==ni.TRIANGLE_STRIP&&u.mode!==ni.TRIANGLE_FAN&&u.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],h={};for(let u in a)l.push(this.parser.getDependency("accessor",a[u]).then(d=>(h[u]=d,h[u])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(u=>{let d=u.pop(),p=d.isGroup?d.children:[d],m=u[0].count,_=[];for(let b of p){let M=new dt,y=new H,v=new Gn,T=new H(1,1,1),P=new Wa(b.geometry,b.material,m);for(let N=0;N<m;N++)h.TRANSLATION&&y.fromBufferAttribute(h.TRANSLATION,N),h.ROTATION&&v.fromBufferAttribute(h.ROTATION,N),h.SCALE&&T.fromBufferAttribute(h.SCALE,N),P.setMatrixAt(N,M.compose(y,v,T));let A=null;for(let N in h)if(N==="_COLOR_0"){let I=h[N];P.instanceColor=new Ji(I.array,I.itemSize,I.normalized)}else if(N!=="TRANSLATION"&&N!=="ROTATION"&&N!=="SCALE"){if(A===null){let S=P.geometry;A=new on,A.name=S.name;for(let E in S.attributes)A.setAttribute(E,S.attributes[E]);for(let E in S.morphAttributes)A.morphAttributes[E]=S.morphAttributes[E];S.index!==null&&A.setIndex(S.index),A.morphTargetsRelative=S.morphTargetsRelative;for(let E of S.groups)A.addGroup(E.start,E.count,E.materialIndex);S.boundingBox!==null&&(A.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(A.boundingSphere=S.boundingSphere.clone()),A.drawRange.start=S.drawRange.start,A.drawRange.count=S.drawRange.count,A.userData=Object.assign({},S.userData),P.geometry=A}let I=h[N];A.setAttribute(N,new Ji(I.array,I.itemSize,I.normalized))}an.prototype.copy.call(P,b),this.parser.assignFinalMaterial(P),_.push(P)}return d.isGroup?(d.clear(),d.add(..._),d):_[0]}))}},Vm="glTF",Bo=12,Bm={JSON:1313821514,BIN:5130562},ed=class{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Bo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Bo,s=new DataView(e,Bo),a=0;for(;a<i;){let l=s.getUint32(a,!0);a+=4;let h=s.getUint32(a,!0);if(a+=4,h===Bm.JSON){let u=new Uint8Array(e,Bo+a,l);this.content=n.decode(u)}else if(h===Bm.BIN){let u=Bo+a;this.body=e.slice(u,u+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},td=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},h={},u={};for(let d in a){let p=sd[d]||d.toLowerCase();l[p]=a[d]}for(let d in e.attributes){let p=sd[d]||d.toLowerCase();if(a[d]!==void 0){let m=n.accessors[e.attributes[d]],_=la[m.componentType];u[p]=_.name,h[p]=m.normalized===!0}}return t.getDependency("bufferView",s).then(function(d){return new Promise(function(p,m){i.decodeDracoFile(d,function(_){for(let b in _.attributes){let M=_.attributes[b],y=h[b];y!==void 0&&(M.normalized=y)}p(_)},l,u,In,m)})})}},nd=class{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},id=class{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}},xh=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=l*2,u=l*3,d=i-t,p=(n-t)/d,m=p*p,_=m*p,b=e*u,M=b-u,y=-2*_+3*m,v=_-m,T=1-y,P=v-m+p;for(let A=0;A!==l;A++){let N=a[M+A+l],I=a[M+A+h]*d,S=a[b+A+l],E=a[b+A]*d;s[A]=T*N+P*I+y*S+v*E}return s}},N2=new Gn,rd=class extends xh{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return N2.fromArray(s).normalize().toArray(s),s}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},la={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zm={9728:Kt,9729:dn,9984:ta,9985:wl,9986:yo,9987:Di},Gm={33071:$n,33648:Cs,10497:br},F0={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Er={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},k2={CUBICSPLINE:void 0,LINEAR:Hr,STEP:Gr},D0={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function U2(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new mn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Li})),r.DefaultMaterial}function rs(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function O2(r,e,t){let n=!1,i=!1,s=!1;for(let u=0,d=e.length;u<d;u++){let p=e[u];if(p.POSITION!==void 0&&(n=!0),p.NORMAL!==void 0&&(i=!0),p.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],l=[],h=[];for(let u=0,d=e.length;u<d;u++){let p=e[u];if(n){let m=p.POSITION!==void 0?t.getDependency("accessor",p.POSITION):r.attributes.position;a.push(m)}if(i){let m=p.NORMAL!==void 0?t.getDependency("accessor",p.NORMAL):r.attributes.normal;l.push(m)}if(s){let m=p.COLOR_0!==void 0?t.getDependency("accessor",p.COLOR_0):r.attributes.color;h.push(m)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],m=u[2];return n&&(r.morphAttributes.position=d),i&&(r.morphAttributes.normal=p),s&&(r.morphAttributes.color=m),r.morphTargetsRelative=!0,r})}function B2(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function z2(r){let e,t=r.extensions&&r.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+N0(t.attributes):e=r.indices+":"+N0(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+N0(r.targets[n]);return e}function N0(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function ad(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function G2(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var H2=new dt,od=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new D2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let h=l.match(/Version\/(\d+)/);i=n&&h?parseInt(h[1],10):-1,s=l.indexOf("Firefox")>-1,a=s?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?(this.textureLoader=new fo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new _o(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $s(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return rs(s,l,i),Bi(l,i),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(l)})).then(function(){for(let h of l.scenes)h.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let l=0,h=a.length;l<h;l++)e[a[l]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,l)=>{let h=this.associations.get(a);h!=null&&this.associations.set(l,h);for(let[u,d]of a.children.entries())s(d,l.children[u])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(sr.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=F0[i.type],l=la[i.componentType],h=i.normalized===!0,u=new l(i.count*a);return Promise.resolve(new xn(u,a,h))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let l=a[0],h=F0[i.type],u=la[i.componentType],d=u.BYTES_PER_ELEMENT,p=d*h,m=i.byteOffset||0,_=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,b=i.normalized===!0,M,y;if(_&&_!==p){let v=Math.floor(m/_),T="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+v+":"+i.count,P=t.cache.get(T);P||(M=new u(l,v*_,i.count*_/d),P=new Os(M,_/d),t.cache.add(T,P)),y=new Bs(P,h,m%_/d,b)}else l===null?M=new u(i.count*h):M=new u(l,m,i.count*h),y=new xn(M,h,b);if(i.sparse!==void 0){let v=F0.SCALAR,T=la[i.sparse.indices.componentType],P=i.sparse.indices.byteOffset||0,A=i.sparse.values.byteOffset||0,N=new T(a[1],P,i.sparse.count*v),I=new u(a[2],A,i.sparse.count*h);l!==null&&(y=new xn(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let S=0,E=N.length;S<E;S++){let z=N[S];if(y.setX(z,I[S*h]),h>=2&&y.setY(z,I[S*h+1]),h>=3&&y.setZ(z,I[S*h+2]),h>=4&&y.setW(z,I[S*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=b}return y})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],l=this.textureLoader;if(a.uri){let h=n.manager.getHandler(a.uri);h!==null&&(l=h)}return this.loadTextureImage(e,s,l)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],l=s.images[t],h=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[h])return this.textureCache[h];let u=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||l.name||"",d.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(d.name=l.uri);let m=(s.samplers||{})[a.sampler]||{};return d.magFilter=zm[m.magFilter]||dn,d.minFilter=zm[m.minFilter]||Di,d.wrapS=Gm[m.wrapS]||br,d.wrapT=Gm[m.wrapT]||br,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Kt&&d.minFilter!==dn,i.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[h]=u,u}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(m=>m.clone());let a=i.images[e],l=self.URL||self.webkitURL,h=a.uri||"",u=!1,d;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)d=n.getDependency("bufferView",a.bufferView).then(function(m){return new Promise(function(_,b){t.parse(m,_,b)})});else{if(a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(m){u=!0;let _=new Blob([m],{type:a.mimeType});return h=l.createObjectURL(_),h});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");d=Promise.resolve(h).then(function(m){return new Promise(function(_,b){let M=_;t.isImageBitmapLoader===!0&&(M=function(y){let v=new fn(y);v.needsUpdate=!0,_(v)}),t.load(sr.resolveURL(m,s.path),M,void 0,b)})})}let p=d.then(function(m){return u===!0&&l.revokeObjectURL(h),Bi(m,a),m.userData.mimeType=a.mimeType||G2(a.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),m});return this.sourceCache[e]=p,p}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Tt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let h=s.associations.get(a);a=s.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),s.associations.set(a,h)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,h=this.cache.get(l);h||(h=new Vs,Ln.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(l,h)),n=h}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,h=this.cache.get(l);h||(h=new Hs,Ln.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(l,h)),n=h}if(i||s||a){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),s&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let h=this.cache.get(l);h||(h=n.clone(),s&&(h.vertexColors=!0),a&&(h.flatShading=!0),i&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(l,h),this.associations.set(h,this.associations.get(n))),n=h}e.material=n}getMaterialType(){return mn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,l={},h=s.extensions||{},u=[];if(h[Tt.KHR_MATERIALS_UNLIT]){let p=i[Tt.KHR_MATERIALS_UNLIT];a=p.getMaterialType(),u.push(p.extendParams(l,s,t))}else{let p=s.pbrMetallicRoughness||{};if(l.color=new rt(1,1,1),l.opacity=1,Array.isArray(p.baseColorFactor)){let m=p.baseColorFactor;l.color.setRGB(m[0],m[1],m[2],In),l.opacity=m[3]}p.baseColorTexture!==void 0&&u.push(t.assignTexture(l,"map",p.baseColorTexture,Yt)),l.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,l.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(l,"metalnessMap",p.metallicRoughnessTexture)),u.push(t.assignTexture(l,"roughnessMap",p.metallicRoughnessTexture))),a=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(e,l)})))}s.doubleSided===!0&&(l.side=Zn);let d=s.alphaMode||D0.OPAQUE;if(d===D0.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,d===D0.MASK&&(l.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==pn&&(u.push(t.assignTexture(l,"normalMap",s.normalTexture)),l.normalScale=new Le(1,1),s.normalTexture.scale!==void 0)){let p=s.normalTexture.scale;l.normalScale.set(p,p)}if(s.occlusionTexture!==void 0&&a!==pn&&(u.push(t.assignTexture(l,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==pn){let p=s.emissiveFactor;l.emissive=new rt().setRGB(p[0],p[1],p[2],In)}return s.emissiveTexture!==void 0&&a!==pn&&u.push(t.assignTexture(l,"emissiveMap",s.emissiveTexture,Yt)),Promise.all(u).then(function(){let p=new a(l);return s.name&&(p.name=s.name),Bi(p,s),t.associations.set(p,{materials:e}),s.extensions&&rs(i,p,s),p})}createUniqueName(e){let t=Xt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(l){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(h){return Hm(h,l,t)})}let a=[];for(let l=0,h=e.length;l<h;l++){let u=e[l],d=z2(u),p=i[d];if(p)a.push(p.promise);else{let m;u.extensions&&u.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?m=s(u):m=Hm(new on,u,t),u.mode===ni.TRIANGLE_STRIP?m=m.then(_=>L0(_,Ao)):u.mode===ni.TRIANGLE_FAN&&(m=m.then(_=>L0(_,ia))),i[d]={primitive:u,promise:m},a.push(m)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,l=[];for(let h=0,u=a.length;h<u;h++){let d=a[h].material===void 0?U2(this.cache):this.getDependency("material",a[h].material);l.push(d)}return l.push(t.loadGeometries(a)),Promise.all(l).then(async function(h){let u=h.slice(0,h.length-1),d=h[h.length-1],p=[];for(let _=0,b=d.length;_<b;_++){let M=d[_],y=a[_],v,T=u[_];if(y.mode===ni.TRIANGLES||y.mode===ni.TRIANGLE_STRIP||y.mode===ni.TRIANGLE_FAN||y.mode===void 0){let P=s.isSkinnedMesh===!0,A=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");P&&A===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),v=P&&A?new Ha(M,T):new Ft(M,T),v.isSkinnedMesh===!0&&v.normalizeSkinWeights()}else if(y.mode===ni.LINES)v=new qa(M,T);else if(y.mode===ni.LINE_STRIP)v=new Wr(M,T);else if(y.mode===ni.LINE_LOOP)v=new ja(M,T);else if(y.mode===ni.POINTS)v=new Xa(M,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(v.geometry.morphAttributes).length>0&&B2(v,s),v.name=t.createUniqueName(s.name||"mesh_"+e),Bi(v,s),y.extensions&&rs(i,v,y),t.assignFinalMaterial(v),p.push(v)}for(let _=0,b=p.length;_<b;_++)t.associations.set(p[_],{meshes:e,primitives:_});if(p.length===1)return s.extensions&&rs(i,p[0],s),p[0];let m=new un;s.extensions&&rs(i,m,s),t.associations.set(m,{meshes:e});for(let _=0,b=p.length;_<b;_++)m.add(p[_]);return m})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(hh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Xr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,l=[],h=[];for(let u=0,d=a.length;u<d;u++){let p=a[u];if(p){l.push(p);let m=new dt;s!==null&&m.fromArray(s.array,u*16),h.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new Va(l,h)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],l=[],h=[],u=[],d=[];for(let p=0,m=i.channels.length;p<m;p++){let _=i.channels[p],b=i.samplers[_.sampler],M=_.target,y=M.node,v=i.parameters!==void 0?i.parameters[b.input]:b.input,T=i.parameters!==void 0?i.parameters[b.output]:b.output;M.node!==void 0&&(a.push(this.getDependency("node",y)),l.push(this.getDependency("accessor",v)),h.push(this.getDependency("accessor",T)),u.push(b),d.push(M))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(h),Promise.all(u),Promise.all(d)]).then(function(p){let m=p[0],_=p[1],b=p[2],M=p[3],y=p[4],v=[];for(let P=0,A=m.length;P<A;P++){let N=m[P],I=_[P],S=b[P],E=M[P],z=y[P];if(N===void 0)continue;N.updateMatrix&&N.updateMatrix();let k=n._createAnimationTracks(N,I,S,E,z);if(k)for(let V=0;V<k.length;V++)v.push(k[V])}let T=new uo(s,void 0,v);return Bi(T,i),T})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let h=0,u=i.weights.length;h<u;h++)l.morphTargetInfluences[h]=i.weights[h]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],l=i.children||[];for(let u=0,d=l.length;u<d;u++)a.push(n.getDependency("node",l[u]));let h=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),h]).then(function(u){let d=u[0],p=u[1],m=u[2];m!==null&&d.traverse(function(_){_.isSkinnedMesh&&_.bind(m,H2)});for(let _=0,b=p.length;_<b;_++)d.add(p[_]);if(d.userData.pivot!==void 0&&p.length>0){let _=d.userData.pivot,b=p[0];d.pivot=new H().fromArray(_),d.position.x-=_[0],d.position.y-=_[1],d.position.z-=_[2],b.position.set(0,0,0),delete d.userData.pivot}return d})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",l=[],h=i._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(e)});return h&&l.push(h),s.camera!==void 0&&l.push(i.getDependency("camera",s.camera).then(function(u){return i._getNodeRef(i.cameraCache,s.camera,u)})),i._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(e)}).forEach(function(u){l.push(u)}),this.nodeCache[e]=Promise.all(l).then(function(u){let d;if(s.isBone===!0?d=new zs:u.length>1?d=new un:u.length===1?d=u[0]:d=new an,d!==u[0])for(let p=0,m=u.length;p<m;p++)d.add(u[p]);if(s.name&&(d.userData.name=s.name,d.name=a),Bi(d,s),s.extensions&&rs(n,d,s),s.matrix!==void 0){let p=new dt;p.fromArray(s.matrix),d.applyMatrix4(p)}else s.translation!==void 0&&d.position.fromArray(s.translation),s.rotation!==void 0&&d.quaternion.fromArray(s.rotation),s.scale!==void 0&&d.scale.fromArray(s.scale);if(!i.associations.has(d))i.associations.set(d,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let p=i.associations.get(d);i.associations.set(d,{...p})}return i.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new un;n.name&&(s.name=i.createUniqueName(n.name)),Bi(s,n),n.extensions&&rs(t,s,n);let a=n.nodes||[],l=[];for(let h=0,u=a.length;h<u;h++)l.push(i.getDependency("node",a[h]));return Promise.all(l).then(function(h){for(let d=0,p=h.length;d<p;d++){let m=h[d];m.parent!==null?s.add(Um(m)):s.add(m)}let u=d=>{let p=new Map;for(let[m,_]of i.associations)(m instanceof Ln||m instanceof fn)&&p.set(m,_);return d.traverse(m=>{let _=i.associations.get(m);_!=null&&p.set(m,_)}),p};return i.associations=u(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],l=e.name?e.name:e.uuid,h=[];function u(_){_.morphTargetInfluences&&h.push(_.name?_.name:_.uuid)}Er[s.path]===Er.weights?(u(e),e.isGroup&&e.children.forEach(u)):h.push(l);let d;switch(Er[s.path]){case Er.weights:d=tr;break;case Er.rotation:d=nr;break;case Er.translation:case Er.scale:d=Sr;break;default:n.itemSize===1?d=tr:d=Sr;break}let p=i.interpolation!==void 0?k2[i.interpolation]:Hr,m=this._getArrayFromAccessor(n);for(let _=0,b=h.length;_<b;_++){let M=new d(h[_]+"."+Er[s.path],t.array,m,p);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),a.push(M)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ad(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof nr?rd:xh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function V2(r,e,t){let n=e.attributes,i=new Vn;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],h=l.min,u=l.max;if(h!==void 0&&u!==void 0){if(i.set(new H(h[0],h[1],h[2]),new H(u[0],u[1],u[2])),l.normalized){let d=ad(la[l.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let l=new H,h=new H;for(let u=0,d=s.length;u<d;u++){let p=s[u];if(p.POSITION!==void 0){let m=t.json.accessors[p.POSITION],_=m.min,b=m.max;if(_!==void 0&&b!==void 0){if(h.setX(Math.max(Math.abs(_[0]),Math.abs(b[0]))),h.setY(Math.max(Math.abs(_[1]),Math.abs(b[1]))),h.setZ(Math.max(Math.abs(_[2]),Math.abs(b[2]))),m.normalized){let M=ad(la[m.componentType]);h.multiplyScalar(M)}l.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}r.boundingBox=i;let a=new Fn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Hm(r,e,t){let n=e.attributes,i=[];function s(a,l){return t.getDependency("accessor",a).then(function(h){r.setAttribute(l,h)})}for(let a in n){let l=sd[a]||a.toLowerCase();l in r.attributes||i.push(s(n[a],l))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(l){r.setIndex(l)});i.push(a)}return Et.workingColorSpace!==In&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),Bi(r,e),V2(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?O2(r,e.targets,t):r})}var Sh=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?l(e):l(r),s,a=WebAssembly.instantiate(i,{}).then(function(v){s=v.instance,s.exports.__wasm_call_ctors()});function l(v){for(var T=new Uint8Array(v.length),P=0;P<v.length;++P){var A=v.charCodeAt(P);T[P]=A>96?A-97:A>64?A-39:A+4}for(var N=0,P=0;P<v.length;++P)T[N++]=T[P]<60?n[T[P]]:(T[P]-60)*64+T[++P];return T.buffer.slice(0,N)}function h(v,T,P,A,N,I,S){var E=v.exports.sbrk,z=A+3&-4,k=E(z*N),V=E(I.length),B=new Uint8Array(v.exports.memory.buffer);B.set(I,V);var j=T(k,A,N,V,I.length);if(j==0&&S&&S(k,z,N),P.set(B.subarray(k,k+A*N)),E(k-E(0)),j!=0)throw new Error("Malformed buffer data: "+j)}var u={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},p=[],m=0;function _(v){var T={object:new Worker(v),pending:0,requests:{}};return T.object.onmessage=function(P){var A=P.data;T.pending-=A.count,T.requests[A.id][A.action](A.value),delete T.requests[A.id]},T}function b(v){for(var T="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+y.name+";"+h.toString()+y.toString(),P=new Blob([T],{type:"text/javascript"}),A=URL.createObjectURL(P),N=p.length;N<v;++N)p[N]=_(A);for(var N=v;N<p.length;++N)p[N].object.postMessage({});p.length=v,URL.revokeObjectURL(A)}function M(v,T,P,A,N){for(var I=p[0],S=1;S<p.length;++S)p[S].pending<I.pending&&(I=p[S]);return new Promise(function(E,z){var k=new Uint8Array(P),V=++m;I.pending+=v,I.requests[V]={resolve:E,reject:z},I.object.postMessage({id:V,count:v,size:T,source:k,mode:A,filter:N},[k.buffer])})}function y(v){var T=v.data;self.ready.then(function(P){if(!T.id)return self.close();try{var A=new Uint8Array(T.count*T.size);h(P,P.exports[T.mode],A,T.count,T.size,T.source,P.exports[T.filter]),self.postMessage({id:T.id,count:T.count,action:"resolve",value:A},[A.buffer])}catch(N){self.postMessage({id:T.id,count:T.count,action:"reject",value:N})}})}return{ready:a,supported:!0,useWorkers:function(v){b(v)},decodeVertexBuffer:function(v,T,P,A,N){h(s,s.exports.meshopt_decodeVertexBuffer,v,T,P,A,s.exports[u[N]])},decodeIndexBuffer:function(v,T,P,A){h(s,s.exports.meshopt_decodeIndexBuffer,v,T,P,A)},decodeIndexSequence:function(v,T,P,A){h(s,s.exports.meshopt_decodeIndexSequence,v,T,P,A)},decodeGltfBuffer:function(v,T,P,A,N,I){h(s,s.exports[d[N]],v,T,P,A,s.exports[u[I]])},decodeGltfBufferAsync:function(v,T,P,A,N){return p.length>0?M(v,T,P,d[A],u[N]):a.then(function(){var I=new Uint8Array(v*T);return h(s,s.exports[d[A]],I,v,T,P,s.exports[u[N]]),I})}}})();var zo=new H;function ii(r,e,t,n,i,s){let a=2*Math.PI*i/4,l=Math.max(s-2*i,0),h=Math.PI/4;zo.copy(e),zo[n]=0,zo.normalize();let u=.5*a/(a+l),d=1-zo.angleTo(r)/h;return Math.sign(zo[t])===1?d*u:l/(a+l)+u+u*(1-d)}var Mh=class r extends Ri{constructor(e=1,t=1,n=1,i=2,s=.1){let a=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let h=new H,u=new H,d=new H(e,t,n).divideScalar(2).subScalar(s),p=this.attributes.position.array,m=this.attributes.normal.array,_=this.attributes.uv.array,b=p.length/6,M=new H,y=.5/a;for(let v=0,T=0;v<p.length;v+=3,T+=2)switch(h.fromArray(p,v),u.copy(h),u.x-=Math.sign(u.x)*y,u.y-=Math.sign(u.y)*y,u.z-=Math.sign(u.z)*y,u.normalize(),p[v+0]=d.x*Math.sign(h.x)+u.x*s,p[v+1]=d.y*Math.sign(h.y)+u.y*s,p[v+2]=d.z*Math.sign(h.z)+u.z*s,m[v+0]=u.x,m[v+1]=u.y,m[v+2]=u.z,Math.floor(v/b)){case 0:M.set(1,0,0),_[T+0]=ii(M,u,"z","y",s,n),_[T+1]=1-ii(M,u,"y","z",s,t);break;case 1:M.set(-1,0,0),_[T+0]=1-ii(M,u,"z","y",s,n),_[T+1]=1-ii(M,u,"y","z",s,t);break;case 2:M.set(0,1,0),_[T+0]=1-ii(M,u,"x","z",s,e),_[T+1]=ii(M,u,"z","x",s,n);break;case 3:M.set(0,-1,0),_[T+0]=1-ii(M,u,"x","z",s,e),_[T+1]=1-ii(M,u,"z","x",s,n);break;case 4:M.set(0,0,1),_[T+0]=1-ii(M,u,"x","y",s,e),_[T+1]=1-ii(M,u,"y","x",s,t);break;case 5:M.set(0,0,-1),_[T+0]=ii(M,u,"x","y",s,e),_[T+1]=1-ii(M,u,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var W2="#1b74c9";function cd(r){let e=new vr,t=new Ri,n=(l,h,u,d)=>{let p=new Ft(t,new pn({color:new rt(l).multiplyScalar(h)}));p.position.set(...u),p.scale.set(...d),p.lookAt(0,0,0),e.add(p)};e.add(new Ft(new Ks(20,32,16),new pn({color:new rt("#dfe6ee").multiplyScalar(.62),side:wn})));let i=new Ft(new Ja(20,32),new pn({color:new rt("#d9dee5").multiplyScalar(.5)}));i.position.z=-2,e.add(i),n("#ffffff",7,[3,-5,7],[5,3,.1]),n("#eaf3ff",3.2,[2,7,4],[3,5,.1]),n("#fff6ec",3,[-6,-2,5],[2,5,.1]),n("#20252c",1,[8,0,.5],[9,1.6,.1]);let s=new sa(r),a=s.fromScene(e,.03).texture;return s.dispose(),a}function Wm(r,{size:e=256,color:t="#fff",frame:n=!1}={}){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d");s.fillStyle=s.strokeStyle=t,s.textAlign="center",s.textBaseline="alphabetic",s.font=`900 ${e*.66}px Lato, "Helvetica Neue", Arial, sans-serif`;let a=s.measureText(r);s.fillText(r,e/2,e/2+(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2),n&&(s.lineWidth=e*.022,s.beginPath(),s.roundRect(e*.03,e*.03,e*.94,e*.94,e*.12),s.stroke());let l=new Zi(i);return l.colorSpace=Yt,l.anisotropy=8,l}function q2(r){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=64,t.fillStyle=r,t.beginPath(),t.roundRect(0,0,64,64,12),t.fill(),t.globalCompositeOperation="destination-out",t.globalAlpha=.45,t.beginPath(),t.roundRect(9,9,46,46,6),t.fill();let n=new Zi(e);return n.colorSpace=Yt,n}function wh(r,e,t,n){let i=document.createElement("canvas"),s=128;i.width=i.height=s;let a=i.getContext("2d"),l=a.createImageData(s,s),h=r+2*t,u=e+2*t;for(let p=0;p<s;p++)for(let m=0;m<s;m++){let _=Math.max(0,Math.abs((m+.5)/s-.5)*h-r/2)/t,b=Math.max(0,Math.abs((p+.5)/s-.5)*u-e/2)/t;l.data[4*(p*s+m)+3]=255*Math.max(0,1-Math.hypot(_,b))**2.2}a.putImageData(l,0,0);let d=new Ft(new Dn(h,u),new pn({color:"#0b1a2b",map:new Zi(i),transparent:!0,opacity:n,depthWrite:!1}));return d.position.z=9e-4,d.renderOrder=1,d}var lr=r=>new H(...r),j2={},ld=r=>j2[r]??=new ha().setMeshoptDecoder(Sh).loadAsync(r).then(e=>Object.fromEntries(e.scene.children.map(t=>[t.name,t]))),hd=()=>({white:new nn({color:"#f1f2f3",roughness:.34,clearcoat:.35,clearcoatRoughness:.25}),off_white:new nn({color:"#dfe3e6",roughness:.4,clearcoat:.2,clearcoatRoughness:.3}),black:new mn({color:"#23262a",roughness:.42}),light_blue:new mn({color:"#0b6fc4",roughness:.3,emissive:"#1b8cff",emissiveIntensity:.6}),green:new mn({color:"#2fae6a",roughness:.4})}),ua=class{constructor(e,{lite:t=!1}={}){this.lite=t;let n=this.renderer=new aa({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.toneMapping=Jr,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=ar,this.scene=new vr,this.scene.environment=cd(n),this.scene.environmentIntensity=.62,this.camera=new sn(24,2,.1,20),this.camera.up.set(0,0,1),this.orbit={az:.27,el:.41,taz:.27,tel:.41,dist:2.46},this.ray=new Kr,this.lights(),this.table()}lights(){let e=this.lite?2:8,t=lr([1.1,-1.5,2.6]),n=lr([.8,.6,0]).normalize(),i=new H().crossVectors(t,n).normalize();for(let s=0;s<e;s++){let a=s/e*Math.PI*2+.4,l=this.lite?.07:.07+.09*(s%2),h=new rr("#fff8f0",2.1/e);h.position.copy(t).addScaledVector(n,l*Math.cos(a)).addScaledVector(i,l*Math.sin(a)),h.target.position.set(.3,0,.2),h.castShadow=!0,h.shadow.mapSize.setScalar(1024),h.shadow.radius=this.lite?5:7,h.shadow.bias=-4e-4,h.shadow.normalBias=.004,Object.assign(h.shadow.camera,{left:-.95,right:.95,top:.95,bottom:-.95,near:.8,far:5.5}),this.scene.add(h,h.target)}}table(){let{x:t,y:n,hx:i,hy:s,t:a}=Oo,l=new js;l.moveTo(-i+.05,-s),l.lineTo(i-.05,-s),l.quadraticCurveTo(i,-s,i,-s+.05),l.lineTo(i,s-.05),l.quadraticCurveTo(i,s,i-.05,s),l.lineTo(-i+.05,s),l.quadraticCurveTo(-i,s,-i,s-.05),l.lineTo(-i,-s+.05),l.quadraticCurveTo(-i,-s,-i+.05,-s);let h=.004,u=new oo(l,{depth:a-2*h,bevelEnabled:!0,bevelThickness:h,bevelSize:h,bevelOffset:-h,bevelSegments:4,curveSegments:16}),d=new Ft(u,new mn({color:"#fbfcfd",roughness:.6}));d.position.set(t,n,-a+h),d.receiveShadow=d.castShadow=!0,this.scene.add(d);let p=wh(.2,.17,.05,.42);p.position.x=-.045,this.scene.add(p);let m=new Ft(new Dn(8,8),new jr({color:"#1b2a3a",opacity:.16}));m.position.z=-.16,m.receiveShadow=!0,this.scene.add(m)}async load(e,t){let[n]=await Promise.all([ld(e),document.fonts?.load("900 64px Lato").catch(()=>{})]),i=hd();this.robot=[],t.names.forEach((s,a)=>{let l=n[s]??(/_finger$/.test(s)?n.finger:null);if(!l||/^block/.test(s))return;let h=new un,u=l.clone(!0);u.traverse(d=>{d.isMesh&&(d.material=i[d.material.name]??i.white,d.castShadow=d.receiveShadow=!0,d.userData.body=a)}),h.add(u),this.scene.add(h),this.robot.push({body:a,holder:h})}),this.makeBlocks(t),this.sync(t)}makeBlocks(e){let t=new Mh(2*Vt,2*Vt,2*Vt,5,.0038),n=km(Uo.map(i=>{let s=new Dn(1.72*Vt,1.72*Vt),a=lr(i.n),l=lr(i.up);return s.applyMatrix4(new dt().makeBasis(new H().crossVectors(l,a),l,a).setPosition(a.multiplyScalar(Vt+12e-5)))}));this.blocks=e.letters.map((i,s)=>{let a=new un,l=new Ft(t,new nn({color:this.colors?.[s]??W2,roughness:.38,clearcoat:.3,clearcoatRoughness:.35,emissive:this.colors?.[s]??"#3f9bff",emissiveIntensity:0}));l.castShadow=l.receiveShadow=!0;let h=new Ft(n,new mn({map:Wm(i),transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));h.receiveShadow=!0,h.visible=!this.colors;let u=new Ft(new Ks(Vt*1.75,8,6),new pn({visible:!1}));u.userData.block=s,a.add(l,h,u),this.scene.add(a);let d=new Ft(new Dn(.066,.066),new pn({map:this.colors?q2(this.colors[s]):Wm(i,{color:"#0d2a47",frame:!0}),transparent:!0,opacity:.26,depthWrite:!1}));d.quaternion.setFromRotationMatrix(new dt().makeBasis(lr([0,1,0]),lr([-1,0,0]),lr([0,0,1]))),d.position.set(e.slots[s][0],e.slots[s][1],6e-4),this.scene.add(d);let p=wh(2*Vt-.004,2*Vt-.004,.02,.5);return this.scene.add(p),{g:a,body:l,grab:u,mark:d,shade:p,glow:0}})}sync(e){let{xpos:t,xquat:n}=e.data,i=e.names.indexOf("block0"),s=(a,l)=>{a.position.set(t[3*l],t[3*l+1],t[3*l+2]),a.quaternion.set(n[4*l+1],n[4*l+2],n[4*l+3],n[4*l])};for(let a of this.robot)s(a.holder,a.body);this.blocks.forEach((a,l)=>{s(a.g,i+l);let h=a.g.position,u=Math.max(0,h.z-Vt),d=h.z>0&&Math.abs(h.x-Oo.x)<Oo.hx&&Math.abs(h.y)<Oo.hy;a.shade.position.x=h.x,a.shade.position.y=h.y,a.shade.rotation.z=e.blocks[l].heading,a.shade.material.opacity=d?.5*Math.exp(-u/.018):0,a.mark.position.x=e.slots[l][0],a.mark.position.y=e.slots[l][1],a.seat=e.under[l]!==null?0:this.colors?.75:e.settled[l]?0:.26})}resize(e,t,n){this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.compact=t<340,this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.place()}place(){if(this.shot){let{at:a,az:l,el:h,h:u,w:d}=this.shot,p=Math.max(u,d/this.camera.aspect)/2/Math.tan(this.camera.fov*Math.PI/360);this.camera.position.set(a[0]+p*Math.cos(h)*Math.cos(l),a[1]+p*Math.cos(h)*Math.sin(l),a[2]+p*Math.sin(h)),this.camera.lookAt(...a),this.camera.updateMatrixWorld();return}let{az:e,el:t}=this.orbit,n=this.camera.aspect,i=this.compact?lr([.3,0,.268]):lr([.27,0,.222]),s=(this.compact?2.2:this.orbit.dist)*Math.max(1,1.42/n);this.camera.position.set(i.x+s*Math.cos(t)*Math.cos(e),i.y+s*Math.cos(t)*Math.sin(e),i.z+s*Math.sin(t)),this.camera.lookAt(i),this.camera.updateMatrixWorld()}aim(e,t){return this.ray.setFromCamera(new Le(e,t),this.camera),this.ray.ray}pick(e,t){this.aim(e,t);let n=this.ray.intersectObjects(this.blocks.map(s=>s.grab),!1)[0],i=this.ray.intersectObjects(this.robot.map(s=>s.holder),!0)[0];return n&&(!i||n.distance<i.distance+.03)?{block:n.object.userData.block,point:n.point}:i?{body:i.object.userData.body,point:i.point}:null}onPlane(e,t,n,i){let s=new Mn().setFromNormalAndCoplanarPoint(n,i);return this.aim(e,t).intersectPlane(s,new H)}draw(e,t){let n=this.orbit,i=1-Math.exp(-e*9);n.az+=(n.taz-n.az)*i,n.el+=(n.tel-n.el)*i,this.place(),this.blocks.forEach((s,a)=>{s.glow+=((a===t?.32:0)-s.glow)*i,s.body.material.emissiveIntensity=s.glow,s.mark.material.opacity+=(s.seat-s.mark.material.opacity)*i}),this.renderer.render(this.scene,this.camera)}};var ud={go1:{xml:`<mujoco model="go1 feet only">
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
`,sizes:[103,512,256,128,29]}};var{PI:qm,hypot:Go,atan2:dd,min:Ho,max:jm,cos:as,sin:Tr}=Math,da=(r,e,t)=>Ho(t,jm(e,r)),pd=r=>r*r*r*(10+r*(6*r-15)),X2=(r,e)=>[r[1]*e[2]-r[2]*e[1],r[2]*e[0]-r[0]*e[2],r[0]*e[1]-r[1]*e[0]],ss=([r,e,t,n,i,s,a,l])=>[r,e,0,t,n,0,r,-e,0,t,n,0,0,0,i,s,a,0,l,0,0,0,s,-a,0,l,0,0,0],md=ss([-.2,.03,.42,-.22,.02,.12,.16,.75]),K2={back:[[.55,ss([-1.7,.12,2.3,-.2,.35,.5,.5,.7]),-1.35,0,0],[.55,ss([-2.35,.14,2.5,-.5,.45,.7,.45,1.3]),-.45,.16,0],[.5,ss([-2.3,.12,2.45,-.8,.3,-1.1,.2,.7]),.6,.33,1],[1.25,md,.02,.775,1]],front:[[.45,ss([-.1,.06,.2,.3,0,.75,.35,-.3]),1.5,0,0],[.6,ss([-1.55,.12,2.1,.3,0,-1.2,.2,1]),1.25,.36,0],[.5,ss([-2.45,.12,2.4,-.8,.1,-1.35,.15,1]),.8,.33,1],[1.25,md,.02,.775,1]]},fd=(r,e,t)=>[-r,e,t,r,e,t,-r,e,t,r,e,t],$2=[.1,.9,-1.8,-.1,.9,-1.8,.1,.9,-1.8,-.1,.9,-1.8];function Eh(r){let{qpos:e,qvel:t}=r.data,[n,i,s,a]=[e[10],e[11],e[12],e[13]],l=[[1-2*(s*s+a*a),2*(i*s-n*a),2*(i*a+n*s)],[2*(i*s+n*a),1-2*(i*i+a*a),2*(s*a-n*i)],[2*(i*a-n*s),2*(s*a+n*i),1-2*(i*i+s*s)]];return{R:l,ax:h=>[l[0][h],l[1][h],l[2][h]],om:l.map(h=>h[0]*t[9]+h[1]*t[10]+h[2]*t[11]),z:e[9],v:[t[6],t[7],t[8]]}}function gd(r,e,t,n,i,s){let a=as(e),l=Tr(e),h=[a*as(t),l*as(t),-Tr(t)],u=[-l,a,0],d=[a*Tr(t),l*Tr(t),as(t)],p=[0,0,0];[h,u,d].forEach((M,y)=>X2(r.ax(y),M).forEach((v,T)=>{p[T]+=.5*v}));let m=p.map((M,y)=>n*M-i*r.om[y]),_=Go(...m),b=Ho(1,s/(_||1));return m.map(M=>M*b)}function os(r,e){let{actuator_gainprm:t,actuator_biasprm:n}=r.model,i=t.length/r.nu;r.kp0??=Array.from({length:r.nu},(s,a)=>t[a*i]);for(let s=0;s<r.nu;s++){let a=r.kp0[s]*(typeof e=="number"?e:e(s));t[s*i]=a,n[s*i+1]=-a}}function Xm(r,e){let{subtree_com:t,xpos:n,xmat:i}=r.data,s=3*r.base;r.feet??=["left_ankle_roll_link","right_ankle_roll_link"].map(M=>r.names.indexOf(M));let a=[0,0];for(let M of r.feet)for(let y of[0,1])a[y]+=.5*(n[3*M+y]+.04*i[9*M+3*y]);let l=as(e),h=Tr(e),u=[t[s]-a[0],t[s+1]-a[1]],d=[l*u[0]+h*u[1],-h*u[0]+l*u[1]],p=r.spec.dt,m=r.bal&&r.tick-r.bal.tick===1?r.bal:{C:[t[s],t[s+1]],v:[0,0]},_=[(t[s]-m.C[0])/p,(t[s+1]-m.C[1])/p],b=m.v.map((M,y)=>M+.12*(_[y]-M));return r.bal={C:[t[s],t[s+1]],v:b,tick:r.tick},{e:d,v:[l*b[0]+h*b[1],-h*b[0]+l*b[1]]}}function Km(r,e,t,n=1){let i=Eh(r),s=Xm(r,t),a=[...e],l=n*(5.2*s.e[0]+1.5*s.v[0]),h=n*(.9*s.e[1]+.3*s.v[1]),u=Math.asin(da(-i.R[2][0],-1,1)),d=Math.asin(da(i.R[2][1],-1,1));for(let p of[0,6])a[p+4]+=l,a[p]+=.5*n*u,a[p+1]+=h+.4*n*d,a[p+5]-=2*h;return{out:a,b:s,pitch:u,roll:d}}var Th=class{constructor(e){this.w=e,this.t=-.35,this.i=0;let t=Eh(e),n=t.ax(0),i=t.ax(2);if(e.kind==="g1"){let l=-n[2]<-.15;this.plan=K2[l?"back":"front"],this.route=l?"back":"front";let h=l?[-i[0],-i[1]]:[i[0],i[1]];this.yaw=Go(...h)>.3?dd(h[1],h[0]):dd(n[1],n[0]),this.th=l?-qm/2:qm/2}else{this.yaw=dd(n[1],n[0]),this.th=0;let l=i[2]<0,h=t.R[2][1];this.plan=[[.3,fd(.05,1.5,-2.75),0,0,0],[l?.5:.35,fd(.12,1.35,-2.7),0,0,0],[.2,fd(.1,1.25,-2.6),0,0,0],[.5,$2,0,0,1]],this.side=Math.sign(h)||1}let a=e.data.qpos;this.from=Array.from(a.slice(14,14+e.nu)),this.z0=a[9],this.help=0,os(e,.3),e.data.ctrl.set(this.from)}step(){let{w:e}=this,{dt:t,mass:n}=e.spec,i=e.data.xfrc_applied,s=6*e.base,a=Eh(e),l=n*9.81;if(this.t+=t,this.t<0)return!1;let[h,u,d,p,m]=this.plan[this.i],_=pd(Ho(1,this.t/h)),b=this.i===this.plan.length-1;(this.t===t||!this.stiff)&&(this.stiff=!0,os(e,e.kind==="g1"?2.6:2));let M=this.from.map((v,T)=>v+_*(u[T]-v)),y=this.th+_*(d-this.th);if(e.kind==="g1"){gd(a,this.yaw,y,260,26,95).forEach((z,k)=>{i[s+3+k]+=z});let T=this.z0+_*(p-this.z0),P=p>0?da(1100*(T-a.z)-90*a.v[2],0,.45*l):0;i[s+2]+=P;let A=Xm(e,this.yaw),N=m*(this.i===this.plan.length-1?1:_),I=as(this.yaw),S=Tr(this.yaw),E=[0,1].map(z=>da(N*(-900*A.e[z]-130*A.v[z]),-90,90));i[s]+=I*E[0]-S*E[1],i[s+1]+=S*E[0]+I*E[1],this.help=jm(this.help,Go(P,...E)/l),b&&_>.5&&(M=Km(e,M,this.yaw,(_-.5)*2).out)}else{let v=a.R[2][2],T=a.ax(0);if(v<-.3)for(let P of[0,1,2])i[s+3+P]+=9*this.side*T[P];if(v<.97&&gd(a,this.yaw,0,40,3,17).forEach((A,N)=>{i[s+3+N]+=A}),this.i===1&&v<.9)return this.t>1.2?this.next():void e.data.ctrl.set(M)||!1}return e.data.ctrl.set(M),this.t>=h+(b?.25:0)?this.next():!1}next(){if(this.i===this.plan.length-1)return os(this.w,1),!0;let{w:e}=this;return this.from=[...this.plan[this.i][1]],this.th=this.plan[this.i][2],this.z0=this.plan[this.i][3]||e.data.qpos[9],this.i++,this.t=0,!1}},Vo=class{constructor(e){this.w=e,this.t=0,this.from=Array.from(e.data.qpos.slice(14,14+e.nu)),this.yaw=e.pose.yaw}step(){let{w:e}=this;this.t+=e.spec.dt;let t=pd(Ho(1,this.t/.7));this.t<.12&&os(e,1+1.6*Ho(1,this.t/.1));let n=.012*Tr(this.t*1.7),i=md.map((M,y)=>this.from[y]+t*(M-this.from[y]));i[14]+=t*n,i[16]+=t*n,i[23]-=t*n;let{out:s,b:a,pitch:l,roll:h}=Km(e,i,this.yaw,1);e.data.ctrl.set(s);let u=1-.8*pd(da((this.t-.5)/1,0,1)),d=as(this.yaw),p=Tr(this.yaw),m=e.data.xfrc_applied,_=6*e.base,b=[0,1].map(M=>da(u*(-1e3*a.e[M]-220*a.v[M]),-150*u,150*u));return m[_]+=d*b[0]-p*b[1],m[_+1]+=p*b[0]+d*b[1],gd(Eh(e),this.yaw,.02,200*u,20*u,45*u).forEach((M,y)=>{m[_+3+y]+=M}),this.off=Go(a.e[0]+.25*a.v[0],a.e[1]+.25*a.v[1])+.3*Go(l,h),this.t<.8?.5*this.off:this.off}};var{PI:fa,hypot:$m,atan2:Ym,abs:mi,min:Jm,max:Ah,cos:Wo,sin:qo,exp:Y2,tanh:J2}=Math,_d=r=>r-2*fa*Math.round(r/(2*fa)),gi=(r,e,t)=>Jm(t,Ah(e,r)),Z2={go1:{dt:.004,sub:5,z:.285,home:[.1,.9,-1.8,-.1,.9,-1.8,.1,.9,-1.8,-.1,.9,-1.8],walk:1.1,turn:3,near:.12,again:2.2,slope:1.8,mass:12.7,top:"trunk",rest:-.5,obs:r=>[...r.linvel,...r.gyro,...r.gravity,...r.q,...r.qd,...r.last,...r.cmd]},g1:{dt:.002,sub:10,z:.76,home:[-.312,0,0,.669,-.363,0,-.312,0,0,.669,-.363,0,0,0,.073,.2,.2,0,.6,0,0,0,.2,-.2,0,.6,0,0,0],walk:.85,turn:1,near:.3,again:2.4,slope:1.1,mass:33,top:"pelvis",rest:-fa/2,gait:1.5,obs:r=>[...r.linvel,...r.gyro,...r.gravity,...r.cmd,...r.q,...r.qd,...r.last,Wo(r.phase),Wo(r.phase+fa),qo(r.phase),qo(r.phase+fa)]}};function Q2(r,e){let t=e[0],n=new Float32Array(r,0,2*t),i=new Uint16Array(r,8*t),s=u=>{let d=u&32768?-1:1,p=u>>10&31,m=u&1023;return d*(p?2**(p-15)*(1+m/1024):2**-24*m)},a=0,l=u=>{let d=new Float32Array(u);for(let p=0;p<u;p++)d[p]=s(i[a++]);return d},h=e.slice(1).map((u,d)=>({in:e[d],out:u,w:l(e[d]*u),b:l(u)}));return u=>{let d=Float32Array.from(u,(p,m)=>(p-n[m])*n[t+m]);return h.forEach((p,m)=>{let _=new Float32Array(p.out);for(let b=0,M=0;b<p.out;b++){let y=p.b[b];for(let v=0;v<p.in;v++)y+=p.w[M++]*d[v];_[b]=m<h.length-1?y/(1+Y2(-y)):J2(y)}d=_}),d}}var Rh=class{constructor(e,t,n,{span:i=2}={}){Object.assign(this,{mj:e,kind:t,spec:Z2[t],span:i}),this.policy=Q2(n,ud[t].sizes),this.model=e.MjModel.from_xml_string(ud[t].xml),this.data=new e.MjData(this.model),this.names=Array.from({length:this.model.nbody},(s,a)=>this.model.body(a).name),this.base=this.names.indexOf(t==="go1"?"trunk":"pelvis"),this.ballBody=this.names.indexOf("ball"),this.nu=this.model.nu,this.aim=0,this.reset(0)}reset(e=0,t=this.spec.rest){let{spec:n,nu:i}=this;this.mj.mj_resetData(this.model,this.data);let{qpos:s,ctrl:a}=this.data;s.set([0,0,-5,1,0,0,0],0);let l=t/2;s.set([e,0,n.z,Wo(l),0,0,qo(l),...n.home],7),a.set(n.home),Object.assign(this,{last:new Float32Array(i),phase:0,hold:e,shadow:null,tick:0,cmd:[0,0,0],ball:!1,drag:null,down:0,up:null,still:null,bal:null,waving:0,wave:0,mode:"idle",idle:0}),os(this,1),this.aim=e,this.mj.mj_forward(this.model,this.data)}get pose(){let e=this.data.qpos,[t,n,i,s]=[e[10],e[11],e[12],e[13]];return{x:e[7],y:e[8],z:e[9],yaw:Ym(2*(t*s+n*i),1-2*(i*i+s*s)),up:1-2*(n*n+i*i)}}throwBall(e,t=0){this.data.qpos.set([gi(e,-this.span,this.span),0,.42,1,0,0,0],0),this.data.qvel.fill(0,0,6),this.data.qvel[0]=t,this.data.qvel[2]=.8,this.ball=!0,this.played=0}steer(){let e=this.pose,{spec:t}=this,n=this.data.qpos,i=gi(this.aim,-this.span,this.span),s=1,a=t.near;this.ball&&(i=gi(n[0]-Math.sign(n[0]-e.x)*.1,-this.span,this.span),s=1.35,a=.05,this.played+=.02,this.played>14&&(this.ball=null));let l=t.gait?.5*this.data.qvel[6]:0,h=i-e.x-(this.mode==="walk"?l:0),u=mi(h)>(this.mode==="walk"?a:a*t.again);!u&&this.mode==="walk"&&(this.hold=e.x+l*.7),!u&&t.gait&&(h=(this.hold??=e.x)-e.x),this.mode=u?"walk":"idle",this.idle=u?0:this.idle+.02;let d=u?Ym(gi(-e.y*1.6,-.8,.8),Math.sign(h)):t.rest,p=_d(d-e.yaw),m=u?Ah(.1,Wo(p))**2:1,_=[u?Math.sign(h)*gi(t.slope*mi(h),.25,t.walk*s)*m:gi(1.3*h,-.35,.35),gi(-1.3*e.y,-.35,.35)];!t.gait&&!u&&(mi(h)<a*t.again&&(_[0]=0),mi(e.y)<.07&&(_[1]=0));let b=Wo(e.yaw),M=qo(e.yaw),y=u||t.gait||mi(p)>.14?gi(2.4*p,-t.turn,t.turn):0,v=[gi(b*_[0]+M*_[1],-.5,t.walk*s),gi(-M*_[0]+b*_[1],-.4,.4),y],T=.12;this.cmd=this.cmd.map((P,A)=>{let N=P+T*(v[A]-P);return mi(N)<.02&&v[A]===0?0:N})}act(){let{data:e,spec:t,nu:n}=this,{qpos:i,qvel:s,sensordata:a}=e,[l,h,u,d]=[i[10],i[11],i[12],i[13]];this.steer();let p={linvel:[a[0],a[1],a[2]],gyro:[a[3],a[4],a[5]],gravity:[-2*(h*d-l*u),-2*(u*d+l*h),-(1-2*(h*h+u*u))],q:t.home.map((M,y)=>i[14+y]-M),qd:Array.from({length:n},(M,y)=>s[12+y]),last:this.last,cmd:this.cmd,phase:this.phase},m=22,_=t.gait&&this.wave>.01;if(t.gait&&(this.shadow??=t.home.slice(m)),_)for(let M=m;M<n;M++)p.q[M]=this.shadow[M-m]-t.home[M],p.qd[M]=0;this.last=this.policy(t.obs(p)),t.gait&&(this.shadow=this.shadow.map((M,y)=>M+.3*(t.home[m+y]+.5*this.last[m+y]-M)));let{ctrl:b}=e;for(let M=0;M<n;M++)b[M]=t.home[M]+.5*this.last[M];t.gait&&(this.phase=_d(this.phase+2*fa*t.gait*.02),this.arm(),this.gesture())}arm(){this.waving=Ah(0,this.waving-.02),this.wave+=((this.waving>0?1:0)-this.wave)*.05}gesture(){if(this.wave<.01)return;let{ctrl:e}=this.data,t=this.tick*this.spec.dt;[-.5,-1.45,-1.1,.25+.45*qo(9*t),0,0,0].forEach((n,i)=>{e[22+i]+=this.wave*(n-e[22+i])})}rest(){let{data:e,spec:t}=this,n=this.pose,i=e.qvel;this.feet??=["left_ankle_roll_link","right_ankle_roll_link"].map(a=>this.names.indexOf(a));let s=this.feet.every(a=>e.xpos[3*a+2]<.052);this.idle>.1&&!this.drag&&mi(n.y)<.15&&s&&n.up>.98&&mi(_d(n.yaw-t.rest))<.3&&$m(i[6],i[7])<.45&&(this.still=new Vo(this))}resume(){this.still=null,os(this,1),this.last.fill(0),this.shadow=null,this.phase=0,this.cmd=[0,0,0],this.idle=0}step(){let{data:e,spec:t}=this,n=e.xfrc_applied;n.fill(0);let i=this.pose,{qpos:s,qvel:a}=e;if(this.up)this.up.step()&&(this.up=null,this.hold=s[7],this.down=0,this.last.fill(0),this.shadow=null,this.phase=0,this.cmd=[0,0,0],t.gait&&(this.still=new Vo(this)));else if(this.still){let h=this.tick%t.sub===0;h&&(this.steer(),this.arm()),this.still.step()>.13||this.drag||h&&(this.mode==="walk"||mi(i.y)>.3&&this.still.t>1)?this.resume():this.gesture()}else this.tick%t.sub===0&&(this.act(),t.gait&&this.rest());if(this.tick++,this.drag){let{body:h,target:u}=this.drag,d=3*h,p=t.mass*55,m=t.mass*9,_=[a[6],a[7],a[8]],b=[0,1,2].map(v=>p*(u[v]-e.xipos[d+v])-m*_[v]);this.kind==="go1"&&b[2]>0&&(b[2]+=t.mass*9.81);let M=$m(...b),y=Jm(1,t.mass*(this.kind==="g1"?5:22)/M);b.forEach((v,T)=>{n[6*h+T]=v*y})}if(this.kind==="go1"&&(this.air=this.drag?.7:Ah(0,(this.air??0)-t.dt),this.air>0&&i.z>t.z+.03)){let[h,u,d,p]=[s[10],s[11],s[12],s[13]],m=6*this.base,_=[a[9],a[10],a[11]],b=[[1-2*(d*d+p*p),2*(u*d-h*p),2*(u*p+h*d)],[2*(u*d+h*p),1-2*(u*u+p*p),2*(d*p-h*u)],[2*(u*p-h*d),2*(d*p+h*u),i.up]],M=b.map(y=>y[0]*_[0]+y[1]*_[1]+y[2]*_[2]);n[m+3]+=45*b[1][2]-3.5*M[0],n[m+4]+=-45*b[0][2]-3.5*M[1],n[m+5]+=-3.5*M[2]}if(this.ball!==!1){let h=6*this.ballBody;n[h+1]=.12*(-22*s[1]-5*a[1]),mi(s[0])>this.span+.2&&(n[h]=-Math.sign(s[0])*.8-.1*a[0])}let l=i.up<.45||i.z<t.z*.5;this.down=l&&!this.drag?this.down+t.dt:0,!this.up&&this.down>.45&&(this.still=null,this.up=new Th(this)),mi(i.y)>2.6&&this.reset(gi(i.x,-this.span,this.span)),this.mj.mj_step(this.model,e)}};var Zm={go1:[{body:"trunk",mesh:"trunk",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"FR_hip",mesh:"hip",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"FR_thigh",mesh:"thigh_mirror",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"FR_calf",mesh:"calf",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"FL_hip",mesh:"hip",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"FL_thigh",mesh:"thigh",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"FL_calf",mesh:"calf",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"RR_hip",mesh:"hip",pos:[0,0,0],quat:[0,0,0,-1],dark:!1},{body:"RR_thigh",mesh:"thigh_mirror",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"RR_calf",mesh:"calf",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"RL_hip",mesh:"hip",pos:[0,0,0],quat:[0,0,1,0],dark:!1},{body:"RL_thigh",mesh:"thigh",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"RL_calf",mesh:"calf",pos:[0,0,0],quat:[1,0,0,0],dark:!0}],g1:[{body:"pelvis",mesh:"pelvis",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"pelvis",mesh:"pelvis_contour_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_hip_pitch_link",mesh:"left_hip_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"left_hip_roll_link",mesh:"left_hip_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_hip_yaw_link",mesh:"left_hip_yaw_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_knee_link",mesh:"left_knee_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_ankle_pitch_link",mesh:"left_ankle_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_ankle_roll_link",mesh:"left_ankle_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"right_hip_pitch_link",mesh:"right_hip_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"right_hip_roll_link",mesh:"right_hip_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_hip_yaw_link",mesh:"right_hip_yaw_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_knee_link",mesh:"right_knee_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_ankle_pitch_link",mesh:"right_ankle_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_ankle_roll_link",mesh:"right_ankle_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!0},{body:"waist_yaw_link",mesh:"waist_yaw_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"waist_roll_link",mesh:"waist_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"torso_link",mesh:"torso_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"torso_link",mesh:"logo_link",pos:[.0039635,0,-.044],quat:[1,0,0,0],dark:!0},{body:"torso_link",mesh:"head_link",pos:[.0039635,0,-.044],quat:[1,0,0,0],dark:!0},{body:"left_shoulder_pitch_link",mesh:"left_shoulder_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_shoulder_roll_link",mesh:"left_shoulder_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_shoulder_yaw_link",mesh:"left_shoulder_yaw_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_elbow_link",mesh:"left_elbow_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_wrist_roll_link",mesh:"left_wrist_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_wrist_pitch_link",mesh:"left_wrist_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_wrist_yaw_link",mesh:"left_wrist_yaw_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"left_wrist_yaw_link",mesh:"left_rubber_hand",pos:[.0415,.003,0],quat:[1,0,0,0],dark:!1},{body:"right_shoulder_pitch_link",mesh:"right_shoulder_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_shoulder_roll_link",mesh:"right_shoulder_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_shoulder_yaw_link",mesh:"right_shoulder_yaw_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_elbow_link",mesh:"right_elbow_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_wrist_roll_link",mesh:"right_wrist_roll_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_wrist_pitch_link",mesh:"right_wrist_pitch_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_wrist_yaw_link",mesh:"right_wrist_yaw_link",pos:[0,0,0],quat:[1,0,0,0],dark:!1},{body:"right_wrist_yaw_link",mesh:"right_rubber_hand",pos:[.0415,-.003,0],quat:[1,0,0,0],dark:!1}]};var eE={go1:{ppm:122,light:"#cbd6e6",dark:"#1b2a45"},g1:{ppm:72,light:"#d5deeb",dark:"#18243c"}},tE=14;async function Qm(r,e,t,n){let i=eE[e],s=r.querySelector("canvas"),a=r.querySelector("[data-hint]"),[l,h,u]=await Promise.all([t,fetch(`${n}${e}.policy.bin`).then(K=>K.arrayBuffer()),new ha().setMeshoptDecoder(Sh).loadAsync(`${n}${e}.glb`)]),d=new Rh(l,e,h),p=new aa({canvas:s,antialias:!0,alpha:!0});p.toneMapping=Jr,p.shadowMap.enabled=!0,p.shadowMap.type=ar;let m=new vr;m.environment=cd(p),m.environmentIntensity=.75;let _=new sn(10,1,1,60);_.up.set(0,0,1);let b=new rr("#fff8f0",1.9);b.castShadow=!0,b.shadow.mapSize.setScalar(1024),b.shadow.radius=4,b.shadow.normalBias=.01,Object.assign(b.shadow.camera,{left:-1.2,right:1.2,top:1.2,bottom:-1.2,near:.5,far:8}),m.add(b,b.target);let M=new Ft(new Dn(30,6),new jr({color:"#1b2a3a",opacity:.2}));M.receiveShadow=!0,m.add(M);let y={light:new nn({color:i.light,roughness:.42,metalness:.25,clearcoat:.2}),dark:new mn({color:i.dark,roughness:.45,metalness:.2})},v=Object.fromEntries(u.scene.children.map(K=>[K.name,K])),T=new Map;for(let K of Zm[e]){let he=d.names.indexOf(K.body);if(!T.has(he)){let Ce=new un;m.add(Ce),T.set(he,Ce)}let _e=new un,Ie=v[K.mesh].clone(!0);_e.position.set(...K.pos),_e.quaternion.set(K.quat[1],K.quat[2],K.quat[3],K.quat[0]),Ie.traverse(Ce=>{Ce.isMesh&&(Ce.material=K.dark?y.dark:y.light,Ce.castShadow=Ce.receiveShadow=!0,Ce.userData.body=he)}),_e.add(Ie),T.get(he).add(_e)}let P=new Ft(new co(.075,5),new nn({color:"#f0701a",roughness:.45,clearcoat:.3})),A=new Ft(new lo(.0745,.006,8,48),new mn({color:"#ffffff",roughness:.5}));P.add(A),P.castShadow=!0,m.add(P),T.set(d.ballBody,P);let N=wh(e==="go1"?.42:.2,.18,.16,.3);N.position.z=.002,m.add(N);let I=1,S=1,E=+r.dataset.ppm||i.ppm,z=.1,k=()=>{let K=s.getBoundingClientRect();if(!K.width)return;I=K.width,S=K.height,p.setPixelRatio(Math.min(2,devicePixelRatio)),p.setSize(I,S,!1);let he=S/E,_e=(S/2-tE)/E,Ie=he/2/Math.tan(_.fov*Math.PI/360);_.aspect=I/S,_.position.set(0,-Ie*Math.cos(z),_e+Ie*Math.sin(z)),_.lookAt(0,0,_e),_.updateProjectionMatrix(),_.updateMatrixWorld(),_.near=Ie-3,_.far=Ie+4,_.updateProjectionMatrix(),d.span=Math.max(.3,I/2/E-(e==="go1"?.42:.35))},V=new Kr,B=new Mn(new H(0,1,0),0),j=K=>{let he=s.getBoundingClientRect();return new Le((K.clientX-he.left)/he.width*2-1,1-(K.clientY-he.top)/he.height*2)},ee=K=>(V.setFromCamera(j(K),_),V.ray.intersectPlane(B,new H)),re=K=>{let he=ee(K),_e=d.pose;return he?e==="go1"?Math.abs(he.x-_e.x)<.4&&Math.abs(he.z-_e.z+.08)<.28:Math.abs(he.x-_e.x)<.32&&he.z<1.45:!1},Z=()=>{let{xpos:K,xquat:he}=d.data;for(let[Ie,Ce]of T)Ce.position.set(K[3*Ie],K[3*Ie+1],K[3*Ie+2]),Ce.quaternion.set(he[4*Ie+1],he[4*Ie+2],he[4*Ie+3],he[4*Ie]);let _e=d.pose;b.position.set(_e.x-1.4,-1.9,3.2),b.target.position.set(_e.x,0,.35),N.position.x=_e.x,N.position.y=_e.y,N.rotation.z=_e.yaw,N.material.opacity=.3*Math.exp(-Math.max(0,_e.z-d.spec.z)/.12),P.visible=d.ball!==!1},X=()=>{Z(),p.render(m,_)};new ResizeObserver(()=>{k(),X()}).observe(s),k();let ce=0,oe=()=>{if(k(),wt)return d.reset(d.span*.4);d.reset(I/2/E+.1,Math.PI),d.aim=d.span*(.1+.5*Math.random())},ge=K=>{if(clearTimeout(ce),Ee){ce=setTimeout(ge,600,K);return}r.dataset.away="",ce=setTimeout(()=>{K.append(r),oe(),X(),delete r.dataset.away},260)},Ee=null,Ve=-1e9,De=()=>{a&&(a.style.opacity=0)};addEventListener("pointermove",K=>{if(Ee){let _e=ee(K);_e&&(d.drag.target=[_e.x,0,Math.max(.12,_e.z+Ee.dz)],Ee.moved=Math.max(Ee.moved,Math.hypot(K.clientX-Ee.x,K.clientY-Ee.y)));return}if(K.pointerType==="touch")return;let he=s.getBoundingClientRect();K.clientY>he.top-420&&K.clientY<he.bottom+420&&(d.aim=ee(K)?.x??d.aim,Ve=performance.now())}),s.addEventListener("pointermove",K=>{Ee||(s.style.cursor=re(K)?"grab":e==="go1"?"pointer":"")}),s.addEventListener("touchstart",K=>{re(K.touches[0])&&K.preventDefault()},{passive:!1}),s.addEventListener("pointerdown",K=>{if(K.button)return;_t();let he=re(K),_e=ee(K);if(he){let Ie=d.names.indexOf(d.spec.top),Ce=3*Ie;Ee={x:K.clientX,y:K.clientY,moved:0,dz:d.data.xipos[Ce+2]-_e.z,t:performance.now()},d.drag={body:Ie,target:Array.from(d.data.xipos.slice(Ce,Ce+3))},s.style.cursor="grabbing";try{s.setPointerCapture(K.pointerId)}catch{}}else e==="go1"&&_e?(d.throwBall(_e.x,(Math.random()-.5)*1.6),De()):_e&&(d.aim=_e.x)});let se=()=>{Ee&&(Ee.moved<6&&e==="g1"&&(d.waving=2.6),De(),Ee=null,d.drag=null,s.style.cursor="")};s.addEventListener("pointerup",se),s.addEventListener("pointercancel",se);let Me=0,Ne=0,We=0,Pe=!1,Xe=!1,wt=matchMedia("(prefers-reduced-motion: reduce)").matches,ve=K=>{for(Me=requestAnimationFrame(ve),We+=Math.min(.05,(K-Ne)/1e3||.016),Ne=K,e==="go1"&&K-Ve>7e3&&d.idle>2.5&&(d.aim=(Math.random()*2-1)*d.span,Ve=K-4e3+3e3*Math.random());We>=d.spec.dt;)d.step(),We-=d.spec.dt;X()},Fe=()=>{let K=Pe&&!document.hidden&&!wt;K&&!Me?(Ne=performance.now(),Me=requestAnimationFrame(ve)):!K&&Me&&(cancelAnimationFrame(Me),Me=0)},_t=()=>{wt=!1,Fe()};return new IntersectionObserver(([K])=>{Pe=K.isIntersecting,Pe&&!Xe&&(Xe=!0,e==="g1"&&setTimeout(()=>{d.waving=2.6},900)),Fe()},{threshold:.4}).observe(s),document.addEventListener("visibilitychange",Fe),e==="go1"&&oe(),X(),r.dataset.ready="",{w:d,draw:X,perch:ge}}var eg="#1267dc",nE=["link0","link1","link2","link3","link4","link5","link6","link7","hand","finger","finger"],Rr=[.5,0],bd=.72,iE=.035,{PI:_i,sin:Xo,cos:cs,hypot:vd,min:Ar,max:jo,exp:U3,sqrt:rE,atan2:sE}=Math,yd=Array.from({length:11},(r,e)=>{let t=_i/2+e*_i/5,n=e%2?.42:1;return[n*cs(t),n*Xo(t)]}),tg=[r=>{let e=2*_i*r;return[.95*Xo(e)**3,(13*cs(e)-5*cs(2*e)-2*cs(3*e)-cs(4*e))/16]},r=>{let e=Ar(9.999,r*10),t=Math.floor(e),n=e-t;return[0,1].map(i=>yd[t][i]+n*(yd[t+1][i]-yd[t][i]))},r=>{let e=2*_i*r;return[1.25*Xo(e),.62*Xo(2*e)]},r=>{let e=2*_i*r,t=.62+.32*cs(5*e);return[t*Xo(e),t*cs(e)]}],aE=([r,e])=>[Rr[0]-.125*e,Rr[1]+.15*r];async function ng(r,e){let t=r.querySelector("canvas"),n=new ua(t,{lite:!0}),i=await ld(`${e}panda.glb`),s=hd(),{scene:a}=n;n.shot={at:[.27,0,.25],az:.42,el:.64,h:1.1,w:1.05};let l=nE.map(De=>{let se=i[De].clone(!0);se.traverse(Ne=>{Ne.isMesh&&(Ne.material=s[Ne.material.name]??s.white,Ne.castShadow=Ne.receiveShadow=!0)});let Me=new un;return Me.add(se),a.add(Me),Me}),h=new Ft(new Ws(.011,.011,.13,16),new mn({color:eg,roughness:.4}));h.rotation.x=_i/2,h.position.z=.103,h.castShadow=!0;let u=new Ft(new Za(.011,.026,16),new mn({color:"#23262a",roughness:.5}));u.rotation.x=_i/2,u.position.z=.181,l[8].add(h,u);let d=.194-.103,p=document.createElement("canvas");p.width=p.height=512;let m=p.getContext("2d");m.lineCap="round",m.strokeStyle=eg;let _=new Zi(p);_.colorSpace=Yt,_.anisotropy=4;let b=new Ft(new Dn(bd,bd),new pn({map:_,transparent:!0,depthWrite:!1}));b.position.set(Rr[0],Rr[1],.0012),b.rotation.z=_i/2,b.renderOrder=2,a.add(b);let M=[0,-.55,0,-2.45,0,1.9,_i/4],y=[...Rr,.16],v=[0,0,0],T=0,P=-.3,A=0,N=[],I=[...Rr,1],S=null,E=0,z=(De,se)=>{let Me=vd(De,se)||1,Ne=Ar(1,.7/Me)*jo(1,.38/Me);return[Ar(.68,jo(.32,De*Ne)),jo(-.3,Ar(.3,se*Ne))]},k=De=>{T+=De;let se,Me=!1,Ne=160;if(S)se=S,Me=!0;else if(E>0)E-=De,se=[y[0],y[1]];else{let K=P;P+=De/4.2,P>1.45&&(P=-.25,A=(A+1)%tg.length),se=aE(tg[A](Ar(1,jo(0,P)))),Me=P>=0&&P<=1.02&&K>=0,Ne=P<0?40:420,P>1.05&&(se=[.42,.2*(A%2?1:-1)])}let We=d+(Me?5e-4:iE+.05*(S?0:1));for(let K=0;K<4;K++){let he=De/4,_e=[se[0],se[1],We];v=v.map((ot,Ye)=>{let gt=Ye===2?260:Ne;return ot+he*(gt*(_e[Ye]-y[Ye])-2*rE(gt)*ot)});let Ie=vd(v[0],v[1]),Ce=Ar(1,1.6/(Ie||1));y=y.map((ot,Ye)=>ot+he*v[Ye]*(Ye<2?Ce:1))}let Pe=sE(y[1],y[0]);for(let K=0;K<3;K++)M=Fo(M,y,Lo(-_i/2),[Pe,-.4,0,-2.2,0,1.9,Pe+_i/4],{bias:.03}).q;Fm(M,.011).forEach(({p:K,r:he},_e)=>{l[_e].position.set(...K),l[_e].quaternion.set(he[1],he[2],he[3],he[0])});let Xe=y[2]<d+.006,wt=vd(y[0]-I[0],y[1]-I[1]);for(Xe&&(wt>.003||!I[2])?(N.push([y[0],y[1],T,I[2]?1:0]),I=[y[0],y[1],1]):Xe||(I[2]=0);N.length&&T-N[0][2]>6;)N.shift();m.clearRect(0,0,512,512);let ve=512/bd,Fe=K=>256+(K[1]-Rr[1])*ve,_t=K=>256+(K[0]-Rr[0])*ve;for(let K=1;K<N.length;K++){let he=N[K];he[3]&&(m.lineWidth=15*(1-jo(0,T-he[2]-4.6)/1.4),!(m.lineWidth<=.2)&&(m.beginPath(),m.moveTo(Fe(N[K-1]),_t(N[K-1])),m.lineTo(Fe(he),_t(he)),m.stroke()))}_.needsUpdate=!0},V=()=>n.renderer.render(a,n.camera),B=()=>{let De=t.getBoundingClientRect();De.width&&n.resize(De.width,De.height,Ar(2,devicePixelRatio))};if(matchMedia("(prefers-reduced-motion: reduce)").matches)for(let De=0;De<300;De++)k(.016);else k(.001);B(),new ResizeObserver(()=>{B(),V()}).observe(t);let j=new Mn(new H(0,0,1),0),ee=De=>{let se=t.getBoundingClientRect();n.aim((De.clientX-se.left)/se.width*2-1,1-(De.clientY-se.top)/se.height*2);let Me=n.ray.ray.intersectPlane(j,new H);S=Me?z(Me.x,Me.y):null,Ve()},re=()=>{S&&(S=null,E=1.2,P=-.3)};t.addEventListener("pointerdown",ee),t.addEventListener("pointermove",ee);for(let De of["pointerleave","pointercancel"])t.addEventListener(De,re);t.addEventListener("pointerup",De=>{De.pointerType==="touch"&&re()});let Z=0,X=0,ce=!1,oe=matchMedia("(prefers-reduced-motion: reduce)").matches,ge=De=>{Z=requestAnimationFrame(ge);let se=Ar(.05,(De-X)/1e3||.016);X=De,k(se),V()},Ee=()=>{let De=ce&&!document.hidden&&!oe;De&&!Z?(X=performance.now(),Z=requestAnimationFrame(ge)):!De&&Z&&(cancelAnimationFrame(Z),Z=0)},Ve=()=>{oe=!1,Ee()};return new IntersectionObserver(([De])=>{ce=De.isIntersecting,Ee()},{threshold:.2}).observe(t),document.addEventListener("visibilitychange",Ee),V(),r.dataset.ready="",{view:n,step:k,draw:V,get state(){return{p:y,ink:N.length,doodle:A,pointer:S}}}}var oE={observe:r=>r.drag?"Following your hand":r.done?"Done. Try moving a block":"Looking for the next block",reach:(r,e)=>`Reaching for ${e}`,grasp:(r,e)=>`Grasping ${e}`,carry:(r,e)=>r.job.parked?`Moving ${e} out of the way`:`Placing ${e}`,release:(r,e)=>r.job.parked?`Moving ${e} out of the way`:`Placing ${e}`,recover:()=>"Lost the block, trying again"},cE,rg=r=>cE??=lf({locateFile:e=>e.endsWith(".wasm")?`${r}mujoco.wasm`:e});function q3(r,{base:e="./",...t}={}){let n=r.dataset.robot??"franka";return n==="sketch"?ng(r,e):n==="sort"||n==="stack"?ig(r,{base:e,word:"012",mini:!0,desk:n==="stack"?r.closest(".demo"):null}):n==="franka"?ig(r,{base:e,...t}):Qm(r,n,rg(e),e)}function lE(r,e,t,n){let i=[...r.querySelectorAll("[data-task]")],s=Object.fromEntries([...r.querySelectorAll("[data-step]")].map(_=>[_.dataset.step,_])),a=null,l=0,h=0,u=0,d=!1,p=_=>{e.task(i[_].dataset.task),i.forEach((b,M)=>b.setAttribute("aria-pressed",M===_)),u=_,h=0};i.forEach((_,b)=>_.addEventListener("click",()=>{d=!0,p(b),n()})),p(0);let m=()=>({reach:e.t<.35?"plan":"pick",grasp:"pick",carry:"place",release:"place",recover:"look"})[e.state]??(e.done||e.job?"check":"look");return _=>{let b=m();d||=!!e.drag,h=e.done&&!e.drag?h||_:0,b!==a&&_-l>240&&(s[a]?.removeAttribute("aria-current"),s[b]?.setAttribute("aria-current","step"),a=b,l=_,r.style.setProperty("--block",e.job&&(b==="pick"||b==="place")?t[e.job.block]:"transparent")),h&&!d&&_-h>4500&&p((u+1)%i.length)}}async function ig(r,{word:e="YINUO",base:t,mini:n=!1,desk:i=null}){let s=r.querySelector("canvas"),a=r.querySelector("[data-status]"),l=r.querySelector("[data-shuffle]"),h=n||matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency??8)<=4,u=new ua(s,{lite:h});n&&(u.colors=["#1267dc","#f0701a","#22a7c9"],u.shot={at:[.28,0,.27],az:.34,el:.46,h:1.02,w:1});let d=Dm(await rg(t),[...e]);await u.load(`${t}panda.glb`,d);let p=i&&lE(i,d,u.colors,()=>re()),m=Math.min(devicePixelRatio,h&&!n?1.5:2),_=()=>{let Z=s.getBoundingClientRect();Z.width&&u.resize(Z.width,Z.height,m)};new ResizeObserver(()=>{_(),u.draw(0,null)}).observe(s),_();let b=null,M=null,y=null,v=Z=>{let X=s.getBoundingClientRect();return[(Z.clientX-X.left)/X.width*2-1,1-(Z.clientY-X.top)/X.height*2]},T=new H(0,0,1),P=()=>{if(!(!M||!y)){if(M.kind==="block"){M.h+=(.12-M.h)*.16;let Z=u.onPlane(...y,T,new H(0,0,M.h));if(!Z)return;let X=Math.hypot(Z.x,Z.y),ce=Math.min(1,.72/X)*Math.max(1,.35/X);d.drag.target=[Math.min(.66,Math.max(.24,Z.x*ce)),Math.max(-.48,Math.min(.48,Z.y*ce)),M.h]}else if(M.kind==="arm"){let Z=u.onPlane(...y,M.normal,M.through);Z&&(d.drag.target=Z.toArray())}}},A=Z=>{let X=y=v(Z),ce=u.pick(...X);if(ce?.block!=null)M={kind:"block",h:d.blocks[ce.block].p[2]},d.drag={block:ce.block,target:[...d.blocks[ce.block].p]};else if(ce?.body!=null&&ce.body>d.armBody){let oe=3*ce.body,ge=9*ce.body,{xpos:Ee,xmat:Ve}=d.data,De=ce.point.toArray().map((se,Me)=>se-Ee[oe+Me]);M={kind:"arm",normal:u.camera.getWorldDirection(new H),through:ce.point.clone()},d.drag={body:ce.body,local:[0,1,2].map(se=>Ve[ge+se]*De[0]+Ve[ge+3+se]*De[1]+Ve[ge+6+se]*De[2]),target:ce.point.toArray()}}else n?M={kind:"tap",x:Z.clientX,y:Z.clientY}:M={kind:"orbit",x:Z.clientX,y:Z.clientY,az:u.orbit.taz,el:u.orbit.tel};return P(),M.kind};s.addEventListener("pointerdown",Z=>{if(!Z.button){if(A(Z)==="orbit"&&Z.pointerType==="touch"){M=null;return}try{s.setPointerCapture(Z.pointerId)}catch{}M.kind!=="tap"&&(s.style.cursor="grabbing"),re()}}),s.addEventListener("touchstart",Z=>{let X=Z.touches[0];u.pick(...v(X))&&Z.preventDefault()},{passive:!1}),s.addEventListener("pointermove",Z=>{if(y=v(Z),M?.kind==="orbit")u.orbit.taz=Math.max(-.75,Math.min(1.05,M.az-(Z.clientX-M.x)*.005)),u.orbit.tel=Math.max(.2,Math.min(1.05,M.el+(Z.clientY-M.y)*.004));else if(!M){let X=u.pick(...y);b=X?.block??null,s.style.cursor=X&&(X.block!=null||X.body>d.armBody)?"grab":n?"pointer":"",d.gaze=y}});let N=()=>{M=null,d.drag=null,s.style.cursor=""};s.addEventListener("pointerup",Z=>{M?.kind==="tap"&&Math.hypot(Z.clientX-M.x,Z.clientY-M.y)<8&&d.scatter(),N()}),s.addEventListener("pointercancel",N),s.addEventListener("pointerleave",()=>{M||(b=null,d.gaze=null)}),l?.addEventListener("click",()=>{d.scatter(),re()});let I=0,S=0,E=0,z=!1,k=0,V="",B=matchMedia("(prefers-reduced-motion: reduce)").matches,j=Z=>{I=requestAnimationFrame(j);let X=Math.min(.05,(Z-S)/1e3||.016);for(S=Z,E+=X,P();E>=.002;)d.step(),E-=.002;u.sync(d),u.draw(X,M?.kind==="block"?d.drag?.block:b),p?.(Z),k=X>.045?k+1:Math.max(0,k-.5),k>40&&m>1&&(m=Math.max(1,m-.5),k=0,_());let ce=d.drag?.body!=null?"Going along with your push":oE[d.state](d,d.letters[d.job?.block]);a&&ce!==V&&(a.textContent=V=ce)},ee=()=>{let Z=z&&!document.hidden&&!B;Z&&!I?(S=performance.now(),I=requestAnimationFrame(j)):!Z&&I&&(cancelAnimationFrame(I),I=0)},re=()=>{B=!1,ee()};return new IntersectionObserver(([Z])=>{z=Z.isIntersecting,ee()},{threshold:.05}).observe(s),document.addEventListener("visibilitychange",ee),u.draw(0,null),r.dataset.ready="",{sim:d,view:u}}export{q3 as mount};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
