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
const FORM_URL=process.env.FORM_URL||"https://docs.google.com/forms/d/e/1FAIpQLSfdleDw3FB2LpqVEOtMw0vhTKFN4Y3LMxdscLN2QSEijzd1hQ/viewform";
const formLink=(size)=>FORM_URL?new ExternalHyperlink({link:FORM_URL,children:[new TextRun({text:"ABRIR EL FORMULARIO",style:"Hyperlink",bold:true,size:size||24})]}):new TextRun({text:"[ENLACE DEL FORMULARIO]",bold:true,color:"C00000",size:size||24});
const BS={style:BorderStyle.SINGLE,size:12,color:ROSE};
const callout=(children)=>new Table({width:{size:W,type:WidthType.DXA},columnWidths:[W],rows:[new TableRow({children:[new TableCell({width:{size:W,type:WidthType.DXA},margins:{top:200,bottom:200,left:240,right:240},shading:{type:ShadingType.CLEAR,fill:LIGHT,color:"auto"},borders:{top:BS,bottom:BS,left:BS,right:BS},children})]})]});
const tc=(para,w,m)=>new TableCell({width:{size:w,type:WidthType.DXA},margins:{top:90,bottom:90,left:110,right:110},shading:m===2?{type:ShadingType.CLEAR,fill:ROSE,color:"auto"}:m===1?{type:ShadingType.CLEAR,fill:LIGHT,color:"auto"}:undefined,children:[para]});
const blank=(w)=>new TableCell({width:{size:w,type:WidthType.DXA},children:[new Paragraph(""),new Paragraph("")]});
const fill=(head,items,widths)=>table(head,items.map(r=>[...r,...Array(head.length-r.length).fill("")]),widths);
const q=(t)=>[li(t),new Paragraph({spacing:{after:160},indent:{left:540},border:{bottom:{style:BorderStyle.DOTTED,size:6,color:"999999",space:1}},children:[new TextRun(" ")]})];
const cat=(name,rows)=>[h2(name),table(["Servicio","Precio","Antes","Qué incluye"],rows,[2700,1000,1000,4938]),gap()];
const steps=(arr,start)=>arr.map((t,i)=>new Paragraph({spacing:{after:80},indent:{left:540,hanging:300},children:[new TextRun({text:(i+(start||1))+". ",bold:true,color:ROSE}),...(Array.isArray(t)?t:[t]).map(x=>typeof x==="string"?new TextRun(x):x)]}));
const rowsCat=(cat,items)=>[[cat,"",""],...items];
const catTable=(groups)=>{
 const widths=[5600,2000,2038];
 const cell=(t,i,opts={})=>new TableCell({width:{size:widths[i],type:WidthType.DXA},columnSpan:opts.span,margins:{top:60,bottom:60,left:100,right:100},shading:opts.fill?{type:ShadingType.CLEAR,fill:opts.fill,color:"auto"}:undefined,children:[new Paragraph({children:[new TextRun({text:t,bold:!!opts.bold,color:opts.color,size:19})]})]});
 const rows=[new TableRow({tableHeader:true,children:["Servicio","Precio","Antes"].map((t,i)=>cell(t,i,{bold:true,color:"FFFFFF",fill:ROSE}))})];
 groups.forEach(([cat,items])=>{
  rows.push(new TableRow({children:[new TableCell({columnSpan:3,width:{size:W,type:WidthType.DXA},margins:{top:60,bottom:60,left:100,right:100},shading:{type:ShadingType.CLEAR,fill:LIGHT,color:"auto"},children:[new Paragraph({children:[new TextRun({text:cat,bold:true,color:ROSE,size:20})]})]})]}));
  items.forEach(r=>rows.push(new TableRow({children:r.map((t,i)=>cell(t,i))})));
 });
 return new Table({width:{size:W,type:WidthType.DXA},columnWidths:widths,rows});
};
const TOC=[["1. Qué te proponemos","La web, la agenda de citas y lo que incluye cada plan."],
 ["2. Planes y precios","Esencial (lo gestionas tú) y Profesional (lo gestionamos por ti)."],
 ["3. Tu catálogo","Tus 37 servicios y precios por categoría."],
 ["4. Asistente con IA","Ejemplos de respuestas (plan Profesional)."],
 ["5. Lo que conviene saber","Palabras clave, Google y aspectos legales."],
 ["6. Cómo empezamos","Formulario obligatorio, pagos y entrega en menos de 15 días."],
 ["7. Guía para aparecer en Google","Acciones sencillas para mantener tu posicionamiento."]];
