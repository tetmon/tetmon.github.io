import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import Image from "next/image";
import { DINish } from "../fonts";

const members = [
  {
    name: 'Christopher Forno',
    title: 'Co-founder',
    description: `
    For two decades, Chris has built and led global software engineering teams for some of the world's largest websites. He has extensive experience with big data, DevOps, cybersecurity, and full-stack development.
    <br/>  <br/>
    He worked as a software engineer in California for Tom's Hardware, DeviantArt, and the Yucaipa Companies. In Asia he has consulted for Lazada, Global Fashion Group, and L Catterton.
    `,
    file: 'about/chris.jpeg'
  },
  {
    name: 'Yinghan Hu',
    title: 'Co-founder',
    description: `
    Yinghan started his career at GIC before holding management and strategy roles at government-linked corporations. He currently volunteers with 10x1000, a global philanthropic joint initiative by International Finance Corporation (IFC) and Ant Financial.
    <br/>  <br/>
    Yinghan graduated from Oxford University with a BA and MA in Jurisprudence.
    `,
    file: 'about/yinghan.jpeg'
  },
  {
    name: 'Sir Nigel Shadbolt',
    title: 'Advisor',
    description: `
    Sir Nigel Shadbolt is the Chair of AI@Oxford Research, a role to champion and coordinate Oxford’s world-class research in artificial intelligence (AI). He is also Executive Chair of the Open Data Institute, which he co-founded with Sir Tim Berners-Lee.
    <br/>  <br/>
    He is a Fellow of the Royal Society and the Royal Academy of Engineering, and a Fellow and former President of the British Computer Society. He was knighted in 2013 for ‘services to science and engineering’.
    `,
    file: 'about/nigel.jpeg'
  }
]

export default function about(props: any) {
  return (
    <main>
      <Navbar />
      <section className='grid grid-cols-18 pt-14 md:pt-24'>
        <div className="col-span-full px-6 md:px-10 lg:px-14 xl:px-56">
          <h1 className={`${DINish.className} text-4xl font-semibold leading-11 md:text-center lg:text-5xl`}>EdgeSet is trusted by Industry Leaders</h1>
          <p className={`${DINish.className} max-w-3xl py-8 text-left text-base leading-7 text-gray-600  md:m-auto md:text-center md:text-lg`}>
            Tetmon’s EdgeSet eliminates the need for ETL or a traditional data warehouse. EdgeSet create a virtual representation of all your data centrally, then fetches the data from the edges when you require it.
          </p>
          <div className="grid gap-10 py-8 md:grid-cols-3 md:gap-16">
            {
              members.map((member, index) => {
                return (
                  <div key={index}>
                    <Image src={member.file} alt={member.name} width={160} height={160} className="grayscale" />
                    <h3 className={`${DINish.className} pt-4 text-xl font-medium tracking-tight`}>{member.name}</h3>
                    <p className={`${DINish.className} text-sm font-medium tracking-tight`}>{member.title}</p>
                    <div className={`${DINish.className} py-5`} dangerouslySetInnerHTML={{ __html: member.description }}></div>
                  </div>
                )
              })
            }
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
