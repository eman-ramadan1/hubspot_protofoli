// <!DOCTYPE html>
// <html lang="en">
// <head>
//   <meta charset="UTF-8">
//   <meta name="viewport" content="width=device-width, initial-scale=1.0">
//   <title>My Skills</title>
//   <style>
//     * {
//       margin: 0;
//       padding: 0;
//       box-sizing: border-box;
//     }

//     body {
//       font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
//       background: #0a0e1a;
//       color: #fff;
//     }

//     .skills-section {
//       background: linear-gradient(135deg, #1a2332 0%, #0f1419 100%);
//       padding: 5rem 0;
//       position: relative;
//       overflow: hidden;
//       min-height: 100vh;
//     }

//     .skills-section::before {
//       content: '';
//       position: absolute;
//       top: 0;
//       left: 0;
//       right: 0;
//       bottom: 0;
//       background: radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.05) 0%, transparent 50%),
//                   radial-gradient(circle at 80% 50%, rgba(139, 92, 246, 0.05) 0%, transparent 50%);
//       pointer-events: none;
//     }

//     .container {
//       max-width: 1200px;
//       margin: 0 auto;
//       padding: 0 1.5rem;
//       position: relative;
//       z-index: 1;
//     }

//     .section-header {
//       text-align: center;
//       margin-bottom: 4rem;
//     }

//     .section-header h2 {
//       font-size: clamp(2rem, 5vw, 2.75rem);
//       font-weight: 700;
//       color: #ffffff;
//       margin-bottom: 1rem;
//       background: linear-gradient(135deg, #ffffff 0%, #e0e7ff 100%);
//       -webkit-background-clip: text;
//       -webkit-text-fill-color: transparent;
//       background-clip: text;
//     }

//     .section-header p {
//       font-size: clamp(1rem, 2vw, 1.125rem);
//       color: #94a3b8;
//       max-width: 600px;
//       margin: 0 auto;
//     }

//     .skills-grid {
//       display: grid;
//       grid-template-columns: repeat(3, 1fr);
//       gap: 2rem;
//       animation: fadeIn 0.8s ease;
//     }

//     .skill-card {
//       background: rgba(30, 41, 59, 0.5);
//       backdrop-filter: blur(10px);
//       padding: 2rem;
//       border-radius: 16px;
//       border: 1px solid rgba(71, 85, 105, 0.3);
//       transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//       position: relative;
//       overflow: hidden;
//     }

//     .skill-card::before {
//       content: '';
//       position: absolute;
//       top: -50%;
//       left: -50%;
//       width: 200%;
//       height: 200%;
//       background: radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%);
//       opacity: 0;
//       transition: opacity 0.3s ease;
//     }

//     .skill-card:hover::before {
//       opacity: 1;
//     }

//     .skill-card:hover {
//       transform: translateY(-8px);
//       box-shadow: 0 20px 50px rgba(59, 130, 246, 0.2);
//       border-color: #3b82f6;
//     }

//     .skill-icon {
//       width: 64px;
//       height: 64px;
//       display: flex;
//       align-items: center;
//       justify-content: center;
//       background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
//       border-radius: 14px;
//       margin-bottom: 1.5rem;
//       color: white;
//       box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
//       transition: transform 0.3s ease;
//     }

//     .skill-card:hover .skill-icon {
//       transform: scale(1.1) rotate(5deg);
//     }

//     .skill-card h3 {
//       font-size: clamp(1.125rem, 2vw, 1.35rem);
//       font-weight: 600;
//       margin-bottom: 1rem;
//       color: #ffffff;
//     }

//     .skill-level {
//       display: flex;
//       align-items: center;
//       gap: 1rem;
//       margin-top: 1.25rem;
//     }

//     .skill-bar {
//       flex: 1;
//       height: 8px;
//       background: rgba(71, 85, 105, 0.4);
//       border-radius: 10px;
//       overflow: hidden;
//       position: relative;
//     }

//     .skill-progress {
//       height: 100%;
//       background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%);
//       border-radius: 10px;
//       transition: width 1.5s cubic-bezier(0.4, 0, 0.2, 1);
//       position: relative;
//       box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
//     }

