export const prominentFigureIds=['figure-1','figure-2','figure-3','figure-4','figure-11','figure-12','figure-17','figure-25','figure-28','figure-31','figure-32','figure-26','figure-46','figure-47','figure-48','figure-49'];
export function selectMapFigures(list,scope='all',group='all'){return list.filter(f=>(scope==='all'||prominentFigureIds.includes(f.id))&&(group==='all'||f.categories.includes(group)));}

export function selectShareFigures(list,closest){const prominent=selectMapFigures(list,'prominent','all');const match=list.find(f=>f.id===closest?.id);if(!match)return prominent;return [match,...prominent.filter(f=>f.id!==match.id)].slice(0,16);}
