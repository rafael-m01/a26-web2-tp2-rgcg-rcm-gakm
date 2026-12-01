//Generer par IA pour test
const utilisateursParDefaut = [
    {
        id: "4f0551942-772e-472f-aa45-52d95dec277e",
        nom: "Dupont",
        prenom: "Jean",
        email: "jean.dupont@example.com",
        password: "Password123!",
        role: "user",
        items: [
            {
                id:1,
                titre: "T-shirt",
                image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQRzu7CM7HJXdV3BBXeRxlCONemw9-51JtecL-2oV8_QA7IeclIxONmCsG8m61b9eFHUc2QS0PjjV1I-TWlg7YIDRcVNTtysx6CKMjCDEvIDhe-YCVVYD1b",
                description: "T-shirt bleu bluejays",
                etat: "occasion",
                unites: 50

            },
            {
                id:2,
                titre: "Console PlayStation 4",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF7GFK2nh-PKWfZopJO-DWcMrITEk2Kyz8o7e2DgWqwA&s=10",
                description: "PS4 Slim 500 Go avec deux manettes et 3 jeux, fonctionne parfaitement",
                etat: "bon",
                unites: 180
            },
            {
                id:3,
                titre: "Vélo",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm04JqDHvGueXGPNCAolDWQyAHlUbWoPJMmvKH1xLKvQ&s=10",
                description: "vélo rouge a vendre, comme neuf peu utilisé",
                etat: "très bon",
                unites: 600
            },
            {
                id:4,
                titre: "Table à café en bois",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4-FfN2ZXgUwhFwlk6QGkFacjejFgFBrfjL2gEj_ixMg&s=10",
                description: "Table basse rectangulaire en chêne rustique, légères égratignures sur le dessus",
                etat: "occasion",
                unites: 45
            },
            {
                id:5,
                titre: "Guitare acoustique",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRcRmfAAw8kb3-lPTpM2CW9qnuskxuLorbWfEXKQ-Pug&s=10",
                description: "Guitare Fender avec étui rigide et accordeur, idéales pour débutants",
                etat: "très bon",
                unites: 150
            }],
        wishList:[
            {
                id: 1,
                titre: "Moulin à café manuel",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdxtZ5phALRFCWOeECgmO7tOjsepvCQA2YNeoBIvxZqQ&s=10"
            },
            {
                id: 2,
                titre: "Cafetière à piston (French Press)",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrGG6GmJVH9ki4j6qMEMK_4Y8MQ8RDMhbIsqOi8J-1CQ&s=10"
            },
            {
                id: 3,
                titre: "Tasse isotherme en céramique",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTgg9HxeOjUzLx4ug6dtUTnUtnMJj3vlXCGDBUJctlNw&s"
            }
        ],
        droits: { proposer: true, contreProposer: true, accepte: false }
    },
    {
        id: "824c0759-5e51-48c8-a3bf-0073f2a6fd26",
        nom: "Martin",
        prenom: "Sophie",
        email: "sophie.martin@example.com",
        password: "SecurePassword456!",
        role: "user",
        items: [
            {
                id:1,
                titre: "Écran d'ordinateur 24 pouces",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5IIqlfJd3JbhKELjF1gH_bNbT5aA96_6xQVEOkMbaiw&s=10",
                description: "Moniteur Dell Full HD 1080p, entrées HDMI et VGA, parfait pour le télétravail",
                etat: "très bon",
                unites: 85

            },
            {
                id:2,
                titre: "Manoir / Maison de poupée",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeSC03aMyhZjjv89ZcW6-CQbCxXOAv_eRaaYMv7k7rLg&s=10",
                description: "Maison de poupée en bois KidKraft avec accessoires et meubles",
                etat: "bon",
                unites: 40
            },
            {
                id:3,
                titre: "Appareil photo reflex",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzL5r-_e7lmt_dn5YbUQ1qTrTRTMu3e81ViwfnNzGhqw&s=10",
                description: "Canon EOS Rebel T7 avec objectif 18-55mm, sac de transport et carte SD 32Go",
                etat: "très bon",
                unites: 250
            }],
        wishList:[
            {
                id: 1,
                titre: "Clavier mécanique sans fil",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3wRzoMRjWzmpUBS2TkC9VHNCkPMXSG2GE55dWrFDopg&s=10"
            },
            {
                id: 2,
                titre: "Lampe de bureau LED articulée",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm7LKYWub6a3H9ikazM10rwaCUeeZH_sdI7w42UiiFaw&s"
            },
            {
                id: 3,
                titre: "Support ergonomique pour ordinateur portable",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK1BZNHvu2H9i1U_DWNavnuWjnqT0dNdKFAdFqSSW1fw&s=10"
            },
            {
                id: 4,
                titre: "Tapis de souris XXL",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZjYmVXpoqVCobiJ2hTkHCDlx3Uwm9XS5c057F96-GuQ&s=10"
            },
            {
                id: 5,
                titre: "Casque antibruit actif",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJJjlGdqTUxba-tuvFpWqgkpsybSVB-9vXDmFK5LIA-g&s=10"
            }
        ],
        droits: { proposer: false, contreProposer: true, accepte: true }
    },
    {
        id: "248e9caf-c7a1-4ca8-825e-b07bbb390a2c",
        nom: "Lefebvre",
        prenom: "Thomas",
        email: "thomas.lefebvre@example.com",
        password: "MySecretKey789*",
        role: "admin"
    },
    {
        id: "5d7ab6a7-9496-4c4f-ad14-55ed9025501d",
        nom: "Durand",
        prenom: "Marie",
        email: "marie.durand@example.com",
        password: "MariePassword2024",
        role: "user",
        items: [
            {
                id:1,
                titre: "Enceinte portative JBL",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNqKNfjnzLJEmIpESuT12veff2EwuA3kwsFhlWJOpoMg&s=10",
                description: "Haut-parleur Bluetooth JBL Charge 4 résistant à l'eau, excellente autonomie",
                etat: "occasion",
                unites: 65

            },
            {
                id:2,
                titre: "Paires de patins à glace",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVX_TZTxU4znZstQSexv6sNZfaRptZf5MBDf_Nr6rG4Q&s=10",
                description: "Patins de hockey Bauer grandeur 9, lames récemment aiguisées",
                etat: "bon",
                unites: 35
            },
            {
                id:3,
                titre: "Machine à café Espresso",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJCbsXKpSL-hW0trkPzLf2AgqB1hROVdVrFYG1dLopLg&s=10",
                description: "Machine De'Longhi avec moussant à lait, détartrage récent effectué",
                etat: "très bon",
                unites: 490
            },
            {
                id:4,
                titre: "Casque d'écoute Bluetooth",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf_yQh00dcHkXxOrtoqLRWbzvekkoP_OrCFMSpn1-tLw&s=10",
                description: "Casque sans fil Sony noir avec réduction de bruit, boîte et câbles inclus",
                etat: "très bon",
                unites: 120
            }],
        wishList:[
            {
                id: 1,
                titre: "Sac à dos de randonnée 30L",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEqwJGtB1vxg7zRBUPyiDoHii5JhpWVkKb98SCg9LGsA&s=10"
            },
            {
                id: 2,
                titre: "Bâtons de marche télescopiques",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe0D1dtK_92JADIjnIpzLhQlbQU-7VGIfH56wiD4fUTw&s=10"
            },
            {
                id: 3,
                titre: "Gourde isotherme 1L",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2jg2KpROiV4LeJAPNJKCtsxnnR5IS_UQ1Ec9IAYIg-Q&s"
            },
            {
                id: 4,
                titre: "Chaussures de trail imperméables",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGl5F7hrVzcD0yrw_8Cv8il7ZAV-In--TSl3yiwVSCyg&s=10"
            }
        ],
        droits: { proposer: true, contreProposer: false, accepte: true }
    },
    {
        id: "d58962f7-34e7-4f0f-990e-df011d2a39a9",
        nom: "Moreau",
        prenom: "Lucas",
        email: "lucas.moreau@example.com",
        password: "AdminPower2026!",
        role: "admin"
    }
];
export default utilisateursParDefaut
