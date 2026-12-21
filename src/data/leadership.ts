export interface LeadershipProfile {
  id: string;
  name: string;
  designation: string;
  biography: string;
  photo?: string;
  linkedin?: string;
}

export const DIRECTORS: LeadershipProfile[] = [
  {
    id: 'director-1',
    photo: '/images/directors/Gemini_Generated_Image_137e64ace27453df.png',
    name: 'Vijayaraj Biju S.R.',
    designation: 'Chairman & Managing Director',
    biography: 'Vijayaraj Biju S.R. is the Chairman and Managing Director of SRB Elevates Private Limited and a respected entrepreneur with more than 35 years of leadership in South India’s construction and real estate sector. In 1989 he founded SRA Group in Bangalore, which has grown into a trusted name in construction and property development across residential, commercial and institutional projects. Under his leadership the group has expanded across Karnataka, Tamil Nadu and Kerala, with ventures including SRA Homes, SRA Constructions, SRA Developers and SRA Precast Solutions. His approach rests on transparency, quality and disciplined execution, from land acquisition and planning through to timely project delivery. At SRB Elevates, he provides strategic leadership and capital direction for a technology-enabled career ecosystem that trains healthcare and nursing professionals and places them internationally. He also serves as a Director of POLAR Group, supporting its growth in garment care and industrial laundry. He holds a Diploma in Civil Engineering from Dayananda Sagar Institute of Technology, Bangalore, and received an honorary doctorate in 2013 from the Open International University for the Construction Industry, Colombo. His honours include the Bharat Vibhushan Puraskar (2024), the Indian Icons Award (2023), the Best Builder Award (2015) and the Star of Asia Award (2014).',
  },
  {
    id: 'director-5',
    photo: '/images/directors/Gemini_Generated_Image_2854ed3d16d1ab76(1).png',
    name: 'Rajeev Aalinkeel',
    designation: 'Chief Financial Officer & Chief Strategic Officer',
    biography: 'Rajeev Aalinkeel is the Chief Financial Officer and Chief Strategic Officer of SRB Elevates Private Limited, with nearly four decades of experience in family business, manufacturing, multinational operations and entrepreneurship. Born in Mangad, Kannur, he began his career in 1985 managing his family’s textile business and petrol pump. In 1995 he founded his own garments manufacturing and interlining fabric business in Kerala. From 2000 to 2020 he headed Procurement and Operations for a Dubai-based multinational dealing in garments, FMCG and packaging, negotiating supply agreements with partners across Asia, the Middle East and Europe. On returning to Kerala, he founded POLAR Drycleaning and Laundry in Ernakulam in 2023, where he serves as Managing Director. At SRB Elevates, he leads the company’s strategic growth planning and acts as its main liaison with Central and State Government bodies on schemes, incentives and policy programmes. He also draws on his international procurement experience to support the company’s global employer partnerships and placement network. His wide commercial network across Kerala and the UAE, and his hands-on experience of building businesses at every scale, make him a valued member of the leadership team.',
  },
  {
    id: 'director-2',
    photo: '/images/directors/Gemini_Generated_Image_e1a6323f5b462e3f.png',
    name: 'Shibu Itty Mathew',
    designation: 'Chief Executive Officer & Chief Academic Officer',
    biography: 'Shibu Itty Mathew is the Chief Executive Officer and Chief Academic Officer of SRB Elevates Private Limited, bringing more than two decades of experience in higher education, language training, leadership and public service. He is the Founder and Managing Director of SPEAK International, a language training institution in Ranni and Cochin offering IELTS, OET and German programmes for students and professionals preparing for global careers. Earlier, he spent over six years as Assistant Professor of Management Studies at MACFAST, Tiruvalla, where he led the college’s outreach and entrepreneurship programmes. He was also the first Station Coordinator of Radio MACFAST 90.4, Kerala’s first campus-based community radio. Before entering academia, he held sales leadership roles at ICICI Prudential Life Insurance and HDFC Standard Life Insurance. He holds an MBA in Marketing and Human Resource Management, in which he secured Rank at Bharathiar University, and a B.Sc. in Physics from Mahatma Gandhi University, and he is UGC-NET qualified. He is currently pursuing a Ph.D. in Consumer Behaviour at Bharathiar University. He chairs the Ethical Committee of Pushpagiri Medicity, Thiruvalla, and has held leadership roles in several community organisations. In 2015 he won the United Nations Academic Impact International Diversity Contest.',
  },
  {
    id: 'director-3',
    photo: '/images/directors/Gemini_Generated_Image_2bb7ed26594c5a17(1).png',
    name: 'Rajesh R',
    designation: 'Chief Technical Officer & Chief Digital Marketing Officer',
    biography: 'Rajesh R is the Chief Technical Officer and Chief Digital Marketing Officer of SRB Elevates Private Limited and an experienced technology strategist and cybersecurity leader. He served 16.5 years in the Indian Army in senior information technology, communications and cryptography roles, managing secure military communication networks and technical teams. During his service he supported the Indian Army, the Indian Navy and defence intelligence units, earning commendations from the Chief of Staff Committee and senior commanders. He went on to co-found Cybios Technology Private Limited as Chief Technology Officer, leading teams of more than 20 people and overseeing five products in areas such as AI-based enterprise systems, HR platforms and industrial IoT. As Co-Founder and CTO of Trio TechLab, he built a 15-member security team and led the development of secure mail and online examination systems. Rajesh holds a Master of Computer Applications and an MA in Human Resource Management, and is currently a PhD scholar. He completed postgraduate studies in Cryptography at the Military College of Telecommunication Engineering, where he was a gold medallist in Database Management. His certifications include CCNA, Microsoft Certified Technology Specialist and EC-Council Ethical Hacking, along with training in data science and machine learning from IIT Madras. At SRB Elevates, he brings secure technology, AI-led product development and disciplined execution to the company’s digital platforms and outreach.',
  },
  {
    id: 'director-4',
    photo: '/images/directors/Gemini_Generated_Image_b39830bf048bd2a0.png',
    name: 'Sooraj V P',
    designation: 'Chief Human Resource Officer & Chief Operating Officer',
    biography: 'Sooraj V P is the Chief Human Resource Officer and Chief Operating Officer of SRB Elevates Private Limited, with more than 21 years of leadership experience. This includes over 17 years of service in the Indian Army, where he held leadership roles in human resource management, training, technical operations and cybersecurity. He managed teams of up to 30 personnel, oversaw personnel governance, welfare and readiness, and designed structured training and capability development programmes. His service earned commendations from the Chief of Staff Committee, the General Officer Commanding – Central Command and the Additional Director General – Signal Intelligence. He has since spent more than four years in executive roles, including as Co-Founder, Chief Human Resources Officer and Chief Operating Officer of Cybios Technology Private Limited. There he built HR frameworks, hiring strategies and performance systems, and led cross-functional teams of more than 30 people across operations, cybersecurity and delivery. He holds a BA in English and a Diploma in Cryptology, completed postgraduate studies in Cryptography at the Military College of Telecommunication Engineering, and is pursuing an MBA in Human Resources. At SRB Elevates, he brings military discipline, people leadership and a sharp operational focus to building a team ready for growth.',
  },
];

export const ADVISORS: LeadershipProfile[] = Array.from({ length: 5 }, (_, index) => ({
  id: `advisor-${index + 1}`,
  name: `Advisor ${index + 1}`,
  designation: 'Area of expertise',
  biography: 'Add a concise professional introduction covering this person’s expertise, experience and advisory contribution to LUMEA Group.',
}));
