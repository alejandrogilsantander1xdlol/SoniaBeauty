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
const tip=(t)=>callout([new Paragraph({children:[new TextRun({text:"Consejo: ",bold:true,color:ROSE}),new TextRun(t)]})]);
const kids=[
 new Paragraph({spacing:{before:2200,after:200},alignment:AlignmentType.CENTER,children:[new TextRun({text:"Sonia Beauty Studio",font:F,size:56,bold:true,color:ROSE})]}),
 new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:200},children:[new TextRun({text:"Guía de uso del panel de control",size:32})]}),
 new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:1000},children:[new TextRun({text:"Cómo gestionar tu web y tus citas desde el móvil",size:22,color:"666666"})]}),
 new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun("Contenido")]}),
 p("Haz clic en cualquier sección para ir directamente a ella."),
 new Table({width:{size:W,type:WidthType.DXA},columnWidths:[3400,6238],rows:[
  new TableRow({tableHeader:true,children:[tc(new Paragraph({children:[new TextRun({text:"Sección",bold:true,color:"FFFFFF",size:20})]}),3400,2),tc(new Paragraph({children:[new TextRun({text:"De qué trata",bold:true,color:"FFFFFF",size:20})]}),6238,2)]}),
  ...[["1. Entrar al panel","Dirección, usuario, contraseña y cómo recuperarla."],
      ["2. Tus citas","Ver la agenda, crear, mover, cancelar y marcar ausencias."],
      ["3. Horario, festivos y vacaciones","Bloquear días u horas para que nadie reserve."],
      ["4. Servicios y precios","Cambiar precios, poner ofertas, añadir u ocultar servicios."],
      ["5. Categorías","Ordenar y renombrar las secciones del catálogo."],
      ["6. Promociones","Publicar y retirar tus Super Promos."],
      ["7. Fotos","Subir fotos de tus trabajos para que se vean bien y carguen rápido."],
      ["8. Fichas de clientas","Historial y alergias (solo plan Profesional)."],
      ["9. Seguridad y buenas prácticas","Contraseña, datos de clientas y errores a evitar."],
      ["10. Problemas frecuentes y soporte","Qué hacer si algo no funciona y cuándo escribirnos."]
  ].map(([t,d],i)=>new TableRow({children:[tc(new Paragraph({children:[new InternalHyperlink({anchor:"sec"+t.split(".")[0],children:[new TextRun({text:t,style:"Hyperlink",color:ROSE,bold:true,size:20})]})]}),3400,i%2),tc(new Paragraph({children:[new TextRun({text:d,size:20})]}),6238,i%2)]}))
 ]}),
 gap(),
 callout([new Paragraph({children:[new TextRun({text:"Nota: ",bold:true,color:ROSE}),new TextRun("los nombres de botones y menús de esta guía pueden variar ligeramente en la versión final. Al entregar la web actualizaremos la guía con capturas de pantalla reales de tu panel.")]})]),
 new Paragraph({children:[new PageBreak()]}),

 h1("1. Entrar al panel"),
 p("El panel es tu zona privada de la web. Funciona desde el navegador del móvil o del ordenador; no hay que instalar nada."),
 ...steps([["Abre el navegador (Chrome o Safari) y entra en ",b("tudominio.es/panel"),"."],"Escribe tu correo y tu contraseña (te las enviamos el día de la entrega).",["Pulsa ",b("Entrar"),"."]]),
 p([b("Acceso rápido: "),"en el móvil, abre el menú del navegador y elige \"Añadir a pantalla de inicio\". Tendrás un icono del panel junto a tus apps, sin instalar nada."]),
 p([b("¿Olvidaste la contraseña? "),"pulsa \"¿Olvidaste tu contraseña?\" en la pantalla de acceso y recibirás un enlace en tu correo para crear una nueva."]),

 h1("2. Tus citas"),
 h2("Ver la agenda"),
 p("Al entrar verás las citas de hoy. Puedes cambiar a vista de día, semana o mes. Cada cita muestra la hora, la clienta, el servicio y su teléfono."),
 h2("Crear una cita a mano (cuando te reservan por teléfono o en persona)"),
 ...steps([["Pulsa ",b("+ Nueva cita"),"."],"Elige el servicio: la duración se calcula sola.","Elige día y hora entre los huecos libres.","Escribe el nombre, teléfono y correo de la clienta.",["Pulsa ",b("Guardar"),". La clienta recibirá la confirmación igual que si hubiera reservado online."]]),
 h2("Mover o cancelar una cita"),
 ...steps(["Toca la cita en la agenda.",["Pulsa ",b("Cambiar fecha")," para elegir otro hueco, o ",b("Cancelar")," para anularla."],"La clienta recibe un aviso automático del cambio."]),
 h2("Marcar una ausencia"),
 p("Si una clienta no se presenta, abre la cita y pulsa \"No se presentó\". Así queda en su historial y podrás aplicar tu política de cancelación."),
 tip("revisa la agenda cada mañana y cada noche: es la mejor forma de evitar sorpresas."),

 h1("3. Horario, festivos y vacaciones"),
 h2("Cambiar tu horario habitual"),
 ...steps([["Ve a ",b("Ajustes > Horario"),"."],"Cambia las horas de apertura y cierre de cada día o marca un día como cerrado.","Guarda. La web solo ofrecerá huecos dentro de ese horario."]),
 h2("Bloquear un día o unas horas"),
 ...steps([["En la agenda, pulsa ",b("Bloquear horario"),"."],"Elige el día (o varios días, para vacaciones) y las horas.","Añade un motivo si quieres (solo lo ves tú) y guarda."]),
 p([b("Importante: "),"bloquear un horario no cancela las citas que ya existían en esas horas. Muévelas o cancélalas antes."]),

 h1("4. Servicios y precios"),
 h2("Cambiar el precio de un servicio"),
 ...steps([["Ve a ",b("Servicios"),"."],"Busca el servicio y tócalo.",["Cambia el campo ",b("Precio")," y pulsa ",b("Guardar"),". El cambio se ve en la web al momento."]]),
 h2("Poner un servicio en oferta"),
 p("Escribe el nuevo precio en \"Precio\" y el precio anterior en \"Precio antes\": la web lo mostrará tachado. Para quitar la oferta, deja \"Precio antes\" vacío."),
 p([b("Ojo con la ley: "),"en España, el precio tachado debe ser el precio más bajo que tuvo el servicio en los 30 días anteriores a la rebaja."]),
 h2("Añadir un servicio nuevo"),
 ...steps([["Pulsa ",b("+ Nuevo servicio"),"."],"Rellena: nombre, categoría, duración, precio, descripción, pasos del tratamiento y beneficios.","Sube una foto (ver sección 7).",["Pulsa ",b("Guardar"),". Ya se podrá reservar online."]]),
 h2("Ocultar o eliminar un servicio"),
 p("Si dejas de ofrecer un servicio por un tiempo, desactiva \"Visible en la web\": no se borra y puedes volver a activarlo. Elimínalo solo si no lo vas a ofrecer nunca más."),
 tip("la duración es lo más importante: si es más corta de lo real, la agenda te dará citas encadenadas sin tiempo suficiente."),

 h1("5. Categorías"),
 p("Tus servicios están en 8 categorías (Manicura, Pedicura, Depilación, Cejas y pestañas, Maderoterapia colombiana, Higiene facial, Spa y Super Promo). En \"Servicios > Categorías\" puedes:"),
 li("Cambiar el nombre de una categoría."),
 li("Cambiar el orden en que aparecen en la web, arrastrándolas."),
 li("Crear una categoría nueva para un tipo de servicio nuevo."),

 h1("6. Promociones"),
 ...steps([["Ve a ",b("Promociones > + Nueva promoción"),"."],"Escribe el título (ej. \"Manicura + pedicura semipermanente 45 €\") y las condiciones.",["Indica la ",b("fecha de inicio y de fin"),": la promoción desaparecerá sola cuando termine."],"Elige los servicios incluidos y guarda."]),
 p("Recuerda escribir las condiciones claras, por ejemplo: \"No incluye retirada de producto ni decoraciones\"."),

 h1("7. Fotos"),
 li("Usa fotos reales de tus trabajos y de tu salón: generan más confianza que las de internet."),
 li("Hazlas con buena luz natural, fondo limpio y el móvil en horizontal o cuadrado."),
 li("El panel reduce el peso de la foto automáticamente para que la web siga cargando rápido."),
 li("No uses fotos de otras webs o de Instagram de otros centros: pueden tener derechos de autor."),
 li("Si sale el rostro de una clienta, pídele permiso por escrito antes de publicarla."),

 h1("8. Fichas de clientas (plan Profesional)"),
 p("Cada clienta que reserva tiene su ficha con historial de citas, servicios realizados, notas, alergias y contraindicaciones."),
 ...steps([["Ve a ",b("Clientas"),", busca por nombre o teléfono y abre su ficha."],"Añade notas tras cada cita (productos usados, reacciones, preferencias).","Antes de tratamientos como Dermapen o dermaplaning, revisa alergias y el consentimiento firmado."]),
 p([b("Datos de salud: "),"las alergias y contraindicaciones son datos protegidos por el RGPD. No los compartas por WhatsApp ni hagas capturas de pantalla de las fichas."]),

 h1("9. Seguridad y buenas prácticas"),
 li("Usa una contraseña larga y única, y no la compartas. Si trabaja otra profesional contigo, pídenos un usuario propio para ella."),
 li("Cierra sesión si usas un ordenador o móvil que no es tuyo."),
 li("Mantén coherentes el horario y los precios de la web, Google e Instagram."),
 li("No borres citas pasadas: forman parte del historial de tus clientas."),
 li("Si una clienta pide que borres sus datos, escríbenos: hay que hacerlo según el RGPD."),

 h1("10. Problemas frecuentes y soporte"),
 table(["Problema","Qué hacer"],[
  ["No puedo entrar al panel","Usa \"¿Olvidaste tu contraseña?\". Comprueba que escribes bien la dirección y el correo."],
  ["Un cambio no se ve en la web","Recarga la página o ábrela en otra pestaña. Revisa que pulsaste Guardar."],
  ["Una clienta no recibió la confirmación","Revisa que su correo está bien escrito en la cita y que no está en la carpeta de spam."],
  ["Aparecen huecos que no quiero ofrecer","Revisa tu horario y bloquea esas horas (sección 3)."],
  ["Un servicio no aparece para reservar","Revisa que está \"Visible en la web\" y tiene duración y precio."],
 ],[3600,6038]),
 gap(),
 h2("Cuándo escribirnos"),
 li([b("Plan Esencial: "),"los cambios de contenido los haces tú desde el panel sin coste. Si la web tiene un fallo técnico o necesita una actualización, escríbenos: cada intervención tiene un coste de 25 €."]),
 li([b("Plan Profesional: "),"escríbenos por WhatsApp para cualquier duda, cambio (hasta 5 al mes) o problema técnico, sin coste adicional."]),
 p([b("Al escribirnos, envía: "),"qué intentabas hacer, qué pasó y una captura de pantalla. Así lo resolvemos antes."]),
];