//     .skill-progress::after {
//       content: '';
//       position: absolute;
//       top: 0;
//       left: -100%;
//       width: 100%;
//       height: 100%;
//       background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
//       animation: shine 2s infinite;
//     }

//     @keyframes shine {
//       0% {
//         left: -100%;
//       }
//       50%, 100% {
//         left: 100%;
//       }
//     }

//     .skill-percentage {
//       font-weight: 700;
//       font-size: 1rem;
//       color: #3b82f6;
//       min-width: 50px;
//       text-align: right;
//     }

//     @keyframes fadeIn {
//       from {
//         opacity: 0;
//         transform: translateY(20px);
//       }
//       to {
//         opacity: 1;
//         transform: translateY(0);
//       }
//     }

//     /* Tablet Styles */
//     @media (max-width: 1024px) {
//       .skills-section {
//         padding: 4rem 0;
//       }
      
//       .section-header {
//         margin-bottom: 3rem;
//       }
      
//       .skills-grid {
//         grid-template-columns: repeat(2, 1fr);
//         gap: 1.5rem;
//       }
      
//       .skill-card {
//         padding: 1.75rem;
//       }
      
//       .skill-icon {
//         width: 56px;
//         height: 56px;
//       }
//     }

//     /* Mobile Styles */
//     @media (max-width: 640px) {
//       .skills-section {
//         padding: 3rem 0;
//       }
      
//       .container {
//         padding: 0 1rem;
//       }
      
//       .section-header {
//         margin-bottom: 2rem;
//       }
      
//       .skills-grid {
//         grid-template-columns: 1fr;
//         gap: 1.25rem;
//       }
      
//       .skill-card {
//         padding: 1.5rem;
//       }
      
//       .skill-icon {
//         width: 52px;
//         height: 52px;
//         margin-bottom: 1rem;
//       }
      
//       .skill-card h3 {
//         margin-bottom: 0.75rem;
//       }
      
//       .skill-level {
//         gap: 0.75rem;
//         margin-top: 1rem;
//       }
      
//       .skill-bar {
//         height: 7px;
//       }
      
//       .skill-percentage {
//         font-size: 0.9rem;
//         min-width: 45px;
//       }
//     }

//     /* Small Mobile */
//     @media (max-width: 375px) {
//       .skill-card {
//         padding: 1.25rem;
//       }
      
//       .skill-icon {
//         width: 48px;
//         height: 48px;
//       }
      
//       .skill-icon svg {
//         width: 32px;
//         height: 32px;
//       }
//     }

//     /* Extra Large Screens */
//     @media (min-width: 1440px) {
//       .container {
//         max-width: 1400px;
//       }
      
//       .skills-grid {
//         gap: 2.5rem;
//       }
      
//       .skill-card {
//         padding: 2.5rem;
//       }
//     }
//   </style>
// </head>
// <body>
//   <section class="skills-section" id="skills">
//     <div class="container">
//       <div class="section-header">
//         <h2>My Skills</h2>
//         <p>Technologies and tools I work with</p>
//       </div>
      
//       <div class="skills-grid">
//         <!-- React.js -->
//         <div class="skill-card">
//           <div class="skill-icon">
//             <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
//               <polyline points="16 18 22 12 16 6"></polyline>
//               <polyline points="8 6 2 12 8 18"></polyline>
//             </svg>
//           </div>
//           <h3>React.js</h3>
//           <div class="skill-level">
//             <div class="skill-bar">
//               <div class="skill-progress" style="width: 90%"></div>
//             </div>
//             <span class="skill-percentage">90%</span>
//           </div>
//         </div>

//         <!-- TypeScript -->
//         <div class="skill-card">
//           <div class="skill-icon">
//             <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
//               <path d="M4 7V4h16v3M9 20h6M12 4v16"></path>
//             </svg>
//           </div>
//           <h3>TypeScript</h3>
//           <div class="skill-level">
//             <div class="skill-bar">
//               <div class="skill-progress" style="width: 85%"></div>
//             </div>
//             <span class="skill-percentage">85%</span>
//           </div>
//         </div>

