const base = 'https://www.cynbit.in/careers/';
export const roles = [
  {id:'full-stack',number:'01',mark:'FS',title:'Full Stack Developer Intern',focus:'Frontend + backend',mode:'Remote / Jaipur',summary:'Build interfaces and the APIs that power them.',skills:['React / Next.js','Node.js or Python/Django','SQL or NoSQL basics'],work:['Develop frontend components.','Build and maintain backend APIs.','Integrate third-party services.'],url:base+'full-stack-developer-intern'},
  {id:'backend',number:'02',mark:'BE',title:'Backend Developer Intern',focus:'APIs + data',mode:'Remote / Jaipur',summary:'Build and maintain the systems behind the product.',skills:['Node.js, Python or Go','PostgreSQL or MongoDB','REST and GraphQL'],work:['Design secure authentication.','Develop REST and GraphQL APIs.'],url:base+'backend-developer-intern'},
  {id:'qa',number:'03',mark:'QA',title:'QA Testing Intern',focus:'Testing + quality',mode:'Remote / Jaipur',summary:'Find defects and verify that the product works as expected.',skills:['Software testing methods','Automated testing tools are a plus'],work:['Test and validate the product.','Identify, report and track bugs.'],url:base+'qa-testing-intern'}
];
export function toggleRole(ids,id){
  if(!roles.some(role=>role.id===id)) return ids;
  if(ids.includes(id)) return ids.filter(value=>value!==id);
  return ids.length<2?[...ids,id]:ids;
}