const doc=new Document({
 styles:{default:{document:{run:{font:F,size:22}}},paragraphStyles:[
  {id:"Heading1",name:"Heading 1",basedOn:"Normal",next:"Normal",quickFormat:true,run:{font:F,size:32,bold:true,color:ROSE},paragraph:{spacing:{before:360,after:160},keepNext:true,border:{bottom:{style:BorderStyle.SINGLE,size:6,color:ROSE,space:4}}}},
  {id:"Heading2",name:"Heading 2",basedOn:"Normal",next:"Normal",quickFormat:true,run:{font:F,size:26,bold:true,color:"333333"},paragraph:{spacing:{before:240,after:100},keepNext:true}}]},
 numbering:{config:[{reference:"bul",levels:[{level:0,format:LevelFormat.BULLET,text:"•",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:270}}}}]}]},
 sections:[{properties:{page:{margin:{top:1134,bottom:1134,left:1134,right:1134}}},
  footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:"Sonia Beauty Studio · Guía del panel de control · Página ",size:16,color:"888888"}),new TextRun({children:[PageNumber.CURRENT],size:16,color:"888888"})]})]})},
  children:kids}]});
Packer.toBuffer(doc).then(buf=>fs.writeFileSync(require("path").join(__dirname,"..","Guia_Panel_Sonia_Beauty_Studio.docx"),buf));