const kids=[
 new Paragraph({spacing:{before:1800,after:200},alignment:AlignmentType.CENTER,children:[new TextRun({text:"Sonia Beauty Studio",font:F,size:56,bold:true,color:ROSE})]}),
 new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:200},children:[new TextRun({text:"Propuesta de página web con agenda de citas online",size:28})]}),
 new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:200},children:[new TextRun({text:"Plaza Mayor, 3 · 19110 Mondéjar (Guadalajara) · Noviembre de 2026",size:22,color:"666666"})]}),
 gap(),
 callout([
  new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:120},children:[new TextRun({text:"PARA EMPEZAR, SOLO NECESITAMOS QUE RESPONDAS ESTE FORMULARIO",bold:true,color:ROSE,size:24})]}),
  new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:120},children:[formLink(26)]}),
  new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:"No hace falta devolver este documento. 15–20 minutos desde el móvil.",size:20})]}),
 ]),
 gap(),
 new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun("Contenido")]}),
 new Table({width:{size:W,type:WidthType.DXA},columnWidths:[3400,6238],rows:[
  new TableRow({tableHeader:true,children:[tc(new Paragraph({children:[new TextRun({text:"Sección",bold:true,color:"FFFFFF",size:20})]}),3400,2),tc(new Paragraph({children:[new TextRun({text:"De qué trata",bold:true,color:"FFFFFF",size:20})]}),6238,2)]}),
  ...TOC.map(([t,d],i)=>new TableRow({children:[tc(new Paragraph({children:[new InternalHyperlink({anchor:"sec"+t.split(".")[0],children:[new TextRun({text:t,style:"Hyperlink",color:ROSE,bold:true,size:20})]})]}),3400,i%2),tc(new Paragraph({children:[new TextRun({text:d,size:20})]}),6238,i%2)]}))
 ]}),
 new Paragraph({children:[new PageBreak()]}),

 h1("1. Qué te proponemos"),
 p("Hoy tu catálogo vive en WhatsApp: funciona, pero no aparece en Google y cada reserva depende de que respondas un mensaje. Te proponemos una web propia, rápida y elegante, donde tus clientas ven tus servicios y reservan solas, a cualquier hora, sin descargar nada."),
 li([b("Catálogo: "),"tus servicios por categorías, con descripción, precio en euros y ofertas."]),
 li([b("Agenda online: "),"la clienta elige servicio, día y hora libres. La cita aparece sola en tu Google Calendar y la clienta recibe confirmación y recordatorio por correo."]),
 li([b("Panel de control: "),"desde tu móvil cambias precios, servicios y promociones, y gestionas tus citas."]),
 li([b("Aparece en Google: "),"web programada a medida, rápida y preparada para Google y para buscadores con IA (SEO y GEO)."]),
 li([b("En español e inglés, "),"con horario, ubicación y botón de WhatsApp."]),
 p([b("Con el plan Profesional, además: "),"un asistente con IA que responde las dudas de tus clientas 24/7, recordatorios también por WhatsApp, ficha de clientas y nosotros nos ocupamos del mantenimiento."]),

 h1("2. Planes y precios"),
 table(["","Esencial: lo gestionas tú","Profesional: lo gestionamos por ti"],[
  ["Pago único de entrega","205 € (800.000 COP)","399 € (1.554.943 COP)"],
  ["Mensualidad","Sin mensualidad","38 €/mes (150.000 COP)"],
  ["Web, catálogo, agenda, panel, Google Calendar, SEO","Sí","Sí"],
  ["Recordatorios de cita","Correo","Correo + WhatsApp"],
  ["Asistente con IA 24/7","—","Sí"],
  ["Ficha de clientas y fidelización (opcional)","—","Sí"],
  ["Idiomas","Español + inglés","Español + inglés + 1"],
  ["Mantenimiento y copias de seguridad","—","Incluido"],
  ["Cambios y reparaciones técnicas","Cambios: tú, en el panel|Reparaciones: 25 € (hasta 1 h)","Hasta 5 cambios al mes y reparaciones incluidas"],
 ],[3600,2900,3138]),
 p("Tipo de cambio de referencia: 1 € = 3.897,10 COP (26/11/2026). Los servicios se pagan en el salón: la web no cobra online."),
 h2("Costes anuales (ambos planes)"),
 table(["Concepto","Coste/año"],[
  ["Dominio (.es)","10–25 €"],
  ["Hosting en la UE (incluye base de datos, correos automáticos y certificado de seguridad)","60–150 €"],
  ["Total aproximado","70–175 €"],
 ],[7138,2500]),
 p("Se pagan al coste real del proveedor, por 1, 2 (−10 %) o 4 años (−20 %)."),
 h2("Bueno saber"),
 li("La mensualidad del Profesional cubre la IA, el mantenimiento, los mensajes de WhatsApp (Meta cobra céntimos por mensaje) y el soporte."),
 li("Puedes empezar con el Esencial y pasar al Profesional pagando solo la diferencia de la entrega."),
 li("No incluye publicidad de pago (Google Ads, Instagram, Facebook): se paga a la plataforma y se cotiza aparte."),

 h1("3. Tu catálogo"),
 p("Tus servicios y precios actuales, con las 8 categorías de tu WhatsApp. En la web cada uno tendrá foto, descripción y botón para reservar. El precio \"Antes\" se mostrará tachado (por ley, debe ser el más bajo de los 30 días anteriores)."),
 catTable([
  ["Manicura",[["Manicura tradicional","16 €","18 €"],["Manicura semipermanente","19 €","21 €"],["Manicura semipermanente dipping gel","26 €","28 €"],["Extensión de uñas (acrygel, gel, acrílico)","32 €","35 €"],["Relleno acrílico / gel","19 €","21 €"],["Retirar esmalte semipermanente","6 €","7 €"],["Retirada completa de acrílico / gel","10 €","13 €"],["Manicura caballero tradicional","18 €","20 €"],["Manicura caballero semipermanente","19 €","21 €"]]],
  ["Pedicura",[["Pedicura express tradicional","15 €","17 €"],["Pedicura express semipermanente","16 €","18 €"],["Pedicura completa tradicional","24 €","26 €"],["Pedicura completa semipermanente","31 €","33 €"],["Pedicura caballero clásica","26 €","28 €"],["Pedicura caballero semipermanente","27 €","29 €"],["Retirar semipermanente pies","7 €","8 €"],["Reconstruir o alargar uña rota (pie)","5 €","6 €"]]],
  ["Depilación",[["Cejas con hilo","10 €","—"],["Labios con hilo","7 €","—"],["Cara completa con hilo","22 €","—"],["Axilas con cera","7 €","8 €"],["Medio brazo con cera","11 €","—"],["Brazos enteros con cera","16 €","—"],["Medias piernas con cera","15 €","—"],["Piernas enteras con cera","23 €","25 €"],["Ingles con cera (bikini)","15 €","16 €"],["Ingles con cera (integral)","20 €","21 €"]]],
  ["Cejas y pestañas",[["Laminado y diseño de cejas","20 €","22 €"],["Lifting de pestañas","22 €","—"]]],
  ["Maderoterapia colombiana",[["Maderoterapia facial","25 €","—"],["Maderoterapia corporal","40 €","45 €"]]],
  ["Higiene facial",[["Higiene facial","35 €","—"],["Limpieza facial con dermaplaning","45 €","—"],["Higiene facial profunda (microdermoabrasión)","55 €","60 €"],["Higiene facial nutritiva (Dermapen)","65 €","—"]]],
  ["Spa",[["Spa de manos","56 €","59 €"],["Spa de pies","65 €","67 €"]]],
 ]),
 gap(),
 p([b("Super Promo: "),"tus promociones actuales vencen el 30 de noviembre; en la web pondremos las que nos indiques en el formulario."]),

 h1("4. Asistente con IA (plan Profesional)"),
 p("Un botón flotante que responde a tus clientas 24/7, en su idioma, y las lleva a reservar. Se configura con tu información; estas respuestas son ejemplos que validarás tú:"),
 table(["La clienta pregunta","El asistente responde (ejemplo)"],[
  ["¿El dermaplaning hace que el vello salga más grueso?","No, es un mito: el vello vuelve a crecer igual."],
  ["¿Qué diferencia hay entre pedicura express y completa?","La completa añade cutícula, durezas, exfoliación e hidratación."],
  ["¿Abrís el domingo?","No. De lunes a sábado de 10:00 a 20:00 en Plaza Mayor 3, Mondéjar."],
  ["Do you speak English?","Yes! I can help you choose a treatment and book online."],
 ],[4600,5038]),
 p("No da consejos médicos: ante embarazo, alergias o problemas de piel recomienda consultarte antes de reservar."),

 h1("5. Lo que conviene saber"),
 table(["Palabra","Qué significa"],[
  ["Dominio","El nombre de tu web (ej. soniabeautystudio.es, según disponibilidad). Queda a tu nombre."],
  ["Hosting","El servidor donde vive tu web, en la Unión Europea."],
  ["Panel de control","Tu zona privada para gestionar citas, precios y promociones."],
  ["SEO / GEO","Aparecer en Google y en buscadores con IA cuando buscan tus servicios cerca de Mondéjar."],
  ["API","Conexión de tu web con otros servicios: Google Calendar, IA, WhatsApp."],
  ["RGPD","Ley de protección de datos: la web incluye aviso legal, privacidad y cookies."],
 ],[2600,7038]),
 gap(),
 li("Los datos de tus clientas se guardan protegidos; las alergias de la ficha (plan Profesional) son datos de salud y requieren su consentimiento."),
 li("Para activar WhatsApp en el Profesional, Meta verifica tu número y puede tardar unos días; mientras tanto, los recordatorios salen por correo."),

 h1("6. Cómo empezamos"),
 callout([
  new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:120},children:[new TextRun({text:"1. Responde el formulario (obligatorio)",bold:true,color:ROSE,size:26})]}),
  new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:120},children:[formLink(26)]}),
  new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:"Todas las preguntas son obligatorias. El plazo de entrega empieza cuando lo envías.",size:20})]}),
 ]),
 gap(),
 ...steps(["Envíanos fotos y vídeos de tu salón y tus trabajos (por WhatsApp, Drive o correo).","Paga el 50 % de la entrega para empezar; el otro 50 % al publicar.",[b("Semana 1: "),"diseño y primera versión con catálogo y agenda."],[b("Semana 2: "),"panel, Google Calendar, recordatorios (y en el Profesional, IA y WhatsApp), revisión contigo y publicación."]],2),
 p([b("Entrega: "),"tu web funcionando en menos de 15 días desde que respondes el formulario."]),

 h1("7. Guía para aparecer en Google"),
 p("15 minutos a la semana marcan la diferencia:"),
 li([b("Pide reseñas: "),"al terminar cada cita, envía el enlace de reseñas de Google por WhatsApp."]),
 li([b("Responde todas las reseñas "),"mencionando el servicio y Mondéjar."]),
 li([b("Sube fotos reales "),"de tus trabajos a tu ficha de Google cada semana."]),
 li([b("Publica una novedad al mes "),"en Google (promociones, huecos libres)."]),
 li([b("Mismos datos en todas partes: "),"nombre, horario y teléfono iguales en Google, la web e Instagram."]),
 li([b("Nunca compres reseñas: "),"Google las detecta y penaliza."]),
];

