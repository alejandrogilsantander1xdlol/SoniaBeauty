const fs=require('fs');
const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,ShadingType,HeadingLevel,AlignmentType,LevelFormat,BorderStyle,Footer,PageNumber,PageBreak,Bookmark,InternalHyperlink,ExternalHyperlink}=require('docx');
const ROSE="B5477A", LIGHT="F7E6EE", F="Arial";
const p=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==="string"?new TextRun(x):x)});
const b=(t)=>new TextRun({text:t,bold:true});
const h1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,children:[new Bookmark({id:"sec"+t.split(".")[0],children:[new TextRun(t)]})]});
const h2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,children:[new TextRun(t)]});
const li=(t)=>new Paragraph({numbering:{reference:"bul",level:0},spacing:{after:60},children:(Array.isArray(t)?t:[t]).map(x=>typeof x==="string"?new TextRun(x):x)});
const W=9638;
function table(head,rows,widths){
 const cell=(t,i,hd,shade)=>new TableCell({width:{size:widths[i],type:WidthType.DXA},margins:{top:80,bottom:80,left:100,right:100},
  shading:hd?{type:ShadingType.CLEAR,fill:ROSE,color:"auto"}:shade?{type:ShadingType.CLEAR,fill:LIGHT,color:"auto"}:undefined,
  children:String(t).split("|").map(s=>new Paragraph({children:[new TextRun({text:s,bold:hd,color:hd?"FFFFFF":undefined,size:19})]}))});
 return new Table({width:{size:W,type:WidthType.DXA},columnWidths:widths,rows:[
  new TableRow({tableHeader:true,children:head.map((t,i)=>cell(t,i,true))}),
  ...rows.map((r,ri)=>new TableRow({children:r.map((t,i)=>cell(t,i,false,ri%2==1))}))]});
}
const gap=()=>p("");
const FORM_URL=process.env.FORM_URL||"";
const formLink=(size)=>FORM_URL?new ExternalHyperlink({link:FORM_URL,children:[new TextRun({text:"ABRIR EL FORMULARIO",style:"Hyperlink",bold:true,size:size||24})]}):new TextRun({text:"[ENLACE DEL FORMULARIO]",bold:true,color:"C00000",size:size||24});
const BS={style:BorderStyle.SINGLE,size:12,color:ROSE};
const callout=(children)=>new Table({width:{size:W,type:WidthType.DXA},columnWidths:[W],rows:[new TableRow({children:[new TableCell({width:{size:W,type:WidthType.DXA},margins:{top:200,bottom:200,left:240,right:240},shading:{type:ShadingType.CLEAR,fill:LIGHT,color:"auto"},borders:{top:BS,bottom:BS,left:BS,right:BS},children})]})]});
const tc=(para,w,m)=>new TableCell({width:{size:w,type:WidthType.DXA},margins:{top:90,bottom:90,left:110,right:110},shading:m===2?{type:ShadingType.CLEAR,fill:ROSE,color:"auto"}:m===1?{type:ShadingType.CLEAR,fill:LIGHT,color:"auto"}:undefined,children:[para]});
const blank=(w)=>new TableCell({width:{size:w,type:WidthType.DXA},children:[new Paragraph(""),new Paragraph("")]});
const fill=(head,items,widths)=>table(head,items.map(r=>[...r,...Array(head.length-r.length).fill("")]),widths);
const q=(t)=>[li(t),new Paragraph({spacing:{after:160},indent:{left:540},border:{bottom:{style:BorderStyle.DOTTED,size:6,color:"999999",space:1}},children:[new TextRun(" ")]})];
const cat=(name,rows)=>[h2(name),table(["Servicio","Precio","Antes","Qué incluye"],rows,[2700,1000,1000,4938]),gap()];
const steps=(arr)=>arr.map((t,i)=>new Paragraph({spacing:{after:60},indent:{left:540,hanging:300},children:[new TextRun({text:(i+1)+". ",bold:true,color:ROSE}),...(Array.isArray(t)?t:[t]).map(x=>typeof x==="string"?new TextRun(x):x)]}));
const TOC=[["1. Entrar","Dirección, contraseña y acceso rápido desde el móvil."],
 ["2. Citas","Ver, crear, mover y cancelar citas; bloquear horarios."],
 ["3. Servicios y precios","Cambiar precios, poner ofertas y añadir u ocultar servicios."],
 ["4. Promociones y fotos","Publicar promociones con fecha y subir buenas fotos."],
 ["5. Ayuda","Problemas frecuentes y cuándo escribirnos."]];
