export default function ReviewsSection() {
  const reviews = [
    {
      name: "Carlos Eduardo Silva",
      rating: 5,
      variant: "ÚNICO",
      comment: "Kit de ferramentas excelente! Completo e com maleta muito prática para organizar tudo. As ferramentas parecem bem resistentes para uso doméstico e pequenos reparos. Chegou antes do prazo e muito bem embalada. Recomendo!",
      image: "https://i.postimg.cc/T1qrtYcT/01-MALETA.webp"
    },
    {
      name: "Rodrigo Martins",
      rating: 5,
      variant: "ÚNICO",
      comment: "Melhor custo benefício que encontrei. O kit tem tudo que você precisa para o dia a dia em casa. A maleta é compacta e guarda tudo direitinho. Sparta é uma marca confiável. Valeu muito a pena!",
      image: "https://i.postimg.cc/0jdpV2Cy/02-MALETA.webp"
    },
    {
      name: "Roberto Almeida",
      rating: 5,
      variant: "ÚNICO",
      comment: "Comprei para deixar no carro e tem me ajudado muito. Ferramentas de boa qualidade e a maleta evita que as peças fiquem espalhadas. A entrega foi super rápida, parabéns à loja!",
      image: "https://i.postimg.cc/PJzmSrMf/03-MALETA.webp"
    },
    {
      name: "Paulo Henrique Santos",
      rating: 5,
      variant: "ÚNICO",
      comment: "Produto top! 129 peças que resolvem qualquer problema básico. O acabamento das ferramentas é muito bom. A maleta é resistente. Recomendo para quem quer um kit completo por um preço justo.",
      image: "https://i.postimg.cc/sx9pTDJ2/04-MALETA.webp"
    },
    {
      name: "Lucas Ferreira",
      rating: 5,
      variant: "ÚNICO",
      comment: "Surpreendido com a qualidade. Pelo valor, não esperava tanto, mas as ferramentas são ótimas. Muito útil para montar móveis e fazer reparos hidráulicos simples. Nota 10!",
      image: "https://i.postimg.cc/6qLdM5h3/05-MALETA.webp"
    }
  ];

  return (
    <div className="px-4 py-3" style={{ maxWidth: '428px' }}>
      <div className="text-base font-bold mb-2 text-black">
        Avaliações dos clientes (32)
      </div>
      
      <div className="flex items-center mb-3">
        <span className="text-[#ffb400] text-base">
          <i className="fas fa-star"></i>
        </span>
        <span className="text-[#ffb400] text-base">
          <i className="fas fa-star"></i>
        </span>
        <span className="text-[#ffb400] text-base">
          <i className="fas fa-star"></i>
        </span>
        <span className="text-[#ffb400] text-base">
          <i className="fas fa-star"></i>
        </span>
        <span className="text-[#ffb400] text-base">
          <i className="fas fa-star-half-alt"></i>
        </span>
        <span className="ml-2 text-black text-sm font-normal">
          4.6
        </span>
        <span className="ml-2 text-[#757575] text-sm font-normal">
          /5
        </span>
      </div>
      
      {reviews.map((review, index) => (
        <div key={index} className="mb-4">
          <div className="flex items-center text-sm text-[#757575] mb-2 font-normal">
            <span className="mr-2">
              {review.name}
            </span>
          </div>
          
          <div className="flex items-center mb-1">
            {[...Array(review.rating)].map((_, i) => (
              <span key={i} className="text-[#ffb400] text-sm">
                <i className="fas fa-star"></i>
              </span>
            ))}
          </div>
          
          <div className="text-sm text-[#757575] mb-1 font-normal">
            Item: {review.variant}
          </div>
          
          <div className="text-sm text-black mb-2 font-normal">
            {review.comment}
          </div>
          
          <div className="flex space-x-2 mb-2">
            <img 
              alt={`Foto do Kit Bota Masculina Adventure - avaliação ${index + 1}`}
              className="w-14 h-14 rounded object-cover border border-[#e0e0e0]" 
              height="56" 
              src={review.image}
              width="56"
            />
          </div>
        </div>
      ))}

      {/* Separador */}
      <div className="border-t-8 border-gray-100 my-4"></div>

      {/* Avaliações da Loja */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-black">
            Avaliações da loja (12,8 mil)
          </h3>
          <i className="fas fa-chevron-right text-gray-400 text-sm"></i>
        </div>

        <div className="flex gap-2 mb-4">
          <span className="bg-gray-100 text-black text-xs font-normal px-2.5 py-1 rounded">
            Embalagem de qualidade (1)
          </span>
          <span className="bg-gray-100 text-black text-xs font-normal px-2.5 py-1 rounded">
            Ótimo valor (1)
          </span>
        </div>
      </div>

      {/* Separador */}
      <div className="border-t-8 border-gray-100 mb-4"></div>

      {/* Info da Loja */}
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <img 
            src="https://raichu-uploads.s3.amazonaws.com/logo_busca-busca_8uXZzc.png"
            alt="Logo Busca Busca"
            className="w-12 h-12 rounded-full object-cover mr-3"
          />
          <div>
            <h4 className="text-sm font-bold text-black mb-0.5">
              Busca Busca
            </h4>
            <p className="text-xs text-gray-500">
              68.8K vendido(s)
            </p>
          </div>
        </div>
        <button className="bg-gray-100 text-black font-semibold text-xs px-5 py-1.5 rounded-md">
          Visitar
        </button>
      </div>
    </div>
  );
}