const doc=new Document({
 styles:{default:{document:{run:{font:F,size:22}}},paragraphStyles:[
  {id:"Heading1",name:"Heading 1",basedOn:"Normal",next:"Normal",quickFormat:true,run:{font:F,size:32,bold:true,color:ROSE},paragraph:{spacing:{before:360,after:160},keepNext:true,border:{bottom:{style:BorderStyle.SINGLE,size:6,color:ROSE,space:4}}}},
  {id:"Heading2",name:"Heading 2",basedOn:"Normal",next:"Normal",quickFormat:true,run:{font:F,size:26,bold:true,color:"333333"},paragraph:{spacing:{before:240,after:100},keepNext:true}}]},
 numbering:{config:[{reference:"bul",levels:[{level:0,format:LevelFormat.BULLET,text:"•",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:270}}}}]}]},
 sections:[{properties:{page:{margin:{top:1134,bottom:1134,left:1134,right:1134}}},
  footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:"Sonia Beauty Studio · Propuesta web · Página ",size:16,color:"888888"}),new TextRun({children:[PageNumber.CURRENT],size:16,color:"888888"})]})]})},
  children:kids}]});
Packer.toBuffer(doc).then(buf=>fs.writeFileSync(require("path").join(__dirname,"..","Propuesta_Sonia_Beauty_Studio.docx"),buf));
