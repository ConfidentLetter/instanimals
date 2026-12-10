const guides={
 Dog:{title:'Dogs · everyday food basics',text:'Choose a complete and balanced dog food suited to your dog’s age and life stage. Keep fresh water available and use treats in moderation.',tips:['Check the package for a nutritional adequacy statement and feeding directions.','Measure meals and adjust with your veterinarian to maintain a healthy body condition.','Ask your veterinarian before diet changes, supplements or homemade recipes.']},
 Cat:{title:'Cats · everyday food basics',text:'Cats are obligate carnivores and need a nutritionally complete diet formulated for cats. Keep clean, fresh water available.',tips:['Choose food labeled complete and balanced for your cat’s life stage.','Treats should stay occasional. Cornell advises that treats generally remain within 10–15% of daily calories.','Avoid raw meat and do not add supplements without veterinary advice.']},
 Bird:{title:'Pet birds · species-specific diets',text:'Birds have very different nutrition needs by species. A parrot, canary and backyard chicken should not share one generic feeding plan.',tips:['Ask an avian veterinarian for a diet matched to the exact species and life stage.','Offer clean water and remove spoiled fresh foods promptly.','Avoid sudden diet changes and do not rely on seed alone without expert guidance.']},
 Rabbit:{title:'Rabbits · forage-first basics',text:'Rabbits need a species-appropriate diet with constant access to suitable grass hay and fresh water. Individual needs vary with age and health.',tips:['Ask an exotic-animal veterinarian about hay, greens and pellet portions for your rabbit.','Introduce new greens gradually and monitor appetite and droppings.','A sudden appetite loss or not passing droppings needs prompt veterinary attention.']}
};
const hazards=[
['Chocolate, coffee & caffeine','Dogs and cats','Can affect the heart and nervous system.'],
['Grapes & raisins','Dogs','Can cause kidney injury. Keep them out of reach.'],
['Xylitol','Especially dogs','Found in some sugar-free gum, candy and baked goods.'],
['Onion, garlic & chives','Cats and dogs','Can damage red blood cells, including in concentrated forms.'],
['Alcohol & raw yeast dough','Dogs and cats','Can cause serious poisoning and digestive emergencies.'],
['Macadamia nuts','Dogs','Can cause weakness, vomiting and other signs.']
];
const $=id=>document.getElementById(id);
function render(){const g=guides[$('species').value];$('title').textContent=g.title;$('basics').textContent=g.text;$('tips').replaceChildren(...g.tips.map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));}
$('species').onchange=render;render();
$('toxic').replaceChildren(...hazards.map(([food,forWhom,why])=>{const card=document.createElement('article');card.className='toxicItem';const name=document.createElement('b');name.textContent=food;const scope=document.createElement('small');scope.textContent='Risk: '+forWhom;const desc=document.createElement('p');desc.textContent=why;card.append(name,scope,desc);return card;}));