//         <!-- Tailwind CSS -->
//         <div class="skill-card">
//           <div class="skill-icon">
//             <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
//               <circle cx="12" cy="12" r="3"></circle>
//               <path d="M12 1v6m0 6v6"></path>
//             </svg>
//           </div>
//           <h3>Tailwind CSS</h3>
//           <div class="skill-level">
//             <div class="skill-bar">
//               <div class="skill-progress" style="width: 95%"></div>
//             </div>
//             <span class="skill-percentage">95%</span>
//           </div>
//         </div>

//         <!-- Data Visualization -->
//         <div class="skill-card">
//           <div class="skill-icon">
//             <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
//               <line x1="18" y1="20" x2="18" y2="10"></line>
//               <line x1="12" y1="20" x2="12" y2="4"></line>
//               <line x1="6" y1="20" x2="6" y2="14"></line>
//             </svg>
//           </div>
//           <h3>Data Visualization</h3>
//           <div class="skill-level">
//             <div class="skill-bar">
//               <div class="skill-progress" style="width: 80%"></div>
//             </div>
//             <span class="skill-percentage">80%</span>
//           </div>
//         </div>

//         <!-- Git & GitHub -->
//         <div class="skill-card">
//           <div class="skill-icon">
//             <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
//               <circle cx="12" cy="12" r="10"></circle>
//               <circle cx="12" cy="12" r="4"></circle>
//               <line x1="21.17" y1="8" x2="12" y2="8"></line>
//               <line x1="3.95" y1="6.06" x2="8.54" y2="14"></line>
//               <line x1="10.88" y1="21.94" x2="15.46" y2="14"></line>
//             </svg>
//           </div>
//           <h3>Git & GitHub</h3>
//           <div class="skill-level">
//             <div class="skill-bar">
//               <div class="skill-progress" style="width: 88%"></div>
//             </div>
//             <span class="skill-percentage">88%</span>
//           </div>
//         </div>

//         <!-- SQL & NoSQL -->
//         <div class="skill-card">
//           <div class="skill-icon">
//             <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
//               <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
//               <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
//               <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
//             </svg>
//           </div>
//           <h3>SQL & NoSQL</h3>
//           <div class="skill-level">
//             <div class="skill-bar">
//               <div class="skill-progress" style="width: 75%"></div>
//             </div>
//             <span class="skill-percentage">75%</span>
//           </div>
//         </div>

//         <!-- Node.js -->
//         <div class="skill-card">
//           <div class="skill-icon">
//             <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
//               <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
//               <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
//             </svg>
//           </div>
//           <h3>Node.js</h3>
//           <div class="skill-level">
//             <div class="skill-bar">
//               <div class="skill-progress" style="width: 82%"></div>
//             </div>
//             <span class="skill-percentage">82%</span>
//           </div>
//         </div>

//         <!-- Responsive Design -->
//         <div class="skill-card">
//           <div class="skill-icon">
//             <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
//               <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
//               <line x1="12" y1="18" x2="12.01" y2="18"></line>
//             </svg>
//           </div>
//           <h3>Responsive Design</h3>
//           <div class="skill-level">
//             <div class="skill-bar">
//               <div class="skill-progress" style="width: 92%"></div>
//             </div>
//             <span class="skill-percentage">92%</span>
//           </div>
//         </div>

//         <!-- Technical Writing -->
//         <div class="skill-card">
//           <div class="skill-icon">
//             <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
//               <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
//               <polyline points="14 2 14 8 20 8"></polyline>
//               <line x1="16" y1="13" x2="8" y2="13"></line>
//               <line x1="16" y1="17" x2="8" y2="17"></line>
//               <polyline points="10 9 9 9 8 9"></polyline>
//             </svg>
//           </div>
//           <h3>Technical Writing</h3>
//           <div class="skill-level">
//             <div class="skill-bar">
//               <div class="skill-progress" style="width: 78%"></div>
//             </div>
//             <span class="skill-percentage">78%</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   </section>
// </body>
// </html>