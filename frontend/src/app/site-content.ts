export const support = {
  email: 'servicioalcliente@puntadasdiosa.com',
  whatsappNumber: '+57 3148688564',
  whatsappUrl: 'https://wa.me/573148688564',
  hours: 'Lunes a viernes de 08:00 a.m. a 6:00 p.m.',
  closed: 'Sábados, domingos y festivos sin atención.',
};

interface ContentSection {
  title: string;
  text: string;
  source?: { label: string; url: string };
}

interface InformationPage {
  slug: string;
  title: string;
  intro: string;
  sections: readonly ContentSection[];
  contact?: boolean;
  questions?: boolean;
  cookieSettings?: boolean;
}

export const policyPages: readonly InformationPage[] = [
  {
    slug: 'politica-de-envios',
    title: 'Políticas de envíos',
    intro: 'Por ahora hacemos envíos solo a Cali y zonas cercanas.',
    contact: true,
    sections: [
      { title: 'Cobertura', text: 'Indica tu barrio, ciudad y dirección al hacer el pedido. Confirmamos por WhatsApp si podemos entregar en esa zona.' },
      { title: 'Costo y fecha de entrega', text: 'Acordamos contigo el costo del envío y la fecha estimada antes de confirmar la compra. Los plazos dependen del lugar de entrega y del tiempo de elaboración de cada pieza.' },
    ],
  },
  {
    slug: 'politica-de-devoluciones',
    title: 'Políticas de devoluciones',
    intro: 'Escríbenos si tienes una dificultad con un producto o quieres solicitar una devolución.',
    contact: true,
    sections: [
      { title: 'Cómo solicitar una revisión', text: 'Incluye el código de pedido, el producto y el motivo de tu solicitud. Si recibiste una pieza dañada o distinta a la acordada, puedes adjuntar fotos para facilitar la revisión. Evaluamos la solicitud conforme a la garantía legal y a los derechos aplicables.' },
      {
        title: 'Derecho de retracto',
        text: 'Si el retracto aplica, puedes solicitarlo dentro de los cinco días hábiles siguientes a la entrega. La ley contempla excepciones, como los bienes confeccionados según tus especificaciones o claramente personalizados.',
        source: { label: 'Estatuto del Consumidor, artículo 47', url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=44306' },
      },
    ],
  },
  {
    slug: 'politica-de-privacidad',
    title: 'Políticas de privacidad',
    intro: 'Usamos tus datos para gestionar tu solicitud de compra y la entrega de tu pedido.',
    contact: true,
    sections: [
      { title: 'Datos que recibe la tienda', text: 'Al registrar un pedido guardamos el nombre, la dirección de entrega, la nota y los productos seleccionados. Usamos estos datos para identificar el pedido, confirmar sus detalles, coordinar la entrega y atender tus consultas.' },
      { title: 'Pedidos por WhatsApp', text: 'Al continuar la compra, abrimos WhatsApp con un mensaje que incluye los datos del pedido. Puedes revisarlo antes de enviarlo. WhatsApp se rige por su propia política de privacidad.' },
      {
        title: 'Consultas sobre tus datos',
        text: 'Puedes solicitar acceso, actualización, rectificación o supresión de tus datos, y revocar tu autorización cuando corresponda. Escríbenos por los canales de atención e indica el código del pedido si lo tienes.',
        source: { label: 'Ley 1581 de 2012, artículo 8', url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981' },
      },
    ],
  },
  {
    slug: 'politica-de-uso-de-cookies',
    title: 'Políticas de uso de cookies',
    intro: 'Puedes aceptar o rechazar las cookies opcionales y cambiar tu elección desde esta página.',
    cookieSettings: true,
    sections: [
      { title: 'Cómo recordamos tu elección', text: 'Una cookie propia guarda tu preferencia durante 180 días. Tu navegador puede eliminarla antes. Si eso sucede, volverás a ver el aviso.' },
      { title: 'Cómo se conserva el carrito', text: 'El sitio guarda las cantidades del carrito en el almacenamiento local de tu navegador para que puedas recuperarlas al recargar. El carrito está disponible con cualquiera de las dos opciones.' },
      { title: 'Cookies opcionales', text: 'Actualmente, la tienda utiliza almacenamiento para el carrito y la preferencia de cookies. Si se incorporan cookies opcionales en el futuro, aquí se explicará su finalidad.' },
    ],
  },
  {
    slug: 'terminos-y-condiciones',
    title: 'Términos y condiciones',
    intro: 'Puntadas de Diosa elabora muñecos y accesorios navideños por encargo.',
    contact: true,
    sections: [
      { title: 'Productos y precios', text: 'Los precios se muestran en pesos colombianos. Las fotos y precios identificados como muestras son de referencia. Confirma con nosotros el modelo, sus características y el precio antes de finalizar la compra.' },
      { title: 'Confirmación del pedido', text: 'Al continuar, la tienda registra tu solicitud y genera un código. Envía el mensaje de WhatsApp para validar disponibilidad, precio, costo de envío, plazo y forma de pago. Tu pedido queda pendiente hasta que acordemos estos detalles.' },
      { title: 'Consultas y reclamos', text: 'Usa el correo de servicio al cliente o la línea de WhatsApp para consultar un pedido, reportar un problema o ejercer los derechos aplicables a tu compra.' },
    ],
  },
];

export const aboutPages: readonly InformationPage[] = [
  {
    slug: 'contactenos',
    title: 'Contáctenos',
    intro: 'Te atendemos por correo y WhatsApp para resolver dudas sobre cobertura, pedidos y entregas.',
    contact: true,
    sections: [],
  },
  {
    slug: 'sobre-nosotros',
    title: 'Sobre nosotros',
    intro: 'Puntadas de Diosa es un taller familiar de muñecos y accesorios navideños hechos a mano.',
    sections: [
      { title: 'Nuestro taller', text: 'La tienda nace del gusto de mamá por coser y crear piezas de tela para Navidad. Elaboramos cada pieza por encargo, desde los muñecos para decorar el hogar hasta las coronas y los colgantes.' },
    ],
  },
  {
    slug: 'preguntas-frecuentes',
    title: 'Preguntas frecuentes',
    intro: 'Resuelve dudas sobre los pedidos, los envíos y el pago.',
    questions: true,
    sections: [
      { title: '¿Cómo hago un pedido?', text: 'Agrega tus productos al carrito, ingresa tus datos de entrega y continúa con la compra. La tienda asigna un código y abre WhatsApp con el resumen para que lo revises y lo envíes.' },
      { title: '¿Dónde entregan?', text: 'Por ahora hacemos envíos solo a Cali y zonas cercanas. Confirma con nosotros la cobertura para tu dirección.' },
      { title: '¿Cuándo estará listo mi pedido?', text: 'Acordamos la fecha según las piezas seleccionadas, sus cantidades y el tiempo de elaboración disponible.' },
      { title: '¿Cómo se paga?', text: 'Acordamos la forma de pago por WhatsApp al confirmar el pedido.' },
    ],
  },
];
