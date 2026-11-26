const capa = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const trailer = (id) => `https://youtube.com/watch?v=${id}`;


export const categories = [
    {
        title: "Épicos",
        items: [
            {
                img: capa("bLvqoHBptjg"),
                top10: true,
                badge: "Clássico",
                badgeColor: "red",
                progress: 65,
                youtube: trailer("bLvqoHBptjg")
            },
            {
                img: capa("cXg62-t8BWs"),
                progress: 20,
                youtube: trailer("cXg62-t8BWs")
            },
            {
                img: capa("zckJCxYxn1g"),
                top10: true,
                progress: 0,
                youtube: trailer("zckJCxYxn1g")
            },
            {
                img: capa("a06zxOyQrAs"),
                progress: 0,
                youtube: trailer("a06zxOyQrAs")
            }
        ]
    },
    {
        title: "Séries em Alta",
        items: [
            {
                img: capa("b9EkMc79ZSU"),
                top10: true,
                badge: "Nova temporada",
                badgeColor: "red",
                progress: 80,
                youtube: trailer("b9EkMc79ZSU")
            },
            {
                img: capa("HhesaQXLuRY"),
                top10: true,
                badge: "Premiada",
                badgeColor: "red",
                progress: 45,
                youtube: trailer("HhesaQXLuRY")
            },
            {
                img: capa("ndl1W4ltcmg"),
                badge: "Novo episódio",
                badgeColor: "red",
                progress: 0,
                youtube: trailer("ndl1W4ltcmg")
            },
            {
                img: capa("KPLWWIOCOOQ"),
                badge: "Novidade",
                badgeColor: "red",
                progress: 10,
                youtube: trailer("KPLWWIOCOOQ")
            }
        ]
    },
    {
        title: "Ficção & Ação para Maratonar",
        items: [
            {
                img: capa("zSWdZVtXT7E"),
                top10: true,
                badge: "4K Ultra HD",
                badgeColor: "red",
                progress: 90,
                youtube: trailer("zSWdZVtXT7E")
            },
            {
                img: capa("vKQi3bBA1y8"),
                top10: true,
                badge: "Clássico Sci-Fi",
                badgeColor: "red",
                progress: 0,
                youtube: trailer("vKQi3bBA1y8")
            },
            {
                img: capa("EXeTwQWrcwY"),
                top10: true,
                badge: "Favorito",
                badgeColor: "red",
                progress: 50,
                youtube: trailer("EXeTwQWrcwY")
            },
            {
                img: capa("8g18jFHCLXk"),
                badge: "Lançamento",
                badgeColor: "red",
                progress: 0,
                youtube: trailer("8g18jFHCLXk")
            }
        ]
    }
];