const kids=[
 new Paragraph({spacing:{before:1800,after:200},alignment:AlignmentType.CENTER,children:[new TextRun({text:"Sonia Beauty Studio",font:F,size:56,bold:true,color:ROSE})]}),
 new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:600},children:[new TextRun({text:"Guía rápida del panel de control",size:30})]}),
 new Table({width:{size:W,type:WidthType.DXA},columnWidths:[3400,6238],rows:[
  new TableRow({tableHeader:true,children:[tc(new Paragraph({children:[new TextRun({text:"Sección",bold:true,color:"FFFFFF",size:20})]}),3400,2),tc(new Paragraph({children:[new TextRun({text:"De qué trata",bold:true,color:"FFFFFF",size:20})]}),6238,2)]}),
  ...TOC.map(([t,d],i)=>new TableRow({children:[tc(new Paragraph({children:[new InternalHyperlink({anchor:"sec"+t.split(".")[0],children:[new TextRun({text:t,style:"Hyperlink",color:ROSE,bold:true,size:20})]})]}),3400,i%2),tc(new Paragraph({children:[new TextRun({text:d,size:20})]}),6238,i%2)]}))
 ]}),
 gap(),
 p([b("Nota: "),"los nombres de botones pueden variar un poco; al entregarte la web actualizaremos esta guía con capturas de tu panel."]),

 h1("1. Entrar"),
 ...steps([["Abre el navegador del móvil y entra en ",b("tudominio.es/panel"),"."],"Escribe tu correo y contraseña (te los damos el día de la entrega)."]),
 li([b("Acceso rápido: "),"en el menú del navegador elige \"Añadir a pantalla de inicio\"."]),
 li([b("¿Olvidaste la contraseña? "),"pulsa \"¿Olvidaste tu contraseña?\" y te llegará un enlace al correo."]),

 h1("2. Citas"),
 p("Las citas de la web aparecen en tu panel y en tu Google Calendar. Cada clienta recibe confirmación y recordatorio automáticos."),
 li([b("Nueva cita (por teléfono o en persona): "),"pulsa \"+ Nueva cita\", elige servicio, día y hora, y escribe nombre y teléfono."]),
 li([b("Mover o cancelar: "),"toca la cita y elige \"Cambiar fecha\" o \"Cancelar\". La clienta recibe el aviso."]),
 li([b("Bloquear horas o vacaciones: "),"pulsa \"Bloquear horario\" y elige los días u horas. No cancela citas ya existentes: muévelas antes."]),
 li([b("Horario habitual: "),"Ajustes > Horario."]),

 h1("3. Servicios y precios"),
 li([b("Cambiar un precio: "),"Servicios > toca el servicio > cambia \"Precio\" > Guardar."]),
 li([b("Poner una oferta: "),"escribe el precio anterior en \"Precio antes\" y saldrá tachado. Por ley debe ser el precio más bajo de los últimos 30 días."]),
 li([b("Añadir un servicio: "),"\"+ Nuevo servicio\": nombre, categoría, duración, precio, descripción y foto."]),
 li([b("Ocultar un servicio: "),"desactiva \"Visible en la web\" (no se borra)."]),
 p([b("Importante: "),"pon bien la duración de cada servicio; la agenda la usa para calcular los huecos libres."]),

 h1("4. Promociones y fotos"),
 li([b("Nueva promoción: "),"Promociones > \"+ Nueva\": título, condiciones y fechas de inicio y fin. Desaparece sola al terminar."]),
 li([b("Fotos: "),"usa fotos reales, con buena luz. El panel las optimiza solo. No uses fotos de otras webs y pide permiso si sale una clienta."]),

 h1("5. Ayuda"),
 table(["Si pasa esto…","Haz esto"],[
  ["No puedo entrar","Usa \"¿Olvidaste tu contraseña?\"."],
  ["Un cambio no se ve en la web","Revisa que pulsaste Guardar y recarga la página."],
  ["La clienta no recibió la confirmación","Revisa su correo en la cita y su carpeta de spam."],
  ["Un servicio no se puede reservar","Revisa que esté visible y tenga duración y precio."],
 ],[4000,5638]),
 gap(),
 li([b("Plan Esencial: "),"los cambios los haces tú gratis. Si hay un fallo técnico, escríbenos: 25 € por intervención (hasta 1 h)."]),
 li([b("Plan Profesional: "),"escríbenos por WhatsApp para cualquier duda, cambio (hasta 5 al mes) o problema, sin coste."]),
 p("Al escribirnos, envía una captura de pantalla y cuéntanos qué intentabas hacer."),
];

const doc=new Document({
 styles:{default:{document:{run:{font:F,size:22}}},paragraphStyles:[
  {id:"Heading1",name:"Heading 1",basedOn:"Normal",next:"Normal",quickFormat:true,run:{font:F,size:32,bold:true,color:ROSE},paragraph:{spacing:{before:360,after:160},keepNext:true,border:{bottom:{style:BorderStyle.SINGLE,size:6,color:ROSE,space:4}}}},
  {id:"Heading2",name:"Heading 2",basedOn:"Normal",next:"Normal",quickFormat:true,run:{font:F,size:26,bold:true,color:"333333"},paragraph:{spacing:{before:240,after:100},keepNext:true}}]},
 numbering:{config:[{reference:"bul",levels:[{level:0,format:LevelFormat.BULLET,text:"•",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:270}}}}]}]},
 sections:[{properties:{page:{margin:{top:1134,bottom:1134,left:1134,right:1134}}},
  footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:"Sonia Beauty Studio · Guía rápida del panel · Página ",size:16,color:"888888"}),new TextRun({children:[PageNumber.CURRENT],size:16,color:"888888"})]})]})},
  children:kids}]});
Packer.toBuffer(doc).then(buf=>fs.writeFileSync(require("path").join(__dirname,"..","Guia_Panel_Sonia_Beauty_Studio.docx"),buf));
