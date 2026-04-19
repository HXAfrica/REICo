import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';
import ContentImgSide from '@/components/ui/content-img-side';
import Logo from '@/components/ui/logo';
import BannerImg from '../../../public/build/assets/img/banner-img.png';
import BackgroundImg from '../../../public/build/assets/img/city-background.png';
import RegForm from '@/components/ui/RegForm';
import TextParallaxContent from '@/components/ui/TextParallaxContent';
import { FiArrowUpRight } from 'react-icons/fi';
import Header2 from '@/components/ui/header2';
import HeroVideo from '@/components/ui/HeroVideo';
import BackgroundVideo2 from '../../assets/video/reico-promo-video-2.mp4';
import IntroBg from "../../assets/img/intro-bg.jpg";
import LandlordBg from "../../assets/img/landlord-bg.jpg";
import RentBg from "../../assets/img/rent-bg.jpg";
import SavingsBg from "../../assets/img/savings-bg.jpg";
import InvestBg from "../../assets/img/investments-bg.jpg";
import LoanBg from "../../assets/img/loan-bg.jpg";
import FAQsBg from "../../assets/img/faqs-bg.jpg";
import Footer2 from '@/components/ui/foot-section';
import RegCTA from '@/components/ui/reg-cta';
import { DrawCircleText } from '@/components/ui/draw-circle-text';
import { ArrowDownCircleIcon, ArrowRight, CheckCircle2Icon, CheckIcon, ChevronDown, HouseIcon, LaptopMinimalCheckIcon, MedalIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import FancyCard from '@/components/ui/fancy-card';


const ExampleContent = () => (
    <div className="z-10 relative rounded-t-4xl 2xl:container bg-white mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 pb-24 pt-12 md:grid-cols-12">
        <h2 className="col-span-1 text-3xl font-bold md:col-span-4">
            Additional content explaining the above card here
        </h2>
        <div className="col-span-1 md:col-span-8">
            <p className="mb-4 text-xl text-neutral-600 md:text-2xl">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi,
                blanditiis soluta eius quam modi aliquam quaerat odit deleniti minima
                maiores voluptate est ut saepe accusantium maxime doloremque nulla
                consectetur possimus.
            </p>
            <p className="mb-8 text-xl text-neutral-600 md:text-2xl">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium
                reiciendis blanditiis aliquam aut fugit sint.
            </p>
            <button className="w-full rounded bg-neutral-900 px-9 py-4 text-xl text-white transition-colors hover:bg-neutral-700 md:w-fit">
                Learn more <FiArrowUpRight className="inline" />
            </button>
        </div>
    </div>
);

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage().props;

    const [visible, setVisible] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const divRef = useRef(null);
    
    const [openIndex, setOpenIndex] = useState(null);

    const [isExpanded, setIsExpanded] = useState(false);
    const [openVisionTab, setOpenVisionTab] = useState(false);
    const [openMissionTab, setOpenMissionTab] = useState(false);
    const [openValuesTab, setOpenValuesTab] = useState(false);
    
    const toggleContent = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const cards = [
        {
            title: 'Normal Savings',
            content: "REICo Normal Savings is open to everyone who wants to save daily, weekly, or monthly from the comfort of their location or business, without visiting the bank, and access their funds whenever needed",
        },
        {
            title: 'Savings with Interest',
            content: "Start with as little as N1000 daily and watch your money grow. Choose a plan that fits you; 3 months, 6 months or 1 year and earn interest on your savings. The longer you save the more you earn. Saving has never been this simple yet so rewarding.",
        },
        {
            title: 'Choplife Savings',
            content: "Save daily, weekly, or monthly towards your favourite festive season and receive food items worth your full savings at the end. You can subscribe to our: Ramadan Basket, Eid Fitr Journey, Easter Basket, Xmas Journey. No debt, no pressure, just easy, flexible savings and full rewards delivered when it matters the most. Start your journey today and ChopLife, season after season.",
        },
        {
            title: 'Kiddies Savings',
            content: "Give your child the gift of thoughtful planning. With as little as N300,000 saved over a year, you unlock exciting rewards like birthday cakes and customised gifts to celebrate your child’s special day. Planning for a newborn? Start saving ahead, we’ll help you welcome your bundle of joy with ease. It’s not just savings. It’s love wrapped in preparation.",
        }
    ];

    const loans = [
        {
            title: 'Business Loan (MSME)',
            content: "Convenient financing for Micro, Small & Medium Enterprises. Perfect for registered business owners looking to boost cash flow and expand operations. Features: * Competitive interest rates, * Flexible repayment cycle, * Loan amount based on business turnover, * Flexible collateral and tenor",
        },
        {
            title: 'Salary Loan',
            content: "Get access to funds before payday. Ideal for salary earners who need to handle urgent expenses with ease and convenience. Features: * Fast access to funds, * Loan based on your net salary, * Repayment tied to your salary schedule, * Flexible terms and stress-free service",
        },
        {
            title: 'Asset to Cash Loan',
            content: "Turn your high-value assets (like vehicles or jewelry) into instant cash without the wait. Perfect for high-net-worth individuals needing quick funding. Features * Cash in less than 24 hours, * No long approval process, * Transparent, short-term financing, * Flexible terms and high returns",
        }
    ];

    const investments = [
        {
            title: 'Amaka Plan',
            content: "Looking for high returns? The Amaka Plan is designed for investors ready to commit ₦5 million and above. Enjoy up to 28% annual return, Ideal for long-term wealth growth, Backed by reliable, cooperative-managed ventures",
        },
        {
            title: 'Fixed Deposit',
            content: "Prefer a more flexible option? Our Fixed Deposit offers: 24% guaranteed annual return. 12% biannual returns, Lower entry point(500k minimum), Peace of mind with secure and transparent management,  Let your money work for you safely, steadily, and profitably. Join us today and invest with ease",
        },
        {
            title: 'Halal Plan',
            content: "A Shariah-compliant and trusted way to grow your money. We invest strictly in Halal, ethical ventures. Earnings come through profit-sharing (no interest/riba),with returns ranging from 20% to 32%. Secure, transparent, and guided by integrity, the Halal Plan is ideal for investors seeking ethical growth. Join us today and invest with confidence and conscience.",
        }
    ];

    const faqsData = [
        {
            title: "WHAT CAN MAKE ME ELIGIBLE TO BORROW ?",
            content: "You must be a businessman or woman with good financial records, a salary earner, and a contractor with an NGO or government Agency. You must be 20 years and above.",
        },
        {
            title: "HOW DO I APPLY FOR A LOAN, SAVE AND INVEST?",
            content: "There are two (2) ways you can apply for a loan: (1)Come to our office to be attended to (2) Call our contact line for an account officer",
        },
        {
            title: "ARE THERE MINIMUM AND MAXIMUM AMOUNT THAT CAN BE BORROWED",
            content: "Yes, the minimum is N50,000 while the maximum is dependent on the borrower’s financial capability.",
        },
        {
            title: "CAN I GET EXTENSION ON MY LOAN REPAYMENT PERIOD?",
            content: "No! Unless on exceptional cases permitted by the management.",
        },
        {
            title: "WHAT IS THE MEANUNG OF DTI?",
            content: "It means debt to income ratio. It is the percentage of your monthly income that goes towards paying debts. It is used to determine your ability to repay a loan.",
        }
    ];


    const HeroTitle = () => (
        <>
            <p className="mb-2 text-center text-xl md:mb-4 md:text-3xl">One of Nigeria's</p>
            <h1 className="text-center text-5xl  bg-clip-text text-transparent bg-linear-to-r from-green-500 via-lime-500 to-lime-400 font-extrabold md:text-7xl lg:text-8xl mb-5">Most {<DrawCircleText circleText="Reliable" className="bg-clip-text text-transparent bg-linear-to-r from-green-500 via-lime-500 to-lime-400" />} </h1>
            <p className="mb-2 text-center text-xl md:mb-4 md:text-2xl uppercase tracking-[0.32em] md:leading-14 ">Multipurpose Cooperative</p>
            {/* <div class="h-[3px] w-50 my-1 bg-gradient-to-l from-transparent to-green-600"></div> */}
        </>
    );

    const AboutSection = () => (
        <div id="about" className="z-10 relative shadow-2xl rounded-t-4xl 2xl:container bg-white mx-auto px-6 pb-12 pt-6 md:px-10 md:pb-24 md:pt-12 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-12">
            <div className="col-span-1 md:col-span-4">
                <h2 className="text-4xl lg:text-6xl font-bold mb-5">About REICo</h2>
                <div className="h-1 w-80 my-1 bg-linear-to-l from-transparent to-green-600"></div>
            </div>
            <div className={`col-span-1 md:col-span-8 overflow-hidden line-clamp-6 ${isExpanded ? 'line-clamp-none' : ''}`}>
                <p className="text-3xl mb-5 md:mb-6 md:text-4xl text-green-600 font-bold ">Discover Who We Are</p>
                <p className="mb-4 text-sm sm:text-[1rem] text-neutral-600">
                    REICO Multipurpose Cooperative Society Ltd is <span className="font-bold">a real estate investment cooperative,</span> registered as an independent member-owned cooperative society, founded to engage in <span className="font-bold italic">real estate investment, wealth creation, and business financing</span>.
                </p>
                <p className="mb-8 text-sm sm:text-[1rem] text-neutral-600 ">
                    REICO Multipurpose Cooperative Society is a registered Money Lending Company, established to enhance and promote small & medium scale business owners, as well as low income earners in Nigeria.
                </p>
                <p className="mb-8 text-sm sm:text-[1rem] text-neutral-600 ">
                    REICO Multipurpose Cooperative Society can be considered as a business entity with a social purpose. It is regulated through the Co-operative Societies Act. We are a membership organization advancing the economic interests of its members and encouraging thrift and lifestyle changes, together lending to a more progressive community.
                </p>
            </div>
            <div className="w-full group absolute bottom-3 sm:bottom-6 flex justify-center">
                <button onClick={() => setIsExpanded(!isExpanded)} className="flex text-green-500 font-normal text-sm sm:text-[1rem] items-center ">
                    <ArrowDownCircleIcon className={`w-6 h-6 mr-2 group-hover:scale-75 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    <span className="text-gray-700 group-hover:italic">{isExpanded ? 'Show Less' : 'Read More'}</span>
                </button>
            </div>

        </div>
    );

    const ObjectivesSection = () => (

        <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
            <div className="max-w-xl mb-5 md:mx-auto text-center lg:max-w-2xl md:mb-12">
                <h2 className="max-w-lg md:mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-lime-500 sm:text-4xl md:mx-auto">
                    <span className="relative inline-block">
                        <svg
                            viewBox="0 0 52 24"
                            fill="currentColor"
                            className="absolute top-0 left-0 z-0 hidden w-32 -mt-8 -ml-20 text-blue-gray-100 lg:w-32 lg:-ml-28 lg:-mt-10 sm:block"
                        >
                            <defs>
                                <pattern
                                    id="df31b9f6-a505-42f8-af91-d2b7c3218e5c"
                                    x="0"
                                    y="0"
                                    width=".135"
                                    height=".30"
                                >
                                    <circle cx="1" cy="1" r=".7" />
                                </pattern>
                            </defs>
                            <rect
                                fill="url(#df31b9f6-a505-42f8-af91-d2b7c3218e5c)"
                                width="52"
                                height="24"
                            />
                        </svg>
                        <span className="relative">Our</span>
                    </span>{' '}
                    objective
                </h2>
                <p className="text-base text-white md:text-5xl uppercase tracking-[0.32em] leading-14">
                    To finance:
                </p>
            </div>
            <div className="flex-col items-center justify-center bg-white p-10 rounded-4xl sm:grid gap-5 sm:row-gap-10 sm:grid-cols-3">
                <div className="flex-col items-center mb-4 sm:mb-0 justify-center text-center sm:border-r border-gray-200 sm:pr-10 ">
                    <div className="flex justify-self-center items-center justify-center w-16 h-16 sm:mb-4 rounded-full bg-indigo-50/50 text-green-500 sm:mx-auto sm:w-24 sm:h-24">
                        {<HouseIcon className="w-12 h-12 sm:w-14 sm:h-14" />}
                    </div>
                    <h6 className="font-semibold text-2xl leading-10 text-gray-600">Real Estate</h6>
                </div>
                <div className="flex-col items-center mb-4 sm:mb-0 justify-center text-center sm:border-r border-gray-200 sm:pr-10">
                    <div className="flex justify-self-center items-center justify-center w-16 h-16 sm:mb-4 rounded-full bg-indigo-50/50 text-green-500 sm:mx-auto sm:w-24 sm:h-24">
                        {<LaptopMinimalCheckIcon className="w-12 h-12 sm:w-14 sm:h-14" />}
                    </div>
                    <h6 className="font-semibold text-2xl leading-10 text-gray-600">SMEs</h6>
                </div>
                <div className="text-center">
                    <div className="flex justify-self-center items-center justify-center w-16 h-16 sm:mb-4 rounded-full bg-indigo-50/50 text-green-500 sm:mx-auto sm:w-24 sm:h-24">
                        {<MedalIcon className="w-12 h-12 sm:w-14 sm:h-14" />}
                    </div>
                    <h6 className="font-semibold text-2xl leading-10 text-gray-600">Empowerment</h6>
                </div>
            </div>
        </div>

    );

    const VisionMisionValues = () => (
       
    <div className=" relative bg-white shadow-2xl rounded-t-4xl 2xl:container mx-auto grid max-w-5xl -mt-50 px-10 mb-10 pb-10 pt-12 ">
        <h1 className="text-4xl lg:text-6xl font-thin mb-10 text-center">Your Financial and Real Estate Investment Partner</h1>
      <div className="flex-col md:grid gap-8 row-gap-5 lg:grid-cols-2">
        
        <div className="relative p-px overflow-hidden transition duration-300 transform border rounded shadow-sm hover:scale-105 group hover:shadow-xl">
          <div className="relative p-5 bg-white rounded-4xl cursor-pointer">
            <div onClick={()=>setOpenVisionTab(!openVisionTab) } className="flex justify-between lg:items-center">              
              <h6 className="font-semibold leading-5 sm:text-2xl text-green-500">Our Vision</h6>
              <ChevronDown className={`w-6 h-6 ml-2 text-gray-400 transition-transform ${openVisionTab ? 'rotate-180' : ''}`} />
            </div>
            <p className={`mb-2 pt-5 text-sm sm:text-[1rem] text-gray-900 ${openVisionTab ? 'block' : 'hidden'}`}>
              To be the most preferred Pan – African Foremost Real Estate Service cooperative Provider
            </p>
            
          </div>
        </div>

        <div className="relative p-px overflow-hidden transition duration-300 transform border rounded shadow-sm hover:scale-105 group hover:shadow-xl">
          <div className="relative p-5 bg-white rounded-sm">
            <div onClick={() => setOpenMissionTab(!openMissionTab) } className="flex cursor-pointer justify-between lg:items-center">              
              <h6 className="font-semibold leading-5 sm:text-2xl text-green-500">Our Mission</h6>
              <ChevronDown className={`w-6 h-6 ml-2 text-gray-400 transition-transform ${openMissionTab ? 'rotate-180' : ''}`} />
            </div>
            <p className={`mb-2 pt-5 text-sm sm:text-[1rem] text-gray-900 ${openMissionTab ? 'block' : 'hidden'}`}>
              Creating a community to include all and enhance participation in the real estate industry to provide solutions to its perennial problems.
            </p>
            
          </div>
        </div>

        <div className="relative col-span-2 p-px overflow-hidden transition duration-300 transform border rounded shadow-sm hover:scale-105 group hover:shadow-xl">
          <div className="relative p-5 bg-white rounded-sm">
            <div onClick={() => setOpenValuesTab(!openValuesTab)} className="flex cursor-pointer justify-between lg:items-center">              
              <h6 className="font-semibold leading-5 sm:text-2xl text-green-500">Our Core Values</h6>
                <ChevronDown className={`w-6 h-6 ml-2 text-gray-400 transition-transform ${openValuesTab ? 'rotate-180' : ''}`} />
            </div>
            <div className={`mb-2 pt-5 text-sm sm:text-[1rem] text-gray-900 ${openValuesTab ? 'block' : 'hidden'}`}>
                <ul className="list-inside list-disc space-y-2">
                    <li className="mb-2 text-sm sm:text-[1rem] text-gray-900"><span className="font-bold">Self-Development:</span> We are committed to the continuous growth and development of our members.</li>
                    <li className="mb-2 text-sm sm:text-[1rem] text-gray-900"><span className="font-bold">Dedication:</span> We are dedicated to our mission and committed to delivering value to our members.</li>
                    <li className="mb-2 text-sm sm:text-[1rem] text-gray-900"><span className="font-bold">Transparency:</span> We are committed to being open and honest in all our communications and dealings.</li>
                    <li className="mb-2 text-sm sm:text-[1rem] text-gray-900"><span className="font-bold">Profitability:</span> We are committed to generating sustainable profits for our members and stakeholders.</li>
                    <li className="mb-2 text-sm sm:text-[1rem] text-gray-900"><span className="font-bold">Proficiency:</span> We are committed to developing and maintaining the highest levels of skill and expertise in our field.</li>
                    <li className="mb-2 text-sm sm:text-[1rem] text-gray-900"><span className="font-bold">Equity:</span> We are committed to treating all our members fairly and without discrimination.</li>
                    <li className="mb-2 text-sm sm:text-[1rem] text-gray-900"><span className="font-bold">Teamwork:</span> We believe in the power of collaboration and teamwork to achieve our goals.</li>
                </ul>
            </div>
            
          </div>
        </div>

      </div>
    </div>


    );

    const ServiceSection2 = () => (

        <>
            <div></div>
            <div  className="relative flex flex-wrap justify-center lg:justify-between overflow-hidden gap-10 md:gap-10 py-16 px-6 md:px-16 text-[13px] text-gray-500 ">
            <div className="flex flex-col gap-4 max-md:items-start justify max-md:text-center max-w-100">

                <p className="text-lg text-white text-center font-thin">Our Services</p>
                <div className="bg-linear-to-r from-green-500 via-lime-500 to-lime-400 rounded-2xl">
                <h2 className="text-8xl text-shadow-2xs bg-clip-text text-center font-bold italic text-white">2</h2>
                </div>

            </div>
            <div className="flex flex-col justify-center gap-2 max-md:text-start max-w-2xl text-center sm:text-start">
                <p className="text-3xl mb-5 md:mb-6 md:text-4xl text-green-500 font-bold ">RENT ADVANCE</p>
                <p className="mb-4 text-sm sm:text-[1rem] text-white">
                    Planning for rent just got simpler. <span className="font-bold">Save 60% of your rent for 6 months,</span> we’ll cover the rest. Save 100% and enjoy an extra 6% reward from REIC.
                </p>
            </div>
        </div>
        </>
    );

    const ServiceSection1 = () => (

        <>
            <div></div>
            <div className="relative flex flex-wrap justify-center lg:justify-between overflow-hidden gap-10 md:gap-10 py-16 px-6 md:px-16 text-[13px] text-gray-500 ">
            <div className="flex flex-col gap-4 max-md:items-start justify max-md:text-center max-w-100">

                <p className="text-lg text-white text-center font-thin">Our Service</p>
                <div className="bg-linear-to-r from-green-500 via-lime-500 to-lime-400 rounded-2xl">
                <h2 className="text-8xl text-shadow-2xs bg-clip-text text-center font-bold italic text-white">1</h2>
                </div>

            </div>
            <div className="flex flex-col justify-center gap-2 max-md:text-start max-w-2xl text-center sm:text-start">
                <p className="text-3xl mb-5 md:mb-6 md:text-4xl text-green-500 font-bold ">RAP (OGBONGE LANDLORD )</p>
                <p className="mb-4 text-sm sm:text-[1rem] text-white">
                    Start your journey to land ownership. Save flexibly for a period of time <span className="font-bold">to acquire landed property, individually or as a group </span>.
                </p>
            </div>
        </div>
        </>
    );

    const ServiceSection3 = () => (

        <>
            
            <div className="relative flex flex-wrap justify-center lg:justify-between overflow-hidden gap-10 md:gap-10 py-16 px-6 md:px-16 text-[13px] text-gray-500 ">
            <div className="flex flex-col gap-4 max-md:items-start justify max-md:text-center max-w-100">

                <p className="text-lg text-white text-center font-thin">Our Service</p>
                <div className="bg-linear-to-r from-green-500 via-lime-500 to-lime-400 rounded-2xl">
                <h2 className="text-8xl text-shadow-2xs bg-clip-text text-center font-bold italic text-white">3</h2>
                </div>

            </div>
            <div className="flex flex-col justify-center gap-2 max-md:text-start max-w-2xl text-center sm:text-start">
                <p className="text-3xl mb-5 md:mb-6 md:text-4xl text-green-500 font-bold ">TARGET SAVINGS</p>
                
                <div className='grid grid-cols-1 gap-x-8 gap-y-4'>
                        {cards.map((card, index) => (
                            <div key={index} onClick={() => toggleContent(index)} className={`border-b border-green-500 p-3.5 rounded-lg cursor-pointer transition-all duration-300 border hover:bg-slate-100/20 ${openIndex === index ? 'row-span-2' : ''}`}>
                                <div className='flex items-center justify-between'>
                                    <span className='text-lg font-medium text-white'>{card.title}</span>
                                    <div className={`text-slate-400 p-1 rounded transition-colors ${openIndex === index ? 'bg-slate-200 text-slate-500' : 'hover:bg-slate-300 hover:text-slate-500'}`}>
                                        {openIndex === index ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus"><path d="M5 12h14"/></svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                                        )}
                                    </div>
                                </div>
                                <div className={`grid transition-all duration-300 ease-in-out ${openIndex === index ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'}`}>
                                    <div className='overflow-hidden'>
                                        <p className='text-sm text-gray-50 leading-relaxed'>
                                            {card.content}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
            </div>
        </div>
        </>
    );

    const ServiceSection4 = () => (

        <>
            
            <div className="relative flex flex-wrap justify-center lg:justify-between overflow-hidden gap-10 md:gap-10 py-16 px-6 md:px-16 text-[13px] text-gray-500 ">
            <div className="flex flex-col gap-4 max-md:items-start justify max-md:text-center max-w-100">

                <p className="text-lg text-white text-center font-thin">Our Service</p>
                <div className="bg-linear-to-r from-green-500 via-lime-500 to-lime-400 rounded-2xl">
                <h2 className="text-8xl text-shadow-2xs bg-clip-text text-center font-bold italic text-white">4</h2>
                </div>

            </div>
            <div className="flex flex-col justify-center gap-2 max-md:text-start max-w-2xl text-center sm:text-start">
                <p className="text-3xl mb-5 md:mb-6 md:text-4xl text-green-500 font-bold ">LOANS</p>
                
                <div className='grid grid-cols-1 gap-x-8 gap-y-4'>
                        {loans.map((loan, index) => (
                            <div key={index} onClick={() => toggleContent(index)} className={`border-b border-green-500 p-3.5 rounded-lg cursor-pointer transition-all duration-300 border hover:bg-slate-100/20 ${openIndex === index ? 'row-span-2' : ''}`}>
                                <div className='flex items-center justify-between'>
                                    <span className='text-lg font-medium text-white'>{loan.title}</span>
                                    <div className={`text-slate-400 p-1 rounded transition-colors ${openIndex === index ? 'bg-slate-200 text-slate-500' : 'hover:bg-slate-300 hover:text-slate-500'}`}>
                                        {openIndex === index ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus"><path d="M5 12h14"/></svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                                        )}
                                    </div>
                                </div>
                                <div className={`grid transition-all duration-300 ease-in-out ${openIndex === index ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'}`}>
                                    <div className='overflow-hidden'>
                                        <p className='text-sm text-gray-50 leading-relaxed'>
                                            {loan.content}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
            </div>
        </div>
        </>
    );

    const ServiceSection5 = () => (

        <>
            
            <div className="relative flex flex-wrap justify-center lg:justify-between overflow-hidden gap-10 md:gap-10 py-16 px-6 md:px-16 text-[13px] text-gray-500 ">
            <div className="flex flex-col gap-4 max-md:items-start justify max-md:text-center max-w-100">

                <p className="text-lg text-white text-center font-thin">Our Service</p>
                <div className="bg-linear-to-r from-green-500 via-lime-500 to-lime-400 rounded-2xl">
                <h2 className="text-8xl text-shadow-2xs bg-clip-text text-center font-bold italic text-white">5</h2>
                </div>

            </div>
            <div className="flex flex-col justify-center gap-2 max-md:text-start max-w-2xl text-center sm:text-start">
                <p className="text-3xl mb-5 md:mb-6 md:text-4xl text-green-500 font-bold uppercase">Investment Packages</p>
                
                <div className='grid grid-cols-1 gap-x-8 gap-y-4'>
                        {investments.map((investment, index) => (
                            <div key={index} onClick={() => toggleContent(index)} className={`border-b border-green-500 p-3.5 rounded-lg cursor-pointer transition-all duration-300 border hover:bg-slate-100/20 ${openIndex === index ? 'row-span-2' : ''}`}>
                                <div className='flex items-center justify-between'>
                                    <span className='text-lg font-medium text-white'>{investment.title}</span>
                                    <div className={`text-slate-400 p-1 rounded transition-colors ${openIndex === index ? 'bg-slate-200 text-slate-500' : 'hover:bg-slate-300 hover:text-slate-500'}`}>
                                        {openIndex === index ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus"><path d="M5 12h14"/></svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                                        )}
                                    </div>
                                </div>
                                <div className={`grid transition-all duration-300 ease-in-out ${openIndex === index ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'}`}>
                                    <div className='overflow-hidden'>
                                        <p className='text-sm text-gray-50 leading-relaxed'>
                                            {investment.content}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
            </div>
        </div>
        </>
    );

    const faqs = () => (

        <>
            
            <div className="relative flex flex-wrap justify-center lg:justify-between overflow-hidden gap-10 md:gap-10 py-16 px-6 md:px-16 text-[13px] text-gray-500 ">
            <div className="flex flex-col gap-4 max-md:items-start justify max-md:text-center max-w-100">

                <p className="text-lg text-white text-center font-thin">FAQs</p>
                <div className="">
                <h2 className="text-8xl text-shadow-2xs bg-clip-text  text-center font-bold italic text-white">?</h2>
                </div>

            </div>
            <div className="flex flex-col justify-center gap-2 max-md:text-start max-w-2xl text-center sm:text-start">
                <p className="text-3xl mb-5 md:mb-6 md:text-4xl text-green-500 font-bold uppercase">Frequently Asked Questions</p>
                
                <div className='grid grid-cols-1 gap-x-8 gap-y-4'>
                        {faqsData.map((faq, index) => (
                            <div key={index} onClick={() => toggleContent(index)} className={`border-b border-green-500 p-3.5 rounded-lg cursor-pointer transition-all duration-300 border hover:bg-slate-100/20 ${openIndex === index ? 'row-span-2' : ''}`}>
                                <div className='flex items-center justify-between'>
                                    <span className='text-lg font-medium text-white'>{faq.title}</span>
                                    <div className={`text-slate-400 p-1 rounded transition-colors ${openIndex === index ? 'bg-slate-200 text-slate-500' : 'hover:bg-slate-300 hover:text-slate-500'}`}>
                                        {openIndex === index ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus"><path d="M5 12h14"/></svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                                        )}
                                    </div>
                                </div>
                                <div className={`grid transition-all duration-300 ease-in-out ${openIndex === index ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'}`}>
                                    <div className='overflow-hidden'>
                                        <p className='text-sm text-gray-50 leading-relaxed'>
                                            {faq.content}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
            </div>
        </div>
        </>
    );

    const FancyData = [
        {
            name: "Ugochukwu Peter",
            title: "Chairman",
            avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
            description: ""
        },
        {
            name: "Eunice Francis",
            title: "General Manager",
            avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
            description: ""
        },
        {
            name: "Jessica Ofokansi",
            title: "Compliance Officer",
            avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
            description: ""
        },
        {
            name: "Abiola Oluwatunbosun",
            title: "Sales and Marketing Manager",
            avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
            description: ""
        },
        {
            name: "Iortyom Hannah",
            title: "Sales Executive",
            avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
            description: ""
        },
        {
            name: "Ebimoboere Eperefugha",
            title: "Sales Associate",
            avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
            description: ""
        },
        {
            name: "Favour Delight",
            title: "SMM",
            avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
            description: ""
        },
    ];

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <Header2 />
            {/* <HeroVideo videoSrc={BackgroundVideo} /> */}
            <div className="bg-white mx-auto scroll-smooth">
                <TextParallaxContent
                    src={BackgroundVideo2}
                    titleData={HeroTitle()}
                    padding={0}
                    className="fixed top-0 w-full z-0"
                >
                    <AboutSection />
                </TextParallaxContent>
                <TextParallaxContent
                    src={IntroBg}
                    titleData={ObjectivesSection()}
                    padding={12}
                    className="rounded-3xl"
                    mainClassName="p-5 bg-white relative pt-20"
                >
                    <VisionMisionValues />
                </TextParallaxContent>
                <TextParallaxContent
                    src={LandlordBg}
                    titleData={ServiceSection1()}
                    padding={12}
                    className="rounded-3xl"
                    mainClassName="p-5 bg-white relative pt-20"
                    idName="service-1"
                >
                    <div></div>
                </TextParallaxContent>
                <TextParallaxContent
                    src={RentBg}
                    titleData={ServiceSection2()}
                    padding={12}
                    className="rounded-3xl"
                    mainClassName="p-5 bg-white relative pt-20"
                    idName="service-2"
                >
                    <div></div>
                </TextParallaxContent>
                <TextParallaxContent
                    src={SavingsBg}
                    titleData={ServiceSection3()}
                    padding={12}
                    className="rounded-3xl"
                    mainClassName="p-5 bg-white relative pt-20"
                    idName="service-3"
                >
                    <div></div>
                </TextParallaxContent>
                <TextParallaxContent
                    src={InvestBg}
                    titleData={ServiceSection4()}
                    padding={12}
                    className="rounded-3xl"
                    mainClassName="p-5 bg-white relative pt-20"
                    idName="service-4"
                >
                    <div></div>
                </TextParallaxContent>
                <TextParallaxContent
                    src={LoanBg}
                    titleData={ServiceSection5()}
                    padding={12}
                    className="rounded-3xl"
                    mainClassName="p-5 bg-white relative pt-20"
                    idName="service-5"
                >
                    <div></div>
                </TextParallaxContent>
                <FancyCard 
                    visible={visible} 
                    setVisible={setVisible}
                    position={position}
                    setPosition={setPosition}
                    divRef={divRef}
                    data={FancyData}
                    idName="team"
                />
                <TextParallaxContent
                    src={FAQsBg}
                    titleData={faqs()}
                    padding={12}
                    className="rounded-3xl"
                    mainClassName="p-5 bg-white relative pt-20"
                    idName="faqs"
                >
                    <div></div>
                </TextParallaxContent>
                <TextParallaxContent
                    src="https://images.unsplash.com/photo-1504610926078-a1611febcad3?q=80&w=2416&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    titleData={<RegCTA />}
                    padding={12}
                    className="rounded-3xl"
                    mainClassName="p-5 relative"
                    idName="contact"
                >
                    <div></div>
                </TextParallaxContent>
            </div>

            {/* <section style={{ backgroundImage: `url(${BackgroundImg})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover' }} >
                <div className="mx-auto max-w-screen-xl px-4 pt-16 sm:px-6 lg:px-8">
                    <Logo />
                    <ContentImgSide
                        title="Unlocking Capital for Real Estate"
                        description="A Conference on investment innovation & Homeownership in Africa"
                        imgSrc={BannerImg}
                        imgAlt="Image description"
                    />

                </div>


            </section> */}
            
            <Footer2 />
        </>
    );
}
