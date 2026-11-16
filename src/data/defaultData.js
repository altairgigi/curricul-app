const defaultData = [
  {
    id: "gen-sec",
    type: "general",
    title: "Introduzione",
    data: {
      firstName: "Mario",
      lastName: "Rossi",
      description: "Sviluppatore Full-Stack con oltre 4 anni di esperienza nella progettazione e scalabilità di applicazioni web moderne. Specializzato nell'ecosistema JavaScript, realizzo backend efficienti con Node.js e interfacce dinamiche con React. Esperto nell'uso di Docker per l'ottimizzazione dei processi di deployment e containerizzazione.",
      email: "mariorossi98@gmail.com",
      phone: "+39 1234 56789",
      address: "Corso Italia, 181",
      city: "Milano (MI)"
    }
  },

  {
    id: "edu-sec",
    type: "education",
    title: "Istruzione",
    data: [
      {
        id: "edu_1",
        school: "Politecnico di Milano",
        title: "Laurea Magistrale in Ingegneria Informatica",
        dateBegin: "2020-10-01",
        dateEnd: "2022-08-01",
        ongoing: false,
        grade: "110 e lode"
      },
      {
        id: "edu_2",
        school: "Università degli Studi di Milano",
        title: "Laurea in Informatica",
        dateBegin: "2020-10-01",
        dateEnd: "2017-10-01",
        ongoing: false,
        grade: "107"
      },
      {
        id: "edu_3",
        school: "Istituto Tecnico Industriale 'G. Marconi'",
        title: "Diploma di Tecnico Informatico",
        dateBegin: "2012-09-01",
        dateEnd: "2017-07-01",
        ongoing: false,
        grade: "77"
      }
    ]
  },

  {
    id: "exp-sec",
    type: "experience",
    title: "Carriera",
    data: [
      {
        id: "exp_1",
        company: "WeDev Srl",
        role: "Junior Fullstack Developer",
        description: "Sviluppo e manutenzione di applicativi web JavaScript con React e Node.js",
        dateBegin: "2023-02-01",
        dateEnd: "",
        ongoing: true
      },
      {
        id: "exp_2",
        company: "WeDev Srl",
        role: "Stagista Web Developer",
        description: "Creazione e manutenzione di siti web con HTML e CSS e applicativi web based in JavaScript",
        dateBegin: "2022-02-01",
        dateEnd: "2023-02-01",
        ongoing: false
      }
    ]
  },

  {
    id: "ski-sec",
    type: "skills",
    title: "Competenze",
    data: [
      {
        id: "ski_1",
        skill: "HTML/CSS"
      },
      {
        id: "ski_2",
        skill: "JavaScript"
      },
      {
        id: "ski_3",
        skill: "React"
      },
      {
        id: "ski_4",
        skill: "Node.js"
      },
      {
        id: "ski_5",
        skill: "Docker"
      },
      {
        id: "ski_6",
        skill: "CI/CD"
      },
      {
        id: "ski_7",
        skill: "GitLab"
      }
    ]
  }
];

export default defaultData;