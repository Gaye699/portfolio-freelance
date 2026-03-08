import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-dark overflow-x-hidden">
      {/* Header */}
      <header className="bg-dark px-6 py-8 md:px-24 flex justify-between items-center gap-6 md:gap-0">
        <div className="text-2xl md:text-2xl font-schibsted tracking-[4.5px] text-white">MINDERS</div>

        
        <nav className="hidden md:flex gap-12 text-white font-schibsted">
          <a href="#" className="hover:text-purple transition">About us</a>
          <a href="#" className="hover:text-purple transition">Our team</a>
          <a href="#" className="hover:text-purple transition">Events</a>
          <a href="#" className="hover:text-purple transition">Join us</a>
        </nav>
      </header>

      {/* Section Hero */}
      <section className="bg-dark py-12 flex flex-col items-center text-center">
        <h1 className="font-schibsted text-5xl md:text-8px leading-tight">
        <span className="text-white/30 block">Discover the endless</span>
        <span className="text-white">possibilities of creativity</span>
        </h1>
        <div className="mt-12 w-full max-w-6xl aspect-video bg-purple rounded-[40px] md:rounded-[100px] overflow-hidden">
          <Image
            src="/assets/images/premiere.jpg"
            alt="Hero Image"
            width={1200}
            height={675}
            className="object-cover"
          />
        </div>
        
      </section>

      {/* Section Showcasing */}
      <section className="bg-dark py-20 px-6 md:px-24 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-16">
            
            {/* COLONNE GAUCHE - Texte */}
            <div className="w-full lg:w-1/2 space-y-8">
              <h2 className="font-schibsted text-4xl md:text-5xl leading-tight">
                <span className="text-white/30 block">Showcasing diversity</span>
                <span className="text-white block">and promoting artists</span>
              </h2>

              <p className="text-white/80 text-base md:text-lg leading-relaxed font-schibsted font-medium">
                Our community is made up of talented artists from around the world 
                who share a common passion for contemporary art. We seek to showcase 
                the diversity of artistic expressions and provide a platform for 
                emerging artists to promote their work. With a focus on collaboration 
                and innovation, we strive to push the boundaries of creativity and 
                inspire future generations of artists.
              </p>

              <button className="bg-purple text-dark h-16 px-14 py-4 rounded-[20px] inline-flex items-center gap-3 hover:scale-105 hover:bg-white transition-all duration-300 group">
                <div className="relative w-6 h-6 group-hover:translate-x-1 transition-transform duration-300">
                  <Image
                    src="/assets/Icons.svg"          
                    alt="icon entrer"
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="font-schibsted font-medium">Join us</span>
              </button>
            </div>

            {/* COLONNE DROITE - Tags */}
            <div className="w-full lg:w-1/2">
              
              {/* VERSION MOBILE  */}
              <div className="lg:hidden flex flex-wrap gap-3 justify-center">
                <span className="px-5 py-3 rounded-full border border-white/50 text-white/50 text-base font-schibsted">music</span>
                <span className="px-5 py-3 rounded-full border border-white/30 text-white/30 text-base font-schibsted">AI art</span>
                <span className="px-5 py-3 rounded-full border border-white text-white text-base font-schibsted">poetry</span>
                <span className="px-5 py-3 rounded-full border border-white text-white text-base font-schibsted">architecture</span>
                <span className="px-5 py-3 rounded-full border border-white text-white text-base font-schibsted">handmade</span>
                <span className="tag-performance">
                  <span className="text-gradient">performance</span>
                </span>
                <span className="px-5 py-3 rounded-full border border-white/50 text-white/50 text-base font-schibsted">design</span>
                <span className="px-5 py-3 rounded-full border border-white/50 text-white/50 text-base font-schibsted">fashion</span>
                <span className="px-5 py-3 rounded-full border border-white/30 text-white/30 text-base font-schibsted">dance</span>
                <span className="px-5 py-3 rounded-full border border-white/30 text-white/30 text-base font-schibsted">photography</span>
              </div>

              {/* VERSION DESKTOP  */}
              <div className="hidden lg:block relative h-[400px] md:h-[500px]">
                
                
                <div className="absolute top-4 right-[156px] px-5 py-3 rounded-full border border-white/50 text-white/50 text-xl font-schibsted">
                  music
                </div>
                
               
                <div className="absolute top-[100px] left-8 px-5 py-3 rounded-full border border-white/30 text-white/30 text-xl font-schibsted">
                  AI art
                </div>
                
                
                <div className="absolute top-32 left-[260px] px-5 py-3 rounded-full border border-white text-white text-xl font-schibsted">
                  poetry
                </div>
                
                
                <div className="absolute top-[260px] right-20 -translate-x-1/2 -translate-y-1/2 tag-performance">
                  <span className="text-gradient">performance</span>
                </div>
                
                
                <div className="absolute bottom-[260px] left-20 px-5 py-3 rounded-full border border-white text-white text-xl font-schibsted">
                  handmade
                </div>
                
                
                <div className="absolute bottom-[152px] left-36 px-5 py-3 rounded-full border border-white/50 text-white/50 text-xl font-schibsted">
                  design
                </div>
                
                
                <div className="absolute bottom-[232px] right-12 px-5 py-3 rounded-full border border-white/30 text-white/30 text-xl font-schibsted">
                  dance
                </div>
                
                
                <div className="absolute top-9 right-[240px] -translate-x-1/2 px-5 py-3 rounded-full border border-white/30 text-white/30 text-xl font-schibsted">
                  photography
                </div>
                
                
                <div className="absolute bottom-32 right-[152px] px-5 py-3 rounded-full border border-white/50 text-white/50 text-xl font-schibsted">
                  fashion
                </div>
                
                
                <div className="absolute bottom-[344px] right-20 px-5 py-3 rounded-full border border-white text-white text-xl font-schibsted">
                  architecture
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION TEAM */}
      <section className="py-20 px-6 md:px-24 bg-[#E8FE74] relative">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-schibsted text-4xl md:text-5xl leading-tight mb-12">
          <span className="text-[#06050F]/40 block">The creative minds that</span>
          <span className="text-[#06050F] block">power our projects</span>
        </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="aspect-[3/4] bg-white rounded-[60px] overflow-hidden">
              <Image 
                src="/assets/images/1.jpg"
                alt="Team Member 1"
                width={300}
                height={400}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="aspect-[3/4] bg-white rounded-[60px] overflow-hidden">
              <Image 
                src="/assets/images/2.jpg"
                alt="Team Member 2"
                width={300}
                height={400}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="aspect-[3/4] bg-white rounded-[60px] overflow-hidden relative group">
            <Image 
              src="/assets/images/4.jpg"
              alt="Cary Bennett"
              width={300}
              height={400}
              className="w-full h-full object-cover transition-all duration-700 group-hover:blur-md"
            />
  
            <div className="absolute inset-0 bg-[#06050F]/0 backdrop-blur-none transition-all duration-500 group-hover:bg-[#06050F]/30 group-hover:backdrop-blur-sm"></div>
            <div className="absolute inset-0 p-8 flex flex-col justify-between opacity-0 transition-all duration-500 group-hover:opacity-100">
              <div className="font-schibsted text-2xl md:text-3xl leading-tight">
                <div className="text-white">Cary Bennett,</div>
                <div className="text-white/50">lead designer</div>
            </div>
    
            <p className="text-white text-sm md:text-base leading-relaxed">
              I love working at Minders. It’s an incredibly dynamic and supportive 
              creative community that fosters collaboration and innovation.
            </p>
            </div>
          </div>
            <div className="aspect-[3/4] bg-white rounded-[60px] overflow-hidden">
              <Image 
                src="/assets/images/3.jpg"
                alt="Team Member 4"
                width={300}
                height={400}
                className="object-cover w-full h-full"
              />
            </div>

        {/*Drag*/}
        <div className="absolute top-24 right-12 md:top-32 md:right-24 w-32 h-32 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center gap-2 shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer">
            <svg className="w-6 h-6 text-[#06050F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-[#06050F] font-schibsted font-medium text-base">Drag</span>
            <svg className="w-6 h-6 text-[#06050F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
        </div>
      </section>

      {/*Section Events*/}
      <section className="py-20 px-6 md:px-24 bg-[#06050F]">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-schibsted text-4xl md:text-5xl leading-tight mb-12">
            <span className="text-white/30 block">Keep up to date</span>
            <span className="text-white block">with our latest events</span>
          </h2>

          <div className="space-y-3">
            <div className="border border-white/30 rounded-[20px] p-6 hover:border-white/50 transition-colors duration-300">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h3 className="text-white text-2xl md:text-3xl font-schibsted">BrushBash</h3>
                <div className="flex flex-wrap gap-6 md:gap-8 items-center">
                  <div className="flex items-center gap-2 text-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="font-schibsted font-medium">June 22, 2023</span>
                  </div>

                  <div className="flex items-center gap-2 text-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="font-schibsted font-medium">Tokyo</span>
                  </div>
                  <button className="text-[#CDA5D5] font-schibsted font-medium flex items-center gap-2 hover:text-white transition-colors">
                    <span>More</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>
           </div>

           <div className="border-2 tag-border rounded-[20px] p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <h3 className="text-white text-2xl md:text-3xl font-schibsted">Art Morning</h3>
                <div className="flex flex-wrap gap-6 md:gap-8 items-center">
                  <div className="flex items-center gap-2 text-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="font-schibsted font-medium">May 21</span>
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="font-schibsted font-medium">New York</span>
                  </div>
                  <button className="text-[#CDA5D5] font-schibsted font-medium flex items-center gap-2 hover:text-white transition-colors">
                    <span>Less</span>
                    <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <p className="text-white text-base leading-relaxed font-schibsted font-medium">
                  Are you an art lover? Ready to explore the depths of creativity and philosophy? 
                  Then Art Morning is the perfect event for you! Join us at a secret rooftop lounge 
                  bar in New York City and mingle with like-minded people who share your passion for art. 
                  Enjoy a DJ set, discuss philosophical questions about art and its creator, and discover 
                  the beauty of creativity! Sign up on the waiting list now and get ready for an 
                  unforgettable experience.
                </p>

                <button className="text-[#CDA5D5] font-schibsted font-medium flex items-center gap-2 hover:gap-3 transition-all hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <span>Sign up on the waiting list</span>
                </button>
              </div>
           </div>

           <div className="border border-white/30 rounded-[20px] p-6 hover:border-white/50 transition-colors duration-300">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                 <h3 className="text-white text-2xl md:text-3xl font-schibsted">Palette Party</h3>

                 <div className="flex flex-wrap gap-6 md:gap-8 items-center">
                    <div className="flex items-center gap-2 text-white">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="font-schibsted font-medium">July 2</span>
                    </div>

                    <div className="flex items-center gap-2 text-white">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="font-schibsted font-medium">Paris</span>
                    </div>

                    <button className="text-[#CDA5D5] font-schibsted font-medium flex items-center gap-2 hover:text-white transition-colors">
                      <span>More</span>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                 </div>
              </div>
           </div>

           <div className="border border-white/30 rounded-[20px] p-6 hover:border-white/50 transition-colors duration-300">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h3 className="text-white text-2xl md:text-3xl font-schibsted">Vibe & Vibrant</h3>

                <div className="flex flex-wrap gap-6 md:gap-8 items-center">
                  <div className="flex items-center gap-2 text-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="font-schibsted font-medium">August 8</span>
                  </div>

                  <div className="flex items-center gap-2 text-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="font-schibsted font-medium">Burgas</span>
                  </div>

                  <button className="text-[#CDA5D5] font-schibsted font-medium flex items-center gap-2 hover:text-white transition-colors">
                    <span>More</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>
           </div>

         </div>

         <div className="mt-12 flex justify-start">
            <button className="group bg-[#CDA5D5] text-[#06050F] h-16 px-14 py-4 rounded-[20px] inline-flex items-center gap-3 hover:scale-105 hover:bg-white transition-all duration-300 font-schibsted font-medium">
              <div className="relative w-6 h-6 group-hover:-translate-x-1 transition-transform duration-300">
                <Image
                  src="/assets/Icons.svg"          
                  alt="icon calendar"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-schibsted">View calendar</span>
            </button>
         </div>
        </div>
      </section>

      {/*Section Formulaire*/}
      <section className="pb-20 px-6 md:px-24 bg-[#06050F]">
        <div className="max-w-7xl mx-auto">

          <div className="bg-[#CDA5D5] rounded-[60px] md:rounded-[80px] p-8 md:p-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              <div className="space-y-8 mt-25">
                <h2 className="font-schibsted text-4xl md:text-5xl leading-tight">
                  <span className="text-[#06050F]/40 block">Join our community</span>
                  <span className="text-[#06050F] block">of talented artists</span>
                </h2>

                <p className="text-[#06050F] text-base md:text-lg leading-relaxed font-schibsted font-medium">
                  Are you an artist looking to showcase your work and connect with other creatives? 
                  Fill out our application form and join our community of talented artists. 
                  We can t wait to see what you have to offer.
                </p>
              </div>

              <div className="space-y-8">
                <div className="space-y-3">
                  <div className="bg-transparent border border-[#06050F]/30 rounded-[20px] px-5 py-4 focus-within:border-[#06050F]/40 transition-colors">
                    <label className="block text-[#06050F]/40 text-sm font-schibsted mb-1">
                      Full name
                    </label>
                    <input type="text" placeholder="Ellie Hanson" className="w-full bg-transparent text-[#06050F] text-base font-schibsted font-medium outline-none placeholder:text-[#06050F]"/>
                  </div>

                  <div className="bg-transparent border border-[#06050F]/30 rounded-[20px] px-5 py-4 focus-within:border-[#06050F]/40 transition-colors">
                    <label className="block text-[#06050F]/40 text-sm font-schibsted mb-1">
                      Occupation
                    </label>
                    <input type="text" placeholder="Brand designer" className="w-full bg-transparent text-[#06050F] text-base font-schibsted font-medium outline-none placeholder:text-[#06050F]"/>
                  </div>

                  <div className="bg-transparent border border-[#06050F]/30 rounded-[20px] px-5 py-4 focus-within:border-[#06050F]/40 transition-colors">
                    <label className="block text-[#06050F]/40 text-sm font-schibsted mb-1">
                      Phone number
                    </label>
                    <input type="tel" placeholder="+1 (000) 000 00 00" className="w-full bg-transparent text-[#06050F] text-base font-schibsted font-medium outline-none placeholder:text-[#06050F]"/>
                  </div>

                  <div className="bg-transparent border border-[#06050F]/30 rounded-[20px] px-5 py-4 focus-within:border-[#06050F]/40 transition-colors">
                    <label className="block text-[#06050F]/40 text-sm font-schibsted mb-1">
                      E-mail
                    </label>
                    <input  type="email" placeholder="ellie@hansondesign.com" className="w-full bg-transparent text-[#06050F] text-base font-schibsted font-medium outline-none placeholder:text-[#06050F]"/>
                  </div>

                  <button className="group w-full bg-[#E8FE74] text-[#06050F] h-16 px-14 py-4 rounded-[20px] inline-flex items-center justify-center gap-3 hover:scale-105 hover:bg-white transition-all duration-300 font-schibsted font-medium">
                    <div className="relative w-6 h-6 group-hover:-translate-x-1 transition-transform duration-300">
                      <Image
                        src="/assets/Icons.svg"          
                        alt="icon entrer"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <span className="font-schibsted uppercase">Apply</span>
                  </button>
                  

                  <p className="text-[#06050F]/40 text-sm font-schibsted">
                    By clicking the button, you agree to our{' '}
                    <span className="text-[#06050F]">terms and conditions</span>.
                  </p>
           
                  </div>
                </div>
              </div>
            </div>
          </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#06050F] border-t border-white/15">
        <div className="max-w-full mx-auto px-6 md:px-24 py-16">
          
          
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_4fr] gap-12 md:gap-4">
            
            {/* COLONNE 1 */}
            <div className="space-y-6">
              <div className="flex items-start gap-6">
               
                <div className="w-px h-32 bg-white/15"></div>
                <div className="space-y-6">
                  <h4 className="text-white font-schibsted font-medium text-base">Join us:</h4>
                  <div className="space-y-3">
                    <a href="#" className="block text-white/70 hover:text-white transition-colors font-schibsted text-sm">Instagram</a>
                    <a href="#" className="block text-white/70 hover:text-white transition-colors font-schibsted text-sm">Facebook</a>
                    <a href="#" className="block text-white/70 hover:text-white transition-colors font-schibsted text-sm">Youtube</a>
                  </div>
                </div>
              </div>
            </div>

            {/* COLONNE 2 */}
            <div className="space-y-6">
              <div className="flex items-start gap-6">
                <div className="w-px h-32 bg-white/15"></div>
                <div className="space-y-6">
                  <h4 className="text-white font-schibsted font-medium text-base">Contact us:</h4>
                  <div className="space-y-3">
                    <a href="mailto:support@minders.com" className="block text-white/70 hover:text-white transition-colors font-schibsted text-sm">
                      support@minders.com
                    </a>
                    <a href="tel:+1234567891" className="block text-white/70 hover:text-white transition-colors font-schibsted text-sm">
                      +123 4567 89 10
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* COLONNE 3  */}
            <div className="space-y-6">
              <div className="flex items-start gap-6">
                <div className="w-px h-32 bg-white/15"></div>
                <div className="space-y-6">
                  <p className="text-white/50 font-schibsted text-sm leading-relaxed">
                    The information on this website is provided for general informational purposes only and does not constitute legal or professional advice. 
                    The information is accurate to the best of our knowledge for USA law. Use of this website constitutes acceptance of our{' '}
                    <a href="#" className="text-white hover:underline">Terms of Use</a> and{' '}
                    <a href="#" className="text-white hover:underline">Privacy Policy</a>.
                  </p>
                  <p className="text-white/50 font-schibsted text-sm">
                    All rights reserved. ©2021-2023 Minders.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </footer>

      {/* BANDEAU GRADIENT EN BAS */}
      <div className="w-full px-6 md:px-24 py-3 bg-gradient-to-r from-[#CDA5D5] via-[#FBE4FF] to-[#E8FE74] flex justify-center items-center">
        <p className="text-[#06050F]/40 text-sm font-schibsted text-center">
          Made by{' '}
          <a href="#" className="text-[#06050F] underline hover:no-underline">
            @dsgn.july
          </a>{' '}
          template
        </p>

      </div>

    </div>
  );
}
