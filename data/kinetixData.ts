import type { FjFigure } from './fjFigures'

export const motionComparison = {
  title: 'Fig. 5. Three models of protein motion.',
  legend: 'In these simulations, green dots are proteins and orange hexagons are fixed enzymes.',
  panels: [
    {
      name: 'solution',
      width: 480,
      height: 440,
      title: 'Diffusion in solution',
      alt: 'Green dots move through a three-dimensional volume around fixed orange hexagons.',
      text: 'In three dimensions, a protein that appears to touch an enzyme may pass above or below it.',
    },
    {
      name: 'membrane',
      width: 480,
      height: 300,
      title: 'Diffusion on a membrane',
      alt: 'Green dots wander across a flat grid among fixed orange hexagons.',
      text: 'On a surface, random motion can bring the protein back to the same enzyme many times.',
    },
    {
      name: 'helical-track',
      width: 704,
      height: 242,
      title: 'Motion along a helical track',
      alt: 'Green dots follow a helical path past enzymes on a curved surface.',
      text: 'The protein passes enzymes in sequence but may never reach those far from the track.',
    },
  ],
}

interface KinetixSection {
  id: string
  navLabel: string
  title: string
  paragraphs: string[]
  question?: string
  figure: FjFigure | 'motion'
}

// The static figures are from slides 6, 9 and 11 of Internal-Final-Ver.pptx.
// The three animations in the motion comparison come from slide 7.
const sections: KinetixSection[] = [
  {
    id: 'rationale',
    navLabel: 'Proteins in motion',
    title: 'Why study proteins in motion?',
    paragraphs: [
      'In the Golgi, the order of enzyme reactions can change the sugar chain, or glycan, on a protein ([Osman et al., 1996](https://pubmed.ncbi.nlm.nih.gov/8955158/)). In a microfluidic device, [Steuerwald et al. (2014)](https://pubmed.ncbi.nlm.nih.gov/25008788/) showed that moving shuttles could collect molecules in sequence.',
      '[Liu et al. (2026)](https://pubmed.ncbi.nlm.nih.gov/43050540/) described a moving belt beneath the outer membrane of *F. johnsoniae*. We think a protein’s route along the surface could influence which enzymes it meets, while its glycan could determine which enzymes can act.',
    ],
    figure: {
      id: 'kinetix-figure-2',
      layout: 'single',
      images: [
        {
          src: '/static/images/research/kinetix/surface-motion-model.png',
          width: 1388,
          height: 1138,
          label: '',
          alt: 'Short segments of a moving belt carry surface proteins along a helical path around a bacterial cell.',
        },
      ],
      captionTitle: 'Fig. 2. A model of surface motion.',
      caption:
        'In this model, short segments carry proteins along the cell. [Liu et al. (2026), Fig. 3B](https://pmc.ncbi.nlm.nih.gov/articles/PMC13781117/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).',
    },
  },
  {
    id: 'starting-glycan',
    navLabel: 'Sugar chains at one site',
    title: 'Can one site carry different sugar chains?',
    paragraphs: [
      '[Veith et al. (2023)](https://pubmed.ncbi.nlm.nih.gov/37162352/) identified 226 glycoproteins in *F. johnsoniae*, yet one O-linked glycan predominated. [Makrydaki et al. (2024)](https://pubmed.ncbi.nlm.nih.gov/38321209/) produced a variety of N-linked glycans in vitro. We want to know whether a single O-linked site could also support different chains.',
    ],
    question: 'Would both versions of the protein retain their original activity?',
    figure: {
      id: 'kinetix-figure-3',
      layout: 'single',
      images: [
        {
          src: '/static/images/research/kinetix/attached-sugar-chain.png',
          width: 718,
          height: 252,
          label: '',
          alt: 'A row of blue circles extends from two red circles attached to a protein.',
        },
      ],
      captionTitle: 'Fig. 3. A sugar chain on a protein.',
      caption:
        'The red circles mark the part closest to the protein. The blue circles show the rest of the chain.',
    },
  },
  {
    id: 'surface-transport',
    navLabel: 'Routes after secretion',
    title: 'Where do proteins go after secretion?',
    paragraphs: [
      'A secreted protein may enter the surrounding liquid, stay in one place on the cell, or move along its surface. [Paillat et al. (2025)](https://pubmed.ncbi.nlm.nih.gov/41238734/) linked these destinations to protein sorting. [Nakane et al. (2013)](https://pubmed.ncbi.nlm.nih.gov/23781102/) observed the surface protein SprB following an apparently helical path.',
    ],
    question: 'Could a protein take a different route while carrying the same starting glycan?',
    figure: {
      id: 'kinetix-figure-4',
      layout: 'single',
      images: [
        {
          src: '/static/images/research/kinetix/destinations-after-secretion.png',
          width: 1977,
          height: 911,
          label: '',
          alt: 'Orange proteins move along the surface, while turquoise proteins are released or stay attached.',
        },
      ],
      captionTitle: 'Fig. 4. Three possible destinations.',
      caption:
        'The orange protein travels along the cell surface. The turquoise protein can stay attached or enter the surrounding liquid.',
    },
  },
  {
    id: 'enzyme-encounters',
    navLabel: 'Encounters with enzymes',
    title: 'Does motion lead to more reactions?',
    paragraphs: [
      'On a model membrane, [Bai et al. (2025)](https://pubmed.ncbi.nlm.nih.gov/40554482/) found that protein cleavage slowed as nearby substrate ran out. Active transport could bring fresh substrate within reach, but contact might be brief. In a separate system, [Zhang et al. (2016)](https://pubmed.ncbi.nlm.nih.gov/28004753/) found no speed advantage from placing two enzymes closer together.',
    ],
    question:
      'When a moving protein passes an enzyme, does it stay within reach long enough to react?',
    figure: 'motion',
  },
  {
    id: 'final-glycan',
    navLabel: 'Reaction order',
    title: 'What sets the order of reactions?',
    paragraphs: [
      'An early modification can affect what happens next. [Bachert and Linstedt (2013)](https://pubmed.ncbi.nlm.nih.gov/23046148/) found that a sugar shielded a protein from cleavage in a Golgi sensor. We wonder whether a sugar chain could also block or expose sites on a bacterial surface.',
    ],
    question:
      'If a protein met the same enzymes in reverse order, would it end up with a different sugar chain?',
    figure: {
      id: 'kinetix-figure-6',
      layout: 'single',
      images: [
        {
          src: '/static/images/research/kinetix/branched-sugar-chain.png',
          width: 1548,
          height: 280,
          label: '',
          alt: 'A protein carries a short sugar chain on the left and a longer, branched chain on the right.',
        },
      ],
      captionTitle: 'Fig. 6. A possible change in the sugar chain.',
      caption: 'The drawing shows how enzymes might turn a short chain into a branched one.',
    },
  },
  {
    id: 'project-goals',
    navLabel: 'Measuring success',
    title: 'How would we measure success?',
    paragraphs: [
      'To see whether motion matters, we would ask how fast a product forms and how much of it accumulates. Counting encounters alone cannot tell us either.',
      'Our goal is for two copies of the same protein to retain their original activity and gain distinct functions. We could track one by its label and identify the other by the molecule it binds.',
    ],
    figure: {
      id: 'kinetix-figure-7',
      layout: 'single',
      images: [
        {
          src: '/static/images/research/kinetix/fluorescence-over-time.png',
          width: 898,
          height: 498,
          label: '',
          alt: 'Five views of a fading green signal appear above a graph of fluorescence decreasing over time.',
        },
      ],
      captionTitle: 'Fig. 7. Following a reaction over time.',
      caption:
        'In a study by [Bai et al. (2025)](https://pmc.ncbi.nlm.nih.gov/articles/PMC12235624/), green fluorescence near a membrane faded as an enzyme cut a protein.',
    },
  },
]

const kinetix = {
  heading: 'One protein, multiple fates',
  intro: [
    'Could one protein become two useful products? One copy might carry a label we can track. Another might carry a sugar chain that a specific partner recognizes.',
    'In KINETIX, my final-year project, we ask how a protein’s journey to and across the surface of *Flavobacterium johnsoniae* might shape the outcome. Our starting point is the bacterium’s type IX secretion system (T9SS).',
  ],
  caption:
    'The turquoise protein carries a short sugar chain to the surface, where it could encounter enzymes in the yellow region.',
  sections,
}

export default kinetix
