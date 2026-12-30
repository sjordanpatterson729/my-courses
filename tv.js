/* Built by build.mjs from src/ and courses.js. */
(function () {
if (window.top !== window || !/^https?:$/.test(location.protocol) || window.__myCourses) return;
window.__myCourses = 1;
/* Built by update.mjs. */
var START = "the-ultimate-guide-to-interior-design";
var COURSES = [
{"id":"learn-the-magic-of-decorating","cat":"interiors","title":"Learn the Magic of Decorating","by":"Michael S. Smith","n":32,"path":"interior-design/michael-s-smith/learn-the-magic-of-decorating"},
{"id":"the-ultimate-guide-to-interior-design","cat":"interiors","title":"The Ultimate Guide to Interior Design","by":"Rita Konig","n":36,"path":"interior-design/rita-konig/the-ultimate-guide-to-interior-design"},
{"id":"the-advanced-guide-to-interior-design","cat":"interiors","title":"The Advanced Guide to Interior Design","by":"Rita Konig","n":50,"path":"interior-design/rita-konig/the-advanced-guide-to-interior-design"},
{"id":"designing-spaces-with-purpose","cat":"interiors","title":"Designing Spaces with Purpose","by":"Alex Dauley","n":23,"path":"interior-design/alex-dauley/designing-spaces-with-purpose"},
{"id":"how-to-style-with-pattern-colour","cat":"interiors","title":"How to Style with Pattern & Colour","by":"Gabby Deeming","n":24,"path":"interior-design/gabby-deeming/how-to-style-with-pattern-colour"},
{"id":"a-guide-to-pigments-paints-palettes","cat":"interiors","title":"A Guide to Pigments, Paints & Palettes","by":"Edward Bulmer","n":23,"path":"interior-design/edward-bulmer/a-guide-to-pigments-paints-palettes"},
{"id":"how-to-create-timeless-interiors","cat":"interiors","title":"How to Create Timeless Interiors","by":"Alidad","n":35,"path":"interior-design/alidad/how-to-create-timeless-interiors"},
{"id":"how-to-be-a-successful-interior-designer","cat":"interiors","title":"How to Be A Successful Interior Designer","by":"Emma Sims Hilditch","n":44,"path":"interior-design/emma-sims-hilditch/how-to-be-a-successful-interior-designer"},
{"id":"how-to-be-mad-about-your-house","cat":"interiors","title":"How To Be Mad About Your House","by":"Kate Watson-Smyth","n":29,"path":"interior-design/kate-watson-smyth/how-to-be-mad-about-your-house"},
{"id":"how-to-design-your-dream-home","cat":"interiors","title":"How to Design Your Dream Home","by":"Bunny Williams","n":35,"path":"interior-design/bunny-williams/how-to-design-your-dream-home"},
{"id":"a-definitive-guide-to-decorating","cat":"interiors","title":"A Definitive Guide to Decorating","by":"Nina Campbell","n":39,"path":"interior-design/nina-campbell/a-definitive-guide-to-decorating"},
{"id":"learn-to-design-dramatic-interiors","cat":"interiors","title":"Learn to Design Dramatic Interiors","by":"Miles Redd","n":26,"path":"interior-design/miles-redd/learn-to-design-dramatic-interiors"},
{"id":"a-life-in-design","cat":"interiors","title":"A Life in Design","by":"Veere Grenney","n":40,"path":"interior-design/veere-grenney/a-life-in-design"},
{"id":"designing-with-salvaged-and-reclaimed-materials","cat":"interiors","title":"Designing with Salvaged and Reclaimed Materials","by":"Maria Speake","n":34,"path":"interior-design/maria-speake/designing-with-salvaged-and-reclaimed-materials"},
{"id":"design-interiors-for-entertaining","cat":"interiors","title":"Design Interiors for Entertaining","by":"Amanda Lindroth","n":24,"path":"interior-design/amanda-lindroth/design-interiors-for-entertaining"},
{"id":"introduction-to-resourceful-interior-styling","cat":"interiors","title":"Introduction to Resourceful Interior Styling","by":"Lisa Dawson","n":15,"path":"interior-design/lisa-dawson/introduction-to-resourceful-interior-styling"},
{"id":"artfully-edited-interiors","cat":"interiors","title":"Artfully Edited Interiors","by":"Kathryn M. Ireland","n":23,"path":"interior-design/kathryn-m-ireland/artfully-edited-interiors"},
{"id":"embrace-bold-interior-design","cat":"interiors","title":"Embrace Bold Interior Design","by":"2LG Studio","n":33,"path":"interior-design/2lg-studio/embrace-bold-interior-design"},
{"id":"spotlight-on-a-tranquil-home","cat":"interiors","title":"Spotlight on a Tranquil Home","by":"Reena Simon","n":12,"path":"interior-design/reena-simon/spotlight-on-a-tranquil-home"},
{"id":"learn-the-art-of-lighting-design","cat":"interiors","title":"Learn The Art of Lighting Design","by":"Sally Storey","n":21,"path":"interior-design/sally-storey/learn-the-art-of-lighting-design"},
{"id":"create-a-perennial-paradise-in-pots","cat":"garden","title":"Create a Perennial Paradise in Pots","by":"Arthur Parkinson","n":20,"path":"gardening/arthur-parkinson/create-a-perennial-paradise-in-pots"},
{"id":"the-fundamentals-of-garden-design","cat":"garden","title":"The Fundamentals of Garden Design","by":"Jo Thompson","n":22,"path":"gardening/jo-thompson/the-fundamentals-of-garden-design"},
{"id":"grow-your-own-food","cat":"garden","title":"Grow Your Own Food","by":"Claire Ratinon","n":24,"path":"gardening/claire-ratinon/grow-your-own-food"},
{"id":"the-complete-floristry-masterclass","cat":"garden","title":"The Complete Floristry Masterclass","by":"Willow Crossley","n":43,"path":"gardening/willow-crossley/the-complete-floristry-masterclass"},
{"id":"a-year-of-cut-flowers","cat":"garden","title":"A Year of Cut Flowers","by":"The Land Gardeners","n":37,"path":"gardening/the-land-gardeners/a-year-of-cut-flowers"},
{"id":"small-garden-design","cat":"garden","title":"Small Garden Design","by":"Butter Wakefield","n":25,"path":"gardening/butter-wakefield/small-garden-design"},
{"id":"grow-a-spectacular-garden-in-pots","cat":"garden","title":"Grow a Spectacular Garden in Pots","by":"Arthur Parkinson","n":51,"path":"gardening/arthur-parkinson/grow-a-spectacular-garden-in-pots"},
{"id":"magnificent-pots","cat":"garden","title":"Magnificent Pots","by":"Sarah Raven","n":25,"path":"gardening/sarah-raven/magnificent-pots"},
{"id":"indoor-gardening-masterclass","cat":"garden","title":"Indoor Gardening Masterclass","by":"James Wong","n":28,"path":"gardening/james-wong/indoor-gardening-masterclass"},
{"id":"a-seasonal-guide-to-wild-gardening","cat":"garden","title":"A Seasonal Guide to Wild Gardening","by":"Poppy Okotcha","n":30,"path":"gardening/poppy-okotcha/a-seasonal-guide-to-wild-gardening"},
{"id":"how-to-create-forever-flowers","cat":"garden","title":"How to Create Forever Flowers","by":"Bex Partridge","n":29,"path":"gardening/bex-partridge/how-to-create-forever-flowers"},
{"id":"learn-the-art-of-flower-pressing","cat":"garden","title":"Learn the Art of Flower Pressing","by":"JamJar Edit","n":23,"path":"gardening/jamjar-edit/learn-the-art-of-flower-pressing"},
{"id":"advanced-floral-design","cat":"garden","title":"Advanced Floral Design","by":"Willow Crossley","n":20,"path":"gardening/willow-crossley/advanced-floral-design"},
{"id":"cut-and-come-again-masterclass","cat":"garden","title":"Cut and Come Again Masterclass","by":"Sarah Raven","n":48,"path":"trending/sarah-raven/cut-and-come-again-masterclass"},
{"id":"creating-a-romantic-english-country-garden","cat":"garden","title":"Creating a Romantic English Country Garden","by":"Isabel & Julian Bannerman","n":12,"path":"gardening/the-bannermans/creating-a-romantic-english-country-garden"},
{"id":"how-to-grow-flowers-from-seed","cat":"garden","title":"How to Grow Flowers from Seed","by":"Clare Foster","n":33,"path":"gardening/clare-foster/how-to-grow-flowers-from-seed"},
{"id":"naturalistic-garden-design-masterclass","cat":"garden","title":"Naturalistic Garden Design Masterclass","by":"Dan Pearson","n":27,"path":"gardening/dan-pearson/naturalistic-garden-design-masterclass"},
{"id":"an-expert-guide-to-planting-design","cat":"garden","title":"An Expert Guide to Planting Design","by":"Dan Pearson","n":31,"path":"gardening/dan-pearson/an-expert-guide-to-planting-design"},
{"id":"how-to-heal-your-soil","cat":"garden","title":"How to Heal Your Soil","by":"The Land Gardeners","n":13,"path":"gardening/the-land-gardeners/how-to-heal-your-soil"},
{"id":"the-art-of-gardening-at-sissinghurst","cat":"garden","title":"The Art of Gardening at Sissinghurst","by":"Troy Scott Smith","n":56,"path":"gardening/troy-scott-smith/the-art-of-gardening-at-sissinghurst"},
{"id":"garden-landscape-photography-masterclass","cat":"garden","title":"Garden & Landscape Photography Masterclass","by":"Jason Ingram","n":27,"path":"gardening/jason-ingram/garden-landscape-photography-masterclass"},
{"id":"the-ultimate-guide-to-vegetarian-cooking","cat":"food","title":"The Ultimate Guide to Vegetarian Cooking","by":"Anna Jones","n":38,"path":"food-and-nutrition/anna-jones/the-ultimate-guide-to-vegetarian-cooking"},
{"id":"the-building-blocks-of-flavour","cat":"food","title":"The Building Blocks of Flavour","by":"Thomasina Miers","n":36,"path":"food-and-nutrition/thomasina-miers/the-building-blocks-of-flavour"},
{"id":"the-joy-of-healthy-eating","cat":"food","title":"The Joy of Healthy Eating","by":"Amelia Freer","n":30,"path":"food-and-nutrition/amelia-freer/the-joy-of-healthy-eating"},
{"id":"an-expert-guide-to-enjoying-wine","cat":"food","title":"An Expert Guide to Enjoying Wine","by":"Helen McGinn","n":25,"path":"food-and-nutrition/helen-mcginn/an-expert-guide-to-enjoying-wine"},
{"id":"how-to-grow-exceptional-produce","cat":"food","title":"How to Grow Exceptional Produce","by":"Jane Scotter","n":36,"path":"food-and-nutrition/jane-scotter/how-to-grow-exceptional-produce"},
{"id":"the-art-of-paper-lampshade-making","cat":"craft","title":"The Art of Paper Lampshade Making","by":"Rosi de Ruig","n":29,"path":"decorative-arts-and-craft/rosi-de-ruig/the-art-of-paper-lampshade-making"},
{"id":"a-complete-guide-to-modern-upholstery","cat":"craft","title":"A Complete Guide to Modern Upholstery","by":"Micaela Sharp","n":68,"path":"decorative-arts-and-craft/micaela-sharp/a-complete-guide-to-modern-upholstery"},
{"id":"an-introduction-to-decorative-painting","cat":"craft","title":"An Introduction to Decorative Painting","by":"Tess Newall","n":32,"path":"decorative-arts-and-craft/tess-newall/an-introduction-to-decorative-painting"},
{"id":"botanical-painting","cat":"craft","title":"Botanical Painting","by":"Katharine Amies","n":16,"path":"decorative-arts-and-craft/katharine-amies/botanical-painting"},
{"id":"furniture-painting-masterclass","cat":"craft","title":"Furniture Painting Masterclass","by":"Annie Sloan","n":22,"path":"interior-design/annie-sloan/furniture-painting-masterclass"},
{"id":"the-art-of-weaving","cat":"craft","title":"The Art of Weaving","by":"Maria Sigma","n":36,"path":"decorative-arts-and-craft/maria-sigma/the-art-of-weaving"},
{"id":"handsewn-lampshade-masterclass","cat":"craft","title":"Handsewn Lampshade Masterclass","by":"Chloe Jonason","n":21,"path":"decorative-arts-and-craft/chloe-jonason/handsewn-lampshade-masterclass"},
{"id":"how-to-make-beautiful-curtains","cat":"craft","title":"How to Make Beautiful Curtains","by":"Gemma Moulton","n":22,"path":"decorative-arts-and-craft/gemma-moulton/how-to-make-beautiful-curtains"},
{"id":"master-the-art-of-block-printing","cat":"craft","title":"Master The Art of Block Printing","by":"Molly Mahon","n":25,"path":"decorative-arts-and-craft/molly-mahon/master-the-art-of-block-printing"},
{"id":"making-botanical-art-with-metal","cat":"craft","title":"Making Botanical Art with Metal","by":"Jess Wheeler","n":20,"path":"decorative-arts-and-craft/jess-wheeler/making-botanical-art-with-metal"},
{"id":"a-complete-guide-to-contemporary-quilting","cat":"craft","title":"A Complete Guide to Contemporary Quilting","by":"Julius Arthur","n":27,"path":"decorative-arts-and-craft/julius-arthur/a-complete-guide-to-contemporary-quilting"},
{"id":"spotlight-on-natural-dyeing","cat":"craft","title":"Spotlight on Natural Dyeing","by":"Siân Cornish","n":15,"path":"decorative-arts-and-craft/sian-cornish/spotlight-on-natural-dyeing"},
{"id":"spotlight-on-hand-built-pottery","cat":"craft","title":"Spotlight on Hand Built Pottery","by":"Freya Bramble-Carter","n":9,"path":"spotlight/freya-bramble-carter/spotlight-on-hand-built-pottery"},
{"id":"designing-experiences","cat":"interiors","title":"Designing Experiences","by":"Martin Brudnizki","n":26,"path":"interior-design/martin-brudnizki/designing-experiences"}
];
var LESSONS = {
"the-ultimate-guide-to-interior-design": [
["meet-rita","Meet Rita"],
["finding-your-style-part-one","Finding your style, part 1"],
["the-buying-guide-part-one","The buying guide 1: the auction house"],
["finding-your-style-part-two","Finding your style, part 2"],
["the-design-process","The design process"],
["working-with-budgets","Working with budgets"],
["north-farm-walkthrough-the-four-poster-room","North Farm: the four-poster room"],
["laying-out-your-rooms","Laying out your rooms"],
["laying-out-your-rooms-a-demostration","Laying out your rooms: a demonstration"],
["planning-for-electrics","Planning for electrics"],
["the-buying-guide-part-two-tile-and-stone","The buying guide 2: tile and stone"],
["pulling-colours-together","Pulling colours together"],
["working-with-paint","Working with paint"],
["working-with-fabrics","Working with fabrics"],
["north-farm-walk-through-part-two-the-schumacher-room","North Farm: the Schumacher room"],
["colour-schemes-a-demonstration","Colour schemes: a demonstration"],
["colour-schemes-ritas-sitting-room","Colour schemes: Rita’s sitting room"],
["the-buying-guide-part-three-the-homeware-shop","The buying guide 3: the homeware shop"],
["the-kitchen-part-one","The kitchen, part 1"],
["the-kitchen-part-two","The kitchen, part 2"],
["the-bathroom","The bathroom"],
["north-farm-walkthrough-part-three-the-bathroom","North Farm: the bathroom"],
["lighting","Lighting"],
["flooring-and-rugs","Flooring and rugs"],
["the-sitting-room","The sitting room"],
["wall-finishes-and-coverings","Wall finishes and coverings"],
["the-buying-guide-part-five-the-luxury-shop","The buying guide 4: the luxury shop"],
["upholstery","Upholstery"],
["picture-hanging-and-framing","Picture hanging and framing"],
["curtains-and-blinds","Curtains and blinds"],
["china","China"],
["the-bedroom","The bedroom"],
["north-farm-walkthrough-part-six-the-guest-bedroom","North Farm: the guest bedroom"],
["the-laundry-room","The laundry room"],
["the-spaces-in-between","The spaces in between"],
["final-words-and-summary","Final words and summary"]
],
"the-advanced-guide-to-interior-design": [
["introducing-the-advanced-guide-to-interior-design","Introducing the advanced guide to interior design"],
["before-the-renovation","Before the renovation"],
["planning-how-you-want-to-live","Planning how you want to live"],
["planning-the-space","Planning the space"],
["sequencing-a-project","Sequencing a project"],
["working-to-a-budget","Working to a budget"],
["the-finer-details","The finer details"],
["designing-the-kitchen-dining-room","Designing the kitchen dining room"],
["running-a-project-smoothly","Running a project smoothly"],
["working-with-architects","Working with architects"],
["flooring-and-rugs-rita","Flooring and rugs"],
["scheming-the-living-room-and-hall","Scheming the living room and hall"],
["mixing-and-balancing-patterns","Mixing and balancing patterns"],
["scheming-the-kitchen","Scheming the kitchen"],
["during-construction","During construction"],
["the-installation-part-one","The installation, part 1"],
["the-installation-part-two","The installation, part 2"],
["the-kitchen-dining-room-part-one","The kitchen dining room, part 1"],
["the-kitchen-dining-room-part-two","The kitchen dining room, part 2"],
["the-textured-light-sitting-room","The textured, light sitting room"],
["the-welcoming-hall","The welcoming hall"],
["the-perfect-downstairs-loo","The perfect downstairs loo"],
["the-inviting-study","The inviting study"],
["the-airy-master-bedroom","The airy primary bedroom"],
["the-ideal-shower-room","The ideal shower room"],
["the-recessed-bathroom","The recessed bathroom"],
["the-light-fun-childrens-room","The light, fun children’s room"],
["lessons-learnt-from-oxford-gardens","Lessons learnt from Oxford Gardens"],
["advanced-scheming-principles","Advanced scheming principles"],
["lamps-and-lampshades","Lamps and lampshades"],
["the-garrison-house","The Garrison House"],
["laying-out-the-winter-sitting-room","Laying out the winter sitting room"],
["colour-and-pattern-in-the-winter-sitting-room","Colour and pattern in the winter sitting room"],
["finishing-touches-to-winter-sitting-room","Adding the finishing touches to the winter sitting room"],
["decorating-the-kitchen","Decorating the kitchen"],
["designing-a-kitchens-functions","Designing a kitchen’s functions"],
["giving-a-kitchen-personality","Giving a kitchen personality"],
["laying-out-the-summer-sitting-room","Laying out the summer sitting room"],
["furnishing-the-summer-sitting-room","Furnishing the summer sitting room"],
["creating-comfort-in-the-summer-sitting-room","Creating comfort in the summer sitting room"],
["adding-layers-in-the-summer-sitting-room","Adding layers in the summer sitting room"],
["rethinking-the-layout-of-a-small-bathroom","Rethinking the layout of a small bathroom"],
["sketching-your-rooms","Sketching your rooms"],
["the-entrance-hall","The entrance hall"],
["the-master-bedroom-garrison","The primary bedroom"],
["antiques-at-battle-brown","Antiques at Battle Brown"],
["shopping-for-art-and-sculpture","Shopping for art and sculpture"],
["tableware-and-vintage-red-chair","Tableware and vintage fabric: Red Chair"],
["kitchen-stores-clove-and-creek","Kitchen stores: Clove & Creek"],
["farewell-and-thank-you","Farewell and thank you"]
],
"small-garden-design": [
["meet-butter","Meet Butter"],
["introducing-the-design-process","Introducing the design process"],
["aspect-and-drawing-to-scale","Aspect and drawing to scale"],
["laying-out-your-existing-garden","Laying out your existing garden"],
["building-a-brief","Building a brief"],
["materiality-and-surfaces","Materiality and surfaces"],
["laying-out-furniture-and-pots","Laying out furniture and pots"],
["working-with-boundaries-and-trees","Working with boundaries and trees"],
["creating-structure","Planting design: creating structure"],
["shrubs-and-mid-level-interest","Planting design: shrubs and mid-level interest"],
["butters-favourite-bulbs","Planting design: Butter’s favourite bulbs"],
["using-water","Using water"],
["using-light","Using light"],
["a-wild-city-garden-part-one","A wild city garden, part 1"],
["a-wild-city-garden-part-two","A wild city garden, part 2"],
["a-perfectly-designed-terrace","A perfectly designed terrace"],
["redesigning-a-london-garden","Redesigning a London garden"],
["using-moodboards","Using moodboards"],
["rita-konigs-garden-walkthrough","Rita Konig’s garden walkthrough"],
["planning-a-courtyard-garden-part-one","Planning a courtyard garden, part 1"],
["planning-a-courtyard-garden-part-two","Planning a courtyard garden, part 2"],
["designing-a-tiny-garden","Designing a tiny garden"],
["finished-a-courtyard-garden-part-one","The finished courtyard garden, part 1"],
["finished-a-courtyard-garden-part-two","The finished courtyard garden, part 2"],
["tiny-garden-design-the-results","A brilliantly designed tiny garden: the results"]
],
"the-ultimate-guide-to-vegetarian-cooking": [
["meet-anna","Meet Anna"],
["how-is-vegetarian-cooking-different","How is vegetarian cooking different?"],
["instinctive-nutrition","Instinctive nutrition"],
["essential-kitchen-kit","Essential kitchen kit"],
["basic-skills-part-one-organisation","Basic skills 1: organisation"],
["basic-skills-part-two-knife-skills","Basic skills 2: knife skills"],
["basic-skills-part-three-dressings-and-flatbreads","Basic skills 3: dressings and flatbreads"],
["basic-skills-part-four-seasonings-sauces-and-techniques","Basic skills 4: seasonings, sauces and techniques"],
["layering-flavour-part-one","Layering flavour, part 1"],
["layering-flavour-part-two","Layering flavour, part 2"],
["peanut-and-sweet-potato-massaman-curry-part-one","Peanut and sweet potato massaman curry, part 1"],
["peanut-and-sweet-potato-massaman-curry-part-two","Peanut and sweet potato massaman curry, part 2"],
["layering-texture","Layering texture"],
["roast-squash-mascarpone-and-crispy-sage-galette-part-one","Squash, mascarpone and sage galette, part 1"],
["roast-squash-mascarpone-and-crispy-sage-galette-part-two","Squash, mascarpone and sage galette, part 2"],
["protein","Protein"],
["cucumber-and-tofu-noodles","Quick cucumber and tofu noodles"],
["carrot-turmeric-and-ginger-cake-part-one","Carrot, turmeric and ginger cake, part 1"],
["carrot-turmeric-and-ginger-cake-part-two","Carrot, turmeric and ginger cake, part 2"],
["flavour-swaps","Flavour swaps"],
["how-to-be-a-flexible-cook-part-one","How to be a flexible cook, part 1"],
["how-to-be-a-flexible-cook-part-two","How to be a flexible cook, part 2"],
["how-to-be-a-flexible-cook-part-three","How to be a flexible cook, part 3"],
["flexible-recipe-roadmap-a-traybake","Flexible recipe roadmap: a traybake"],
["flavour-boosters","Flavour boosters"],
["batch-cooking-part-one-chickpeas","Batch cooking 1: chickpeas"],
["batch-cooking-lemon-maple-and-sea-salt-granola","Batch cooking 2: lemon, maple and sea salt granola"],
["sourcing","Sourcing"],
["a-cook-is-only-as-good-as-their-ingredients-part-one","A cook is only as good as their ingredients, part 1"],
["a-cook-is-only-as-good-as-their-ingredients-part-two","A cook is only as good as their ingredients, part 2"],
["store-cupboard-essentials-part-one","Store cupboard essentials, part 1"],
["store-cupboard-essentials-part-two","Store cupboard essentials, part 2"],
["how-to-waste-less","How to waste less"],
["annas-no-waste-ribollita-part-one","Anna’s no-waste ribollita, part 1"],
["annas-no-waste-veg-stock","Anna’s no-waste veg stock"],
["annas-no-waste-ribollita-part-two","Anna’s no-waste ribollita, part 2"],
["plating-and-styling","Plating and styling"],
["anna-jones-summary","Summary"]
],
"master-the-art-of-block-printing": [
["meet-molly","Meet Molly"],
["why-block-printing","Why block printing"],
["block-printing-tool-kit","Block printing tool kit"],
["molly-mahon-finding-inspiration","Finding inspiration"],
["printing-with-a-potato","Printing with a potato"],
["finding-your-colour-palette","Finding your colour palette"],
["printing-on-different-mediums","Printing on different mediums"],
["molly-mahon-the-design-process","The design process"],
["mollys-inspiration-charleston","Molly’s inspiration: Charleston"],
["potato-print-runner-and-napkins-part-one","Potato print runner and napkins, part 1"],
["potato-print-runner-and-napkins-part-two","Potato print runner and napkins, part 2"],
["the-wooden-block-printing-process","The wooden block printing process"],
["mollys-inspiration-india","Molly’s inspiration: India"],
["large-marigold-printed-fabric-part-one","Large marigold printed fabric, part 1"],
["large-marigold-printed-fabric-part-two","Large marigold printed fabric, part 2"],
["mollys-inspiration-nature-part-one","Molly’s inspiration: nature, part 1"],
["mollys-inspiration-nature-part-two","Molly’s inspiration: nature, part 2"],
["printing-a-roll-of-wallpaper","Printing a roll of wallpaper"],
["lampshades","Lampshades"],
["block-printing-at-christmas-with-molly","Block printing at Christmas"],
["bringing-prints-into-your-home","Bringing prints into your home"],
["walkthrough-master-bedroom","Walkthrough: primary bedroom"],
["walkthrough-living-room","Walkthrough: living room"],
["walkthrough-second-bedroom","Walkthrough: second bedroom"],
["walkthrough-bathroom","Walkthrough: bathroom"]
],
"learn-the-magic-of-decorating": [
["meet-michael","Meet michael"],
["welcome-to-michael-s-los-angeles-home","Welcome to michael s los angeles home"],
["welcome-to-michael-s-mallorca-home","Welcome to michael s mallorca home"],
["what-you-will-learn","What you will learn"],
["design-as-immersive-history","Design as immersive history"],
["the-home-as-a-self-portrait","The home as a self portrait"],
["discovering-the-client-s-essence","Discovering the client s essence"],
["working-effectively-with-clients","Working effectively with clients"],
["designing-for-living","Designing for living"],
["a-note-on-true-luxury","A note on true luxury"],
["the-magic-of-decorating","The magic of decorating"],
["blending-the-classic-with-the-modern","Blending the classic with the modern"],
["michael-s-design-process","Michael s design process"],
["designing-for-lifestyle-flow-and-function","Designing for lifestyle flow and function"],
["antiques-art-objects-and-vignettes","Antiques art objects and vignettes"],
["the-language-of-fabrics","The language of fabrics"],
["michael-s-fabrics-part-1","Michael s fabrics part 1"],
["michael-s-fabrics-part-2","Michael s fabrics part 2"],
["finding-inspiration-in-the-everyday","Finding inspiration in the everyday"],
["intro-to-michael-s-mallorca-home","Intro to michael s mallorca home"],
["the-main-living-room","The main living room"],
["the-dining-room-2","The dining room 2"],
["the-tv-library-room","The tv library room"],
["the-main-bedroom","The main bedroom"],
["intro-to-la","Intro to la"],
["the-main-living-room-2","The main living room 2"],
["the-dining-room-3","The dining room 3"],
["the-screening-room","The screening room"],
["the-main-bedroom-dressing-room","The main bedroom dressing room"],
["the-bathroom-2","The bathroom 2"],
["the-bar","The bar"],
["thank-you-and-farewell-2","Thank you and farewell 2"]
],
"designing-spaces-with-purpose": [
["meet-alex","Meet alex"],
["researching-and-building-narrative","Researching and building narrative"],
["creating-a-design-brief","Creating a design brief"],
["the-design-intent","The design intent"],
["layout-and-white-modelling","Layout and white modelling"],
["fabrics-and-materials","Fabrics and materials"],
["intro-a-london-townhouse-renovation","Intro a london townhouse renovation"],
["using-3d-renders","Using 3d renders"],
["colour-scheming","Colour scheming"],
["installation-and-finishing-a-project","Installation and finishing a project"],
["and-airy-open-plan-kitchen-diner","And airy open plan kitchen diner"],
["a-sophisticated-bedroom-suite","A sophisticated bedroom suite"],
["a-dedicated-dressing-room","A dedicated dressing room"],
["a-calm-home-office","A calm home office"],
["a-bold-cloakroom","A bold cloakroom"],
["a-cosy-snug","A cosy snug"],
["introducing-wow-house","Introducing wow house"],
["moodboarding-design-intent-and-sketching","Moodboarding design intent and sketching"],
["designing-a-fully-bespoke-room","Designing a fully bespoke room"],
["materials-and-fabrics-wow-house","Materials and fabrics wow house"],
["a-tour-of-wow-house-media-room-part-one","A tour of wow house media room, part 1"],
["a-tour-of-wow-house-media-room-part-two","A tour of wow house media room, part 2"],
["farewell-from-alex","Farewell from alex"]
],
"how-to-style-with-pattern-colour": [
["meet-gabby","Meet gabby"],
["the-transformative-power-of-styling","The transformative power of styling"],
["where-to-begin","Where to begin"],
["an-introduction-to-colour-and-pattern","An introduction to colour and pattern"],
["the-art-of-editing","The art of editing"],
["a-few-rules-of-thumb","A few rules of thumb"],
["finding-your-starting-place","Finding your starting place"],
["creating-a-scheme-part-1-starting-with-a-paint-colour","Creating a scheme part 1 starting with a paint colour"],
["creating-a-scheme-Part-2-Starting-with-a-picture","Creating a scheme Part 2 Starting with a picture"],
["Creating-a-scheme-part-3-sketching-your-room","Creating a scheme part 3 sketching your room"],
["creating-a-scheme-part-4-pulling-fabrics-together","Creating a scheme part 4 pulling fabrics together"],
["how-to-display-your-objects-arranging-a-sideboard","How to display your objects arranging a sideboard"],
["textiles-cushions-and-comfort-styling-your-sofa","Textiles cushions and comfort styling your sofa"],
["making-the-most-of-your-bedroom","Making the most of your bedroom"],
["creating-character-on-your-dresser","Creating character on your dresser"],
["sorting-out-a-tricky-corner","Sorting out a tricky corner"],
["creating-a-beautiful-table","Creating a beautiful table"],
["the-power-of-collections-and-how-to-display-them","The power of collections and how to display them"],
["get-creative","Get creative"],
["styling-your-room-for-the-camera","Styling your room for the camera"],
["the-new-craftsmen","The new craftsmen"],
["pentreath-hall","Pentreath hall"],
["the-conran-shop-part-1","The conran shop part 1"],
["the-conran-shop-part-2","The conran shop part 2"]
],
"how-to-create-timeless-interiors": [
["meet-alidad","Meet alidad"],
["the-timeless-home","The timeless home"],
["achieving-a-timeless-look","Achieving a timeless look"],
["finding-your-own-style","Finding your own style"],
["buscot-park-part-one","Buscot park, part 1"],
["buscot-park-part-two","Buscot park, part 2"],
["understanding-scale","Understanding scale"],
["alidad-creating-rooms-from-scratch","Alidad creating rooms from scratch"],
["the-five-senses","The five senses"],
["creating-an-atmosphere-in-your-room","Creating an atmosphere in your room"],
["pictures-and-paintings","Pictures and paintings"],
["lighting-your-home","Lighting your home"],
["carpets-and-rugs","Carpets and rugs"],
["the-importance-of-accessories","The importance of accessories"],
["the-family-room","The family room"],
["the-multi-functional-room","The multi functional room"],
["alidads-process","Alidads process"],
["working-with-clients","Working with clients"],
["cosmetic-architecture","Cosmetic architecture"],
["creating-a-floorplan","Creating a floorplan"],
["pulling-a-scheme-together","Pulling a scheme together"],
["pulling-a-scheme-together-part-two","Pulling a scheme together, part 2"],
["everything-doesnt-have-to-match","Everything doesnt have to match"],
["antique-textiles","Antique textiles"],
["antique-shopping-james-mcwhirter-antiques","Antique shopping james mcwhirter antiques"],
["antique-shopping-guinevere-antiques","Antique shopping guinevere antiques"],
["antique-shopping-peta-smyth","Antique shopping peta smyth"],
["walkthrough-one-the-study","Walkthrough one the study"],
["walkthrough-one-the-study-part-two","Walkthrough one the study, part 2"],
["walkthrough-two-the-drawing-room","Walkthrough two the drawing room"],
["the-drawing-room-part-two","The drawing room, part 2"],
["walkthrough-three-the-dining-room","Walkthrough three the dining room"],
["walkthrough-four-the-hallway","Walkthrough four the hallway"],
["walkthrough-five-the-bedroom","Walkthrough five the bedroom"],
["alidad-summary","Alidad summary"]
],
"how-to-be-a-successful-interior-designer": [
["welcome-to-the-course","Welcome to the course"],
["meet-emma-sims-hilditch","Meet emma sims hilditch"],
["the-philosophy-of-design","The philosophy of design"],
["inspired-by-travel","Inspired by travel"],
["introducing-the-school-house","Introducing the school house"],
["the-school-house-the-hall","The school house the hall"],
["the-school-house-the-barn","The school house the barn"],
["the-school-house-the-kitchen","The school house the kitchen"],
["connecting-the-outside-spaces","Connecting the outside spaces"],
["the-school-house-top-tips","The school house top tips"],
["wow-house-the-brief","Wow house the brief"],
["wow-house-layout-and-finishes","Wow house layout and finishes"],
["wow-house-light-colour-and-finishes","Wow house light colour and finishes"],
["stage-one-appraisal-and-brief","Stage one appraisal and brief"],
["stage-two-concept-design","Stage two concept design"],
["stage-three-developed-design","Stage three developed design"],
["stage-four-technical-design","Stage four technical design"],
["stage-five-construction-support","Stage five construction support"],
["stage-six-procurement-and-installation","Stage six procurement and installation"],
["design-principle-one","Design principle one"],
["design-principle-two","Design principle two"],
["design-principle-three","Design principle three"],
["design-principle-four","Design principle four"],
["design-principle-five","Design principle five"],
["design-principle-six","Design principle six"],
["design-principle-seven","Design principle seven"],
["design-principle-eight","Design principle eight"],
["design-principle-nine","Design principle nine"],
["intro-to-the-sims-hilditch-studio","Intro to the sims hilditch studio"],
["pillar-one","Pillar one"],
["pillar-two","Pillar two"],
["pillar-three","Pillar three"],
["pillar-four","Pillar four"],
["entering-the-industry-emma","Entering the industry emma"],
["a-cotswold-home-intro","A cotswold home intro"],
["masterplan-and-layout","Masterplan and layout"],
["a-cotswold-home-the-kitchen-part-one","A cotswold home the kitchen, part 1"],
["a-cotswold-home-the-kitchen-part-two","A cotswold home the kitchen, part 2"],
["a-cotswold-home-the-kitchen-part-three","A cotswold home the kitchen, part 3"],
["a-cotswold-home-the-kitchen-part-four","A cotswold home the kitchen, part 4"],
["a-cotswold-home-the-pantry","A cotswold home the pantry"],
["a-cotswold-home-the-flower-room","A cotswold home the flower room"],
["a-cotswold-home-the-barn","A cotswold home the barn"],
["thank-you-and-farewell-emma","Thank you and farewell emma"]
],
"how-to-be-mad-about-your-house": [
["meet-kate","Meet kate"],
["where-to-start-with-kate","Where to start with kate"],
["where-to-find-inspiration-with-kate","Where to find inspiration with kate"],
["finding-inspiration-the-boutique-hotels","Finding inspiration the boutique hotels"],
["finding-inspiration-the-department-store","Finding inspiration the department store"],
["finding-inspiration-the-clothes-store","Finding inspiration the clothes store"],
["kates-mantra","Kates mantra"],
["finding-your-red-thread","Finding your red thread"],
["are-your-rooms-in-the-right-place","Are your rooms in the right place"],
["using-your-space-effectively","Using your space effectively"],
["zoning-large-spaces-and-creating-work-from-home-spaces","Zoning large spaces and creating work from home spaces"],
["planning-your-light-with-kate","Planning your light with kate"],
["what-flooring-where","What flooring where"],
["how-to-get-the-most-out-of-your-bathroom","How to get the most out of your bathroom"],
["how-to-plan-the-perfect-kitchen","How to plan the perfect kitchen"],
["the-bedroom-with-kate","The bedroom with kate"],
["first-impressions-matter-getting-the-hallway-right","First impressions matter getting the hallway right"],
["how-to-choose-the-right-paint","How to choose the right paint"],
["we-need-to-talk-about-white-paint","We need to talk about white paint"],
["the-rules-of-the-rug","The rules of the rug"],
["hanging-artwork","Hanging artwork"],
["adding-character-with-kate","Adding character with kate"],
["mixing-patterns-and-textures","Mixing patterns and textures"],
["sustainability","Sustainability"],
["shopping-for-vintage","Shopping for vintage"],
["should-i-follow-trends","Should i follow trends"],
["how-to-use-pinterest","How to use pinterest"],
["how-to-reach-an-agreement-with-partners-and-children","How to reach an agreement with partners and children"],
["final-words","Final words"]
],
"how-to-design-your-dream-home": [
["meet-bunny","Meet bunny"],
["a-broad-approach-to-interior-design","A broad approach to interior design"],
["welcome-to-bunnys-country-home","Welcome to bunnys country home"],
["falls-village-the-barn","Falls village the barn"],
["falls-village-the-living-room","Falls village the living room"],
["falls-village-the-bedroom","Falls village the bedroom"],
["falls-village-the-studio","Falls village the studio"],
["falls-village-the-kitchen","Falls village the kitchen"],
["falls-village-designing-for-large-rooms","Falls village designing for large rooms"],
["falls-village-creating-a-comfortable-living-room","Falls village creating a comfortable living room"],
["falls-village-working-with-open-plan-rooms","Falls village working with open plan rooms"],
["welcome-to-bunnys-office","Welcome to bunnys office"],
["establishing-williams-lawrence","Establishing williams lawrence"],
["the-principles-of-scheming","The principles of scheming"],
["the-design-process-part-one","The design process, part 1"],
["the-design-process-part-two","The design process, part 2"],
["the-design-process-part-three","The design process, part 3"],
["the-importance-of-documentation","The importance of documentation"],
["new-york-apartment-living-room","New york apartment living room"],
["new-york-apartment-entrance-hall","New york apartment entrance hall"],
["new-york-apartment-the-kitchen","New york apartment the kitchen"],
["new-york-apartment-the-bedroom","New york apartment the bedroom"],
["new-york-apartment-the-small-sitting-room","New york apartment the small sitting room"],
["new-york-apartment-the-dining-room","New york apartment the dining room"],
["building-art-and-collections","Building art and collections"],
["designing-to-create-a-home","Designing to create a home"],
["tips-for-working-with-clients","Tips for working with clients"],
["case-study-of-a-new-york-apartment","Case study of a new york apartment"],
["introduction-to-the-showroom","Introduction to the showroom"],
["inspiration-from-the-showroom","Inspiration from the showroom"],
["the-importance-of-educating-yourself","The importance of educating yourself"],
["shopping-at-montage-antiques","Shopping at montage antiques"],
["shopping-at-rt-facts","Shopping at rt facts"],
["shopping-at-one-hundred-main","Shopping at one hundred main"],
["farewell-from-bunny","Farewell from bunny"]
],
"a-definitive-guide-to-decorating": [
["meet-nina","Meet nina"],
["ninas-philosophy-over-the-years-one","Ninas philosophy over the years one"],
["ninas-philosophy-over-the-years-two","Ninas philosophy over the years two"],
["inspiration-influences-and-style","Inspiration influences and style"],
["ninas-process","Ninas process"],
["using-pattern-texture-and-scale","Using pattern texture and scale"],
["building-a-room-scheme-a-case-study","Building a room scheme a case study"],
["choosing-colour","Choosing colour"],
["how-to-use-colour","How to use colour"],
["undertaking-a-mini-renovation","Undertaking a mini renovation"],
["laying-out-the-ground-floor","Laying out the ground floor"],
["laying-out-the-first-floor","Laying out the first floor"],
["the-hall","The hall"],
["the-sitting-room-part-one","The sitting room, part 1"],
["the-sitting-room-part-two","The sitting room, part 2"],
["the-dining-room","The dining room"],
["laying-the-table","Laying the table"],
["the-kitchen","The kitchen"],
["the-master-bedroom","The master bedroom"],
["the-tv-room","The tv room"],
["the-guest-bedroom","The guest bedroom"],
["details","Details"],
["notes-on-lighting","Notes on lighting"],
["bedrooms","Bedrooms"],
["bathrooms","Bathrooms"],
["hidden-doors","Hidden doors"],
["sitting-rooms","Sitting rooms"],
["kitchens","Kitchens"],
["choosing-the-right-fabric","Choosing the right fabric"],
["how-to-shop-for-furniture","How to shop for furniture"],
["the-joy-of-shopping","The joy of shopping"],
["a-drawing-room-furniture-layout","A drawing room furniture layout"],
["pulling-the-scheme-together","Pulling the scheme together"],
["creating-a-layout-and-scheme-for-a-bedroom","Creating a layout and scheme for a bedroom"],
["having-fun-with-upholstery","Having fun with upholstery"],
["a-visit-to-robert-kime","A visit to robert kime"],
["meet-the-textile-designers","Meet the textile designers"],
["nina-answers-questions-from-fellow-designers","Nina answers questions from fellow designers"],
["final-thoughts-and-farewell","Final thoughts and farewell"]
],
"learn-to-design-dramatic-interiors": [
["meet-miles","Meet miles"],
["welcome-to-miles-manhattan-home","Welcome to miles manhattan home"],
["designing-cosy-glamourous-interiors","Designing cosy glamourous interiors"],
["creating-dramatic-interiors","Creating dramatic interiors"],
["introduction-to-design-process","Introduction to design process"],
["introduction-to-dallas-case-study","Introduction to dallas case study"],
["step-one-creating-a-floor-plan","Step one creating a floor plan"],
["step-two-deciding-on-a-colour-palette","Step two deciding on a colour palette"],
["step-three-building-a-scheme-board","Step three building a scheme board"],
["step-four-selecting-fabrics-and-furniture","Step four selecting fabrics and furniture"],
["step-five-shopping-and-ordering","Step five shopping and ordering"],
["step-five-cont-shipping-for-art","Step five cont shipping for art"],
["step-six-repair-restore-refurbish","Step six repair restore refurbish"],
["step-seven-the-installation","Step seven the installation"],
["summary-of-the-design-process","Summary of the design process"],
["a-note-on-budgets","A note on budgets"],
["hanging-curtains","Hanging curtains"],
["building-a-colour-palette","Building a colour palette"],
["shopping-for-antiques","Shopping for antiques"],
["miles-the-hallway-stairwell-and-terrace","Miles the hallway stairwell and terrace"],
["miles-the-bathroom","Miles the bathroom"],
["miles-the-bedroom","Miles the bedroom"],
["miles-the-kitchen","Miles the kitchen"],
["miles-the-living-room","Miles the living room"],
["miles-the-library","Miles the library"],
["farewell-from-miles","Farewell from miles"]
],
"a-life-in-design": [
["meet-veere","Meet veere"],
["welcome-to-the-temple","Welcome to the temple"],
["welcome-to-gazebo","Welcome to gazebo"],
["a-glimpse-of-gazebos-gardens","A glimpse of gazebos gardens"],
["the-design-process-veere","The design process veere"],
["mastering-the-space-before-you-style","Mastering the space before you style"],
["architecture-inspired-by-john-soane","Architecture inspired by john soane"],
["where-detail-meets-design","Where detail meets design"],
["designing-rooms-as-sanctuaries","Designing rooms as sanctuaries"],
["the-role-of-beauty-in-decoration","The role of beauty in decoration"],
["the-temple-introduction-veere","The temple introduction veere"],
["the-temple-the-big-room","The temple the big room"],
["colour-and-decoration","Colour and decoration"],
["tips-to-evaluate-your-decoration","Tips to evaluate your decoration"],
["the-temple-the-stair-hall","The temple the stair hall"],
["the-temple-the-undercroft","The temple the undercroft"],
["the-temple-the-guest-bedrooms","The temple the guest bedrooms"],
["the-temple-the-porch-and-hallway","The temple the porch and hallway"],
["embarking-on-life-in-morocco","Embarking on life in morocco"],
["the-formation-of-gazebo-part-one","The formation of gazebo, part 1"],
["the-formation-of-gazebo-part-two","The formation of gazebo, part 2"],
["gazebo-the-colonnade","Gazebo the colonnade"],
["gazebo-the-drawing-room","Gazebo the drawing room"],
["gazebo-the-treillage-room","Gazebo the treillage room"],
["gazebo-the-library","Gazebo the library"],
["gazebo-the-dining-room","Gazebo the dining room"],
["gazebo-veeres-bedroom","Gazebo veeres bedroom"],
["gazebo-the-bathroom","Gazebo the bathroom"],
["gazebo-the-hammam-and-flower-room","Gazebo the hammam and flower room"],
["gazebo-the-tented-room","Gazebo the tented room"],
["gazebo-the-garden","Gazebo the garden"],
["gazebo-the-garden-rooms","Gazebo the garden rooms"],
["advice-for-aspiring-designers","Advice for aspiring designers"],
["establishing-strong-client-relations","Establishing strong client relations"],
["designing-for-peoples-second-homes","Designing for peoples second homes"],
["the-psychology-of-client-work","The psychology of client work"],
["creativity-and-the-role-of-friction","Creativity and the role of friction"],
["learning-through-observing-beauty","Learning through observing beauty"],
["working-from-tangier","Working from tangier"],
["thank-you-and-farewell-veere","Thank you and farewell veere"]
],
"designing-with-salvaged-and-reclaimed-materials": [
["meet-maria","Meet maria"],
["introducing-the-salvage-warehouse","Introducing the salvage warehouse"],
["recontextualising-reclaimed-materials","Recontextualising reclaimed materials"],
["reclaimed-doors-part-one","Reclaimed doors, part 1"],
["reclaimed-doors-part-two","Reclaimed doors, part 2"],
["understanding-lighting","Understanding lighting"],
["resuing-unique-pieces","Resuing unique pieces"],
["iroko-workshops","Iroko workshops"],
["using-salvage-fabric-leather-and-suede","Using salvage fabric leather and suede"],
["soemtimes-salvage-isnt-worth-it","Soemtimes salvage isnt worth it"],
["mixing-modern-and-reclaimed-in-bathroom-schemes","Mixing modern and reclaimed in bathroom schemes"],
["antique-bathroom-fittings","Antique bathroom fittings"],
["large-scale-uses-for-reclaimed-materials","Large scale uses for reclaimed materials"],
["introducing-the-apartment","Introducing the apartment"],
["reclaimed-materials-in-the-kitchen","Reclaimed materials in the kitchen"],
["using-reclaimed-wood-on-doors-and-walls","Using reclaimed wood on doors and walls"],
["reclaimed-gym-floors-in-a-bathroom","Reclaimed gym floors in a bathroom"],
["using-larger-reclaimed-items","Using larger reclaimed items"],
["understanding-different-types-of-timber","Understanding different types of timber"],
["finding-a-material-palette","Finding a material palette"],
["salvage-encourages-flexibility","Salvage encourages flexibility"],
["salvaged-marble-and-teak-in-the-ensuite","Salvaged marble and teak in the ensuite"],
["reclaimed-parquet-part-one","Reclaimed parquet, part 1"],
["reclaimed-parquet-part-two","Reclaimed parquet, part 2"],
["older-pine-floorboards","Older pine floorboards"],
["repurposing-flooring","Repurposing flooring"],
["introduction-to-the-house-maria","Introduction to the house maria"],
["reusing-existing-windows-interally","Reusing existing windows interally"],
["tongue-and-groove-maria","Tongue and groove maria"],
["fireplaces","Fireplaces"],
["upholstery-and-fabrics","Upholstery and fabrics"],
["using-salvage-in-the-bathroom","Using salvage in the bathroom"],
["salvaged-bannisters","Salvaged bannisters"],
["farewell-from-maria-speake","Farewell from maria speake"]
],
"design-interiors-for-entertaining": [
["meet-amanda","Meet amanda"],
["amandas-design-principles","Amandas design principles"],
["finding-inspiration-with-amanda","Finding inspiration with amanda"],
["how-to-create-a-sense-of-elegance-and-luxury-amanda","How to create a sense of elegance and luxury amanda"],
["the-decorating-process-with-amanda","The decorating process with amanda"],
["the-decorating-process-part-1-conceptual-stage-amanda","The decorating process part 1 conceptual stage amanda"],
["the-decorating-process-part-2-schematic-stage-amanda","The decorating process part 2 schematic stage amanda"],
["the-decorating-process-part-3-design-development-stage","The decorating process part 3 design development stage"],
["the-decorating-process-part-4-procurement-stage","The decorating process part 4 procurement stage"],
["the-decorating-process-part-5-installation-stage","The decorating process part 5 installation stage"],
["room-layout-and-furniture-planning-part-1-amanda","Room layout and furniture planning part 1 amanda"],
["room-layout-and-furniture-planning-part-2-amanda","Room layout and furniture planning part 2 amanda"],
["amandas-guide-to-sourcing","Amandas guide to sourcing"],
["creating-an-inspiration-board-part-1-amanda","Creating an inspiration board part 1 amanda"],
["creating-an-inspiration-board-part-2-amanda","Creating an inspiration board part 2 amanda"],
["an-introduction-to-amanda-home-hope-hill","An introduction to amanda home hope hill"],
["the-entrance-hall-at-hope-hill","The entrance hall at hope hill"],
["the-living-room-at-hope-hill","The living room at hope hill"],
["creating-the-perfect-guest-bedroom-amanda-lindroth","Creating the perfect guest bedroom amanda lindroth"],
["the-guest-bedroom-at-hope-hill","The guest bedroom at hope hill"],
["the-master-bedroom-at-hope-hill","The master bedroom at hope hill"],
["the-veranda-at-hope-hill","The veranda at hope hill"],
["creating-a-stunning-yet-relaxed-dining-table","Creating a stunning yet relaxed dining table"],
["the-dunmore-hotel","The dunmore hotel"]
],
"artfully-edited-interiors": [
["meet-kathryn","Meet kathryn"],
["curating-your-home-kathryn","Curating your home kathryn"],
["using-travel-as-inspiration-kathryn","Using travel as inspiration kathryn"],
["understanding-textiles-part-1","Understanding textiles part 1"],
["understanding-textiles-part-2","Understanding textiles part 2"],
["building-a-room-scheme","Building a room scheme"],
["learning-from-the-textile-design-process","Learning from the textile design process"],
["working-with-paint-kathryn","Working with paint kathryn"],
["the-kitchen-kathryn","The kitchen kathryn"],
["the-bathrooms-kathryn","The bathrooms kathryn"],
["using-art","Using art"],
["the-role-of-styling","The role of styling"],
["sourcing-notes-the-flea-market","Sourcing notes the flea market"],
["la-castellane-walkthrough-the-guest-bedroom","La castellane walkthrough the guest bedroom"],
["la-castellane-walkthrough-the-sitting-room","La castellane walkthrough the sitting room"],
["la-castellane-walkthrough-the-master-bedroom","La castellane walkthrough the master bedroom"],
["la-castellane-walkthrough-the-kitchen","La castellane walkthrough the kitchen"],
["la-castellane-walkthrough-the-bathroom","La castellane walkthrough the bathroom"],
["la-castellane-walkthrough-the-downstairs-hallway","La castellane walkthrough the downstairs hallway"],
["la-castellane-walkthrough-the-upstairs-hallway","La castellane walkthrough the upstairs hallway"],
["understanding-budgets-kathryn","Understanding budgets kathryn"],
["the-business-of-design-kathryn","The business of design kathryn"],
["eating-outside","Eating outside"]
],
"embrace-bold-interior-design": [
["introduction","Introduction"],
["design-philosophy-part-one","Design philosophy, part 1"],
["design-philosophy-part-two","Design philosophy, part 2"],
["joyful-minimalism","Joyful minimalism"],
["walkthrough-kitchen","Walkthrough kitchen"],
["the-home-you-have","The home you have"],
["the-bigger-picture","The bigger picture"],
["your-interior-roadmap","Your interior roadmap"],
["perry-rise-roadmap","Perry rise roadmap"],
["function","Function"],
["walkthrough-studio","Walkthrough studio"],
["living-with-colour","Living with colour"],
["mylands-colour-paint","Mylands colour paint"],
["walkthrough-dining-room","Walkthrough dining room"],
["materiality","Materiality"],
["pattern","Pattern"],
["floorstory-rugs","Floorstory rugs"],
["space-and-layout","Space and layout"],
["2lg-studio-walkthrough-living-room","2lg studio walkthrough living room"],
["custhom-wallpaper-and-working-with-artisans","Custhom wallpaper and working with artisans"],
["creating-a-mood-board","Creating a mood board"],
["2lg-studio-lighting","2lg studio lighting"],
["2lg-studio-walkthrough-hallway","2lg studio walkthrough hallway"],
["2lg-studio-walkthrough-master-bedroom","2lg studio walkthrough master bedroom"],
["living-the-fantasy","Living the fantasy"],
["2lg-studio-walkthrough-dressing-room","2lg studio walkthrough dressing room"],
["bespoke-and-off-the-peg","Bespoke and off the peg"],
["kent-and-london-hardware","Kent and london hardware"],
["curating-your-home","Curating your home"],
["2lg-studio-walkthrough-guest-bedroom","2lg studio walkthrough guest bedroom"],
["kvadrat-textiles","Kvadrat textiles"],
["2lg-studio-walkthrough-bathroom","2lg studio walkthrough bathroom"],
["2lg-project-st-albans","2lg project st albans"]
],
"spotlight-on-a-tranquil-home": [
["meet-reena","Meet reena"],
["designing-the-black-house","Designing the black house"],
["understanding-your-space","Understanding your space"],
["planning-and-layout","Planning and layout"],
["a-scadinavian-colour-palette","A scadinavian colour palette"],
["lighting-and-hardware","Lighting and hardware"],
["indoor-outdoor-living","Indoor outdoor living"],
["materials-matter","Materials matter"],
["materials-for-walls","Materials for walls"],
["ceilings-matter","Ceilings matter"],
["materials-for-the-exterior","Materials for the exterior"],
["farewell-from-reena","Farewell from reena"]
],
"learn-the-art-of-lighting-design": [
["meet-sally","Meet sally"],
["introduction-to-lighting","Introduction to lighting"],
["creating-with-light","Creating with light"],
["ambient-accent-task-lighting","Ambient accent task lighting"],
["planning-your-lighting-design","Planning your lighting design"],
["the-lighting-plan","The lighting plan"],
["fundamentals-of-exterior-lighting","Fundamentals of exterior lighting"],
["lighting-structure-sculpture","Lighting structure sculpture"],
["facade-and-entrance","Facade and entrance"],
["the-lighting-pod","The lighting pod"],
["colour-temperature-colour-rendition","Colour temperature colour rendition"],
["the-living-room-set","The living room set"],
["the-kitchen-set","The kitchen set"],
["the-bathroom-set","The bathroom set"],
["sally-the-kitchen","Sally the kitchen"],
["sally-the-living-room-and-tv-room","Sally the living room and tv room"],
["sally-the-bedroom","Sally the bedroom"],
["lighting-a-contemporary-house","Lighting a contemporary house"],
["lighting-a-traditional-house","Lighting a traditional house"],
["lighting-a-penthouse","Lighting a penthouse"],
["closing-remarks","Closing remarks"]
],
"create-a-perennial-paradise-in-pots": [
["welcome-to-the-course-arthur","Welcome to the course arthur"],
["preparing-the-pot","Preparing the pot"],
["planting-the-rose","Planting the rose"],
["top-dressing-and-companion-planting","Top dressing and companion planting"],
["perennial-structure-in-the-garden","Perennial structure in the garden"],
["reviving-a-pot-of-mint","Reviving a pot of mint"],
["deadheading-and-caring-for-roses","Deadheading and caring for roses"],
["refreshing-geums-in-the-big-copper","Refreshing geums in the big copper"],
["intro-to-the-flower-yard","Intro to the flower yard"],
["nature-friendly-perennial-interest","Nature friendly perennial interest"],
["the-limestone-raised-bed","The limestone raised bed"],
["creating-an-urban-orchard","Creating an urban orchard"],
["erigeron","Erigeron"],
["a-low-maintenance-shady-garden","A low maintenance shady garden"],
["choosing-perennial-bulbs","Choosing perennial bulbs"],
["selecting-a-rose","Selecting a rose"],
["replenishing-a-pots-soil","Replenishing a pots soil"],
["adding-perennial-bulbs-to-a-potted-rose","Adding perennial bulbs to a potted rose"],
["taking-pelargonium-cuttings","Taking pelargonium cuttings"],
["farewell-from-arthur-parkinson","Farewell from arthur parkinson"]
],
"the-fundamentals-of-garden-design": [
["meet-jo-thompson","Meet jo thompson"],
["philosophy-and-approach","Philosophy and approach"],
["sources-of-inspiration-jo","Sources of inspiration jo"],
["building-a-brief-jo","Building a brief jo"],
["an-example-brief-the-cheese","An example brief the cheese"],
["some-design-fundamentals-jo","Some design fundamentals jo"],
["understanding-your-borders-jo","Understanding your borders jo"],
["perennial-borders-the-basics","Perennial borders the basics"],
["annual-borders-the-basics","Annual borders the basics"],
["laying-out-your-garden-part-one-jo","Laying out your garden part one jo"],
["laying-out-your-garden-part-two-jo","Laying out your garden part two jo"],
["understanding-materials","Understanding materials"],
["sequencing-your-planting-design","Sequencing your planting design"],
["designing-a-london-garden","Designing a london garden"],
["a-london-garden-walkthrough-part-one","A london garden walkthrough, part 1"],
["a-london-garden-walkthrough-part-two","A london garden walkthrough, part 2"],
["introducting-a-multifunctioning-garden","Introducting a multifunctioning garden"],
["layout-flow-and-materials","Layout flow and materials"],
["the-planting-plan","The planting plan"],
["succession-and-structure","Succession and structure"],
["walking-through-the-planting","Walking through the planting"],
["thank-you-and-farewell-jo","Thank you and farewell jo"]
],
"grow-your-own-food": [
["meet-claire","Meet claire"],
["an-organic-approach-to-growing","An organic approach to growing"],
["the-importance-of-note-taking","The importance of note taking"],
["what-to-consider","What to consider"],
["claires-essential-toolkit","Claires essential toolkit"],
["designing-your-garden","Designing your garden"],
["claires-vegetable-garden","Claires vegetable garden"],
["how-to-choose-what-to-grow","How to choose what to grow"],
["sowing-seeds","Sowing seeds"],
["raising-plants","Raising plants"],
["planting-out-young-lettuces","Planting out young lettuces"],
["supporting-the-growth-of-your-plants","Supporting the growth of your plants"],
["taking-care-of-your-tomato-plants","Taking care of your tomato plants"],
["growing-in-the-green-house","Growing in the green house"],
["troubleshooting-in-the-veg-patch","Troubleshooting in the veg patch"],
["harvesting-part-one","Harvesting, part 1"],
["perennial-fruits","Perennial fruits"],
["harvesting-part-two","Harvesting, part 2"],
["composting","Composting"],
["growing-your-plants-in-containers","Growing your plants in containers"],
["companion-planting","Companion planting"],
["seed-saving","Seed saving"],
["a-note-on-weeds","A note on weeds"],
["claire-summary","Claire summary"]
],
"the-complete-floristry-masterclass": [
["meet-willow","Meet willow"],
["the-essentials","The essentials"],
["finding-inspiration","Finding inspiration"],
["sourcing-your-flowers","Sourcing your flowers"],
["vases-and-containers-part1","Vases and containers part1"],
["vases-and-containers-part2","Vases and containers part2"],
["conditioning","Conditioning"],
["growing-part1","Growing part1"],
["growing-part2","Growing part2"],
["growing-part3","Growing part3"],
["dahlia-arrangement","Dahlia arrangement"],
["dahlia-arrangement-for-a-table","Dahlia arrangement for a table"],
["hand-tied-bouquet-part1","Hand tied bouquet part1"],
["hand-tied-bouquet-part2","Hand tied bouquet part2"],
["working-with-frogs","Working with frogs"],
["arrangement-for-your-table","Arrangement for your table"],
["table-runner","Table runner"],
["wedding-flowers-part1","Wedding flowers part1"],
["spring-branches","Spring branches"],
["tulips-part1","Tulips part1"],
["tulips-part2","Tulips part2"],
["mixing-flowers","Mixing flowers"],
["summer-centrepiece","Summer centrepiece"],
["sweet-geraniums","Sweet geraniums"],
["wedding-flowers-part2","Wedding flowers part2"],
["wedding-flowers-part3","Wedding flowers part3"],
["autumn-arrangement","Autumn arrangement"],
["flower-crowns","Flower crowns"],
["christmas-ingredients","Christmas ingredients"],
["christmas-wreath-part1","Christmas wreath part1"],
["christmas-wreath-part2","Christmas wreath part2"],
["christmas-garland","Christmas garland"],
["winter-table-arrangement","Winter table arrangement"],
["a-dried-flower-wreath-part-1","A dried flower wreath part 1"],
["a-dried-flower-wreath-part-2","A dried flower wreath part 2"],
["a-nasturtium-table","A nasturtium table"],
["a-christmas-planted-arrangement-with-amaryllis-and-hyacinths","A christmas planted arrangement with amaryllis and hyacinths"],
["spring-wreath","Spring wreath"],
["bobeche","Bobeche"],
["planted-bulb-arrangement","Planted bulb arrangement"],
["jasmine-kokedama","Jasmine kokedama"],
["easter-table","Easter table"],
["summary","Summary"]
],
"a-year-of-cut-flowers": [
["meet-the-land-gardeners","Meet the land gardeners"],
["influences-and-inspiration","Influences and inspiration"],
["designing-a-dedicated-cut-flower-bed","Designing a dedicated cut flower bed"],
["adding-cut-flowers-to-existing-beds","Adding cut flowers to existing beds"],
["planting-into-wilder-areas","Planting into wilder areas"],
["having-the-right-tools","Having the right tools"],
["woad-scabious-hesperis-and-cerinthe","Woad scabious hesperis and cerinthe"],
["angelica-and-apple-blossom","Angelica and apple blossom"],
["guelder-rose-euphorbia-currants-and-artichokes","Guelder rose euphorbia currants and artichokes"],
["harvesting","Harvesting"],
["arranging","Arranging"],
["low-maintenance-flowers-for-grassland","Low maintenance flowers for grassland"],
["sweet-peas-planting-out-and-creating-a-teepee","Sweet peas planting out and creating a teepee"],
["summer-in-the-garden-an-introduction","Summer in the garden an introduction"],
["peonies-cosmos-verbena-bonariensis-and-valerian","Peonies cosmos verbena bonariensis and valerian"],
["shrubs-lillies-and-digitalis","Shrubs lillies and digitalis"],
["favourite-perennial-flowers","Favourite perennial flowers"],
["favourite-annual-flowers","Favourite annual flowers"],
["picking-peonies","Picking peonies"],
["delphiniums","Delphiniums"],
["planting","Planting"],
["dividing","Dividing"],
["roses","Roses"],
["staking-and-picking","Staking and picking"],
["different-varieties-and-arranging","Different varieties and arranging"],
["cosmos","Cosmos"],
["sweet-peas-tying-in-and-collecting-seeds","Sweet peas tying in and collecting seeds"],
["planting-bulbs-in-grassland","Planting bulbs in grassland"],
["planting-tulip-bulbs","Planting tulip bulbs"],
["an-arrangement-using-autumn-favourites","An arrangement using autumn favourites"],
["bringing-winter-flowers-inside-part-one","Bringing winter flowers inside, part 1"],
["bringing-winter-flowers-inside-part-two","Bringing winter flowers inside, part 2"],
["bringing-winter-flowers-inside-part-three","Bringing winter flowers inside, part 3"],
["bringing-winter-flowers-inside-part-four","Bringing winter flowers inside, part 4"],
["forcing-bulbs","Forcing bulbs"],
["dividing-peonies","Dividing peonies"],
["planting-a-bare-root-rose","Planting a bare root rose"]
],
"grow-a-spectacular-garden-in-pots": [
["meet-arthur","Meet arthur"],
["using-decoupage-to-plan-your-garden-part-1","Using decoupage to plan your garden part 1"],
["spring-decoupage-part-2","Spring decoupage part 2"],
["spring-decoupage-part-3","Spring decoupage part 3"],
["summer-decoupage","Summer decoupage"],
["the-sowing-calendar","The sowing calendar"],
["the-garden-centre-part-1-selecting-your-bulbs","The garden centre part 1 selecting your bulbs"],
["the-garden-centre-part-2-added-extra","The garden centre part 2 added extra"],
["the-garden-centre-part-3-colour-palettes","The garden centre part 3 colour palettes"],
["the-garden-centre-part-4-pot-toppers","The garden centre part 4 pot toppers"],
["the-garden-centre-part-5-seeds","The garden centre part 5 seeds"],
["the-garden-centre-part-6-pots-and-containers","The garden centre part 6 pots and containers"],
["a-bulb-lasagne-part-1-removing-the-summer-show","A bulb lasagne part 1 removing the summer show"],
["a-bulb-lasagne-part-2-an-introduction-to-a-bulb-lasagne","A bulb lasagne part 2 an introduction to a bulb lasagne"],
["a-bulb-lasagne-part-3-preparing-the-soil","A bulb lasagne part 3 preparing the soil"],
["a-bulb-lasagne-part-4-tulips","A bulb lasagne part 4 tulips"],
["a-bulb-lasagne-part-5-hyacinths-dutch-irises-and-crocuses","A bulb lasagne part 5 hyacinths dutch irises and crocuses"],
["a-bulb-lasagne-part-6-kale-and-cardoon-toppers","A bulb lasagne part 6 kale and cardoon toppers"],
["a-bulb-lasagne-part-7-silver-birch-parrot-cage","A bulb lasagne part 7 silver birch parrot cage"],
["creating-a-birch-wigwam","Creating a birch wigwam"],
["arranging-pots-for-autumn-and-winter","Arranging pots for autumn and winter"],
["Early-Spring-pots","Early Spring pots"],
["Planting-summer-bulbs-Lilies","Planting summer bulbs Lilies"],
["Potting-up-dahlias","Potting up dahlias"],
["Pinching-out-sweet-pea-seedlings","Pinching out sweet pea seedlings"],
["cutting-flowers-pots-part-1","Cutting flowers pots part 1"],
["cutting-flowers-pots-part-2","Cutting flowers pots part 2"],
["cutting-flowers-pots-part-3","Cutting flowers pots part 3"],
["cutting-flowers-pots-part-4","Cutting flowers pots part 4"],
["an-arrangement-for-your-kitchen-table-part-1","An arrangement for your kitchen table part 1"],
["an-arrangement-for-your-kitchen-table-part-2","An arrangement for your kitchen table part 2"],
["a-tulip-and-wallflower-spring-wall","A tulip and wallflower spring wall"],
["planting-up-the-big-copper-for-summer-part-one","Planting up the big copper for summer, part 1"],
["planting-up-the-big-copper-for-summer-part-two","Planting up the big copper for summer, part 2"],
["planting-up-the-big-copper-for-summer-part-three","Planting up the big copper for summer, part 3"],
["watering-the-copper","Watering the copper"],
["direct-planting-dahlias","Direct planting dahlias"],
["hiding-the-shed","Hiding the shed"],
["the-tin-bath-in-early-summer","The tin bath in early summer"],
["arthurs-favourite-pots","Arthurs favourite pots"],
["planting-a-summer-pot-part-1","Planting a summer pot part 1"],
["planting-a-summer-pot-part-2","Planting a summer pot part 2"],
["salvias","Salvias"],
["the-summer-wall","The summer wall"],
["the-big-copper-in-bloom","The big copper in bloom"],
["the-tin-bath-in-late-summer","The tin bath in late summer"],
["supporting-a-large-dahlia","Supporting a large dahlia"],
["creating-an-island-of-pots","Creating an island of pots"],
["zinnias","Zinnias"],
["pressed-flower-christmas-card","Pressed flower christmas card"],
["christmas-alliums","Christmas alliums"]
],
"magnificent-pots": [
["an-introduction-to-magnificent-pots","An introduction to magnificent pots"],
["designing-pots","Designing pots"],
["a-sowing-and-planting-schedule","A sowing and planting schedule"],
["sowing-seeds-for-pots","Sowing seeds for pots"],
["potting-dahlias","Potting dahlias"],
["pricking-out-seedlings","Pricking out seedlings"],
["how-to-propagate-from-cuttings","How to propagate from cuttings"],
["soft-and-warm-palette","Soft and warm palette"],
["dark-and-rich-palette","Dark and rich palette"],
["boiled-sweet-palette","Boiled sweet palette"],
["soft-and-cool-palette","Soft and cool palette"],
["planting-drought-resistant-pots-for-tables","Planting drought resistant pots for tables"],
["planting-a-whopper-pot-for-summer","Planting a whopper pot for summer"],
["planting-a-summer-pot-for-a-shady-garden","Planting a summer pot for a shady garden"],
["the-whopper-pot-in-july","The whopper pot in july"],
["the-shade-pot-in-july","The shade pot in july"],
["the-dutch-yard-in-july","The dutch yard in july"],
["the-drought-tolerant-table-in-july","The drought tolerant table in july"],
["other-favourite-pot-recipes","Other favourite pot recipes"],
["a-whopper-pot-recipe","A whopper pot recipe"],
["perennial-pots-with-salvias","Perennial pots with salvias"],
["perennial-pots-with-achillea","Perennial pots with achillea"],
["dark-and-rich-pot-recipes","Dark and rich pot recipes"],
["september-pots-in-the-dutch-yard","September pots in the dutch yard"],
["final-words-pots","Final words pots"]
],
"indoor-gardening-masterclass": [
["meet-james","Meet james"],
["plant-care-light","Plant care light"],
["plant-care-water","Plant care water"],
["plant-care-growing-media","Plant care growing media"],
["plant-care-pests","Plant care pests"],
["ferns","Ferns"],
["cacti-and-succulents","Cacti and succulents"],
["orchids","Orchids"],
["carnivourous-plants","Carnivourous plants"],
["air-plants","Air plants"],
["indoor-gardens","Indoor gardens"],
["a-planted-table","A planted table"],
["terrariums-part-one","Terrariums, part 1"],
["terrariums-part-two","Terrariums, part 2"],
["growing-on-branches-part-one","Growing on branches, part 1"],
["growing-on-branches-part-two","Growing on branches, part 2"],
["miniature-living-wall","Miniature living wall"],
["growing-on-rocks","Growing on rocks"],
["aquascaping-part-one","Aquascaping, part 1"],
["aquascaping-part-two","Aquascaping, part 2"],
["growing-on-ceramics","Growing on ceramics"],
["kokedama","Kokedama"],
["wall-mounted-plants","Wall mounted plants"],
["paludariums","Paludariums"],
["fantasy-plants","Fantasy plants"],
["growing-plants-in-water","Growing plants in water"],
["propagating-edible-houseplants","Propagating edible houseplants"],
["sourcing-plants","Sourcing plants"]
],
"a-seasonal-guide-to-wild-gardening": [
["meet-poppy","Meet poppy"],
["autumn-in-poppys-garden","Autumn in poppys garden"],
["taking-inspiration-from-the-wild","Taking inspiration from the wild"],
["the-golden-rules-of-foraging","The golden rules of foraging"],
["making-the-most-of-apples","Making the most of apples"],
["how-to-make-apple-cider-vinegar","How to make apple cider vinegar"],
["what-is-soil","What is soil"],
["how-to-create-healthy-soil","How to create healthy soil"],
["why-compost","Why compost"],
["bokashi-fermentation","Bokashi fermentation"],
["design-and-planning-your-garden-with-poppy","Design and planning your garden with poppy"],
["planning-your-vegetable-patch-with-poppy","Planning your vegetable patch with poppy"],
["bare-root-perennials-with-poppy","Bare root perennials with poppy"],
["seed-saving-with-poppy","Seed saving with poppy"],
["creating-a-worm-bath","Creating a worm bath"],
["putting-the-garden-to-bed-in-an-ecological-way","Putting the garden to bed in an ecological way"],
["springtime-in-poppys-garden","Springtime in poppys garden"],
["water-harvesting-with-poppy","Water harvesting with poppy"],
["creating-ponds-to-encourage-wildlife","Creating ponds to encourage wildlife"],
["when-to-sow-seeds","When to sow seeds"],
["how-to-sow-seeds-with-poppy","How to sow seeds with poppy"],
["summertime-in-poppys-garden","Summertime in poppys garden"],
["how-to-succession-sow","How to succession sow"],
["creating-a-no-dig-bed","Creating a no dig bed"],
["planting-your-no-dig-bed","Planting your no dig bed"],
["growing-strawberries","Growing strawberries"],
["pest-and-disease-management","Pest and disease management"],
["caring-for-your-plants","Caring for your plants"],
["reframing-weeds","Reframing weeds"],
["how-to-make-nettle-beer","How to make nettle beer"]
],
"how-to-create-forever-flowers": [
["meet-bex","Meet bex"],
["inspiration-and-finding-your-style","Inspiration and finding your style"],
["the-kit-you-will-need","The kit you will need"],
["what-flowers-to-dry-part-one","What flowers to dry, part 1"],
["what-flowers-to-dry-part-two","What flowers to dry, part 2"],
["what-flowers-to-dry-part-three","What flowers to dry, part 3"],
["what-flowers-to-dry-part-four","What flowers to dry, part 4"],
["what-flowers-to-dry-part-five","What flowers to dry part five"],
["what-flowers-to-dry-part-six","What flowers to dry part six"],
["the-drying-process-part-one","The drying process, part 1"],
["the-drying-process-part-two","The drying process, part 2"],
["how-to-store-and-care-for-your-dried-flowers","How to store and care for your dried flowers"],
["sourcing-material","Sourcing material"],
["growing-your-own-flowers","Growing your own flowers"],
["when-and-how-to-harvest","When and how to harvest"],
["foraging-responsibly-for-materials","Foraging responsibly for materials"],
["displaying-dried-flowers-in-vessels-part-one","Displaying dried flowers in vessels, part 1"],
["displaying-dried-flowers-in-vessels-part-two","Displaying dried flowers in vessels, part 2"],
["displaying-dried-flowers-in-vessels-part-three","Displaying dried flowers in vessels, part 3"],
["a-wreath-with-foraged-material","A wreath with foraged material"],
["a-hand-tied-bouquet","A hand tied bouquet"],
["a-dried-flower-meadow-on-fabric","A dried flower meadow on fabric"],
["framed-dried-flowers-on-fabric","Framed dried flowers on fabric"],
["a-hanging-flower-cloud-part-one","A hanging flower cloud, part 1"],
["a-hanging-flower-cloud-part-two","A hanging flower cloud, part 2"],
["a-hanging-flower-cloud-part-three","A hanging flower cloud, part 3"],
["a-hanging-flower-cloud-part-four","A hanging flower cloud, part 4"],
["a-hanging-flower-cloud-part-five","A hanging flower cloud part five"],
["final-words-bex","Final words bex"]
],
"learn-the-art-of-flower-pressing": [
["introduction-to-flower-pressing","Introduction to flower pressing"],
["meet-melisma-and-amy","Meet melisma and amy"],
["why-press-flowers","Why press flowers"],
["getting-started-with-flower-pressing","Getting started with flower pressing"],
["essential-flower-pressing-equipment","Essential flower pressing equipment"],
["selecting-flowers-to-press","Selecting flowers to press"],
["storing-and-archiving","Storing and archiving"],
["working-with-light-and-fading-colour","Working with light and fading colour"],
["core-skills-part-one","Core skills, part 1"],
["core-skills-part-two","Core skills, part 2"],
["core-skills-part-three","Core skills, part 3"],
["core-skills-part-four","Core skills, part 4"],
["core-skills-part-five","Core skills part five"],
["core-skills-part-six","Core skills part six"],
["botanical-flower-pressing","Botanical flower pressing"],
["butterfly-ranunculus","Butterfly ranunculus"],
["hellebore-with-roots","Hellebore with roots"],
["create-a-complex-artwork-part-one","Create a complex artwork, part 1"],
["create-a-complex-artwork-part-two","Create a complex artwork, part 2"],
["create-a-complex-artwork-part-three","Create a complex artwork, part 3"],
["make-a-pressed-flower-lampshade-part-one","Make a pressed flower lampshade, part 1"],
["make-a-pressed-flower-lampshade-part-two","Make a pressed flower lampshade, part 2"],
["thank-you-and-farewell","Thank you and farewell"]
],
"advanced-floral-design": [
["the-transformative-power-of-flowers","The transformative power of flowers"],
["a-romantic-bridal-bouquet-part-one","A romantic bridal bouquet, part 1"],
["a-romantic-bridal-bouquet-part-two","A romantic bridal bouquet, part 2"],
["a-romantic-bridal-bouquet-part-three","A romantic bridal bouquet, part 3"],
["an-urn-arrangement-part-one","An urn arrangement, part 1"],
["an-urn-arrangement-part-two","An urn arrangement, part 2"],
["a-flower-cloud-part-one","A flower cloud, part 1"],
["a-flower-cloud-part-two","A flower cloud, part 2"],
["a-meadow-box-part-one","A meadow box, part 1"],
["a-meadow-box-part-two","A meadow box, part 2"],
["a-tall-table-arrangement-part-one","A tall table arrangement, part 1"],
["a-tall-table-arrangement-part-two","A tall table arrangement, part 2"],
["a-flower-arch-part-one","A flower arch, part 1"],
["a-flower-arch-part-two","A flower arch, part 2"],
["a-flower-arch-part-three","A flower arch, part 3"],
["planning-part-one-budgets-and-fees","Planning part one budgets and fees"],
["planning-part-two-creating-a-proposal","Planning part two creating a proposal"],
["planning-part-three-props-and-quantities","Planning part three props and quantities"],
["planning-part-4-other-considerations","Planning part 4 other considerations"],
["farewell-from-willow","Farewell from willow"]
],
"cut-and-come-again-masterclass": [
["meet-sarah","Meet sarah"],
["about-this-course","About this course"],
["how-to-grow-flowers-in-abundance","How to grow flowers in abundance"],
["the-magic-of-cut-and-come-again-flowers","The magic of cut and come again flowers"],
["sarahs-four-palettes","Sarahs four palettes"],
["creating-flower-combinations","Creating flower combinations"],
["choosing-the-right-soil-and-aspect-for-your-patch","Choosing the right soil and aspect for your patch"],
["planning-the-patch-for-season-one","Planning the patch for season one"],
["planning-the-patch-for-season-two","Planning the patch for season two"],
["planning-the-patch-for-season-three","Planning the patch for season three"],
["planning-the-patch-for-season-four","Planning the patch for season four"],
["planning-the-patch-for-season-five","Planning the patch for season five"],
["creating-a-sowing-calendar","Creating a sowing calendar"],
["sarahs-favourite-ways-to-sow-seeds","Sarahs favourite ways to sow seeds"],
["sowing-sweet-peas","Sowing sweet peas"],
["sowing-cobaea-scandens","Sowing cobaea scandens"],
["pricking-out-and-pinching-out","Pricking out and pinching out"],
["an-early-spring-arrangement","An early spring arrangement"],
["preparing-the-soil-in-the-cutting-patch","Preparing the soil in the cutting patch"],
["building-a-teepee-for-sweet-peas","Building a teepee for sweet peas"],
["planting-out-sweet-pea-seedings","Planting out sweet pea seedings"],
["planting-out-hardy-annuals","Planting out hardy annuals"],
["tulip-blight","Tulip blight"],
["arranging-with-tulips-and-narcissi-using-a-grid","Arranging with tulips and narcissi using a grid"],
["picking-tulips-for-an-arrangement","Picking tulips for an arrangement"],
["a-tulip-arrangement","A tulip arrangement"],
["planting-out-dahlias","Planting out dahlias"],
["planting-gladioli-bulbs","Planting gladioli bulbs"],
["planting-out-half-hardy-annuals","Planting out half hardy annuals"],
["planting-out-cobaea-scandens","Planting out cobaea scandens"],
["supporting-the-growth-of-scabious-and-ammi-majus","Supporting the growth of scabious and ammi majus"],
["staking-ammi-visnaga-with-a-clove-hitch","Staking ammi visnaga with a clove hitch"],
["supporting-a-dahlia-with-a-hazel-nest","Supporting a dahlia with a hazel nest"],
["the-cutting-patch-in-june","The cutting patch in june"],
["a-guide-to-picking-your-flowers","A guide to picking your flowers"],
["supporting-growth-with-chestnut-gates","Supporting growth with chestnut gates"],
["picking-deadheading-and-tying-in-sweet-peas","Picking deadheading and tying in sweet peas"],
["the-importance-of-pinching-out","The importance of pinching out"],
["why-mulch","Why mulch"],
["how-to-make-your-patch-successional","How to make your patch successional"],
["picking-and-arranging-with-ammi-majus","Picking and arranging with ammi majus"],
["sweet-peas-cerinthe-salvia-viridis-arrangement","Sweet peas cerinthe salvia viridis arrangement"],
["the-cutting-patch-in-july","The cutting patch in july"],
["the-cutting-patch-in-september","The cutting patch in september"],
["picking-and-arranging-cobaea-scandens","Picking and arranging cobaea scandens"],
["picking-and-supporting-dahlias","Picking and supporting dahlias"],
["arranging-dahlias-in-a-grid-with-amaranth-dill-and-panicum","Arranging dahlias in a grid with amaranth dill and panicum"],
["the-end-of-the-growing-season","The end of the growing season"]
],
"creating-a-romantic-english-country-garden": [
["meet-the-bannermans","Meet the bannermans"],
["developing-a-style-and-philosophy","Developing a style and philosophy"],
["the-story-of-ashington-manor","The story of ashington manor"],
["the-building-blocks-of-design","The building blocks of design"],
["how-to-build-a-planting-scheme","How to build a planting scheme"],
["colour-without-rules","Colour without rules"],
["order-beauty-and-chaos","Order beauty and chaos"],
["the-courtyard","The courtyard"],
["the-rose-garden-and-lavender-paths","The rose garden and lavender paths"],
["the-yews","The yews"],
["the-fernery","The fernery"],
["the-cottage-garden","The cottage garden"]
],
"how-to-grow-flowers-from-seed": [
["meet-clare","Meet clare"],
["what-to-consider-before-you-sow","What to consider before you sow"],
["planning-what-flowers-to-grow","Planning what flowers to grow"],
["planning-a-cut-flower-patch","Planning a cut flower patch"],
["overview-of-sowing-and-growing","Overview of sowing and growing"],
["the-kit-you-will-need-clare-foster","The kit you will need clare foster"],
["what-compost-to-use","What compost to use"],
["sowing-hardy-annuals-marigolds","Sowing hardy annuals marigolds"],
["sowing-anchusa","Sowing anchusa"],
["sowing-sweet-peas-clare","Sowing sweet peas clare"],
["sowing-perennials-echinacea","Sowing perennials echinacea"],
["direct-sowing-nasturtiums","Direct sowing nasturtiums"],
["sowing-half-hardy-annuals-clare","Sowing half hardy annuals clare"],
["aftercare-for-seedlings","Aftercare for seedlings"],
["planting-out-cosmos","Planting out cosmos"],
["flowers-in-border-from-seed","Flowers in border from seed"],
["cut-flower-patch-in-june","Cut flower patch in june"],
["tying-in-and-picking-sweet-peas","Tying in and picking sweet peas"],
["sowing-biennials","Sowing biennials"],
["planting-a-container","Planting a container"],
["the-gravel-garden","The gravel garden"],
["filling-gaps-in-the-dahlia-border","Filling gaps in the dahlia border"],
["growing-hollyhocks-in-the-gravel","Growing hollyhocks in the gravel"],
["home-grown-pots","Home grown pots"],
["companion-plants","Companion plants"],
["poppy-amazing-grey","Poppy amazing grey"],
["sourcing-seeds-chiltern-seeds","Sourcing seeds chiltern seeds"],
["collecting-seeds-theory","Collecting seeds theory"],
["what-to-look-for","What to look for"],
["harvesting-and-storing-effectively","Harvesting and storing effectively"],
["harvesting-later-flowering-seeds","Harvesting later flowering seeds"],
["planting-out-biennials-in-september","Planting out biennials in september"],
["final-words-from-clare","Final words from clare"]
],
"naturalistic-garden-design-masterclass": [
["meet-dan","Meet dan"],
["dans-approach-to-landscape-design","Dans approach to landscape design"],
["establishing-a-brief","Establishing a brief"],
["sense-of-place","Sense of place"],
["places-to-be-and-places-to-do","Places to be and places to do"],
["introduction-to-aspect-and-soil","Introduction to aspect and soil"],
["understanding-your-soil","Understanding your soil"],
["understanding-your-site","Understanding your site"],
["dans-design-process","Dans design process"],
["evaluating-your-plot","Evaluating your plot"],
["dans-materiality","Dans materiality"],
["creating-a-general-arrangement-and-zoning-plan","Creating a general arrangement and zoning plan"],
["dan-creating-a-mood-board","Dan creating a mood board"],
["creating-a-planting-plan","Creating a planting plan"],
["hillside-planting-design-part-1","Hillside planting design part 1"],
["hillside-planting-design-part-2","Hillside planting design part 2"],
["hillside-planting-design-part-3","Hillside planting design part 3"],
["hillside-planting-design-part-4","Hillside planting design part 4"],
["hillside-meadows-hedgerows-orchards","Hillside meadows hedgerows orchards"],
["hillside-the-kitchen-garden-part-1","Hillside the kitchen garden part 1"],
["hillside-the-kitchen-garden-part-2","Hillside the kitchen garden part 2"],
["the-old-rectory-introduction","The old rectory introduction"],
["the-old-rectory-water","The old rectory water"],
["the-old-rectory-meadows","The old rectory meadows"],
["the-old-rectory-mood","The old rectory mood"],
["final-words-with-dan","Final words with dan"],
["part-two-an-expert-guide-to-planting-design","Part two an expert guide to planting design"]
],
"an-expert-guide-to-planting-design": [
["introduction-dan-pearson","Introduction dan pearson"],
["a-layered-planting-system","A layered planting system"],
["naturalistic-planting-layout","Naturalistic planting layout"],
["introduction-the-pond-at-hillside","Introduction the pond at hillside"],
["design-considerations","Design considerations"],
["plant-selection","Plant selection"],
["planting-the-bank","Planting the bank"],
["planting-the-marginal-shelf","Planting the marginal shelf"],
["introduction-little-dartmouth","Introduction little dartmouth"],
["the-key-moves","The key moves"],
["establishing-the-planting-zones","Establishing the planting zones"],
["boundaries-meadows-and-materials","Boundaries meadows and materials"],
["the-front-terrace","The front terrace"],
["the-orchard-and-productive-garden","The orchard and productive garden"],
["the-herb-terrace","The herb terrace"],
["designing-the-walled-garden","Designing the walled garden"],
["the-walled-garden","The walled garden"],
["the-planting-plan-process","The planting plan process"],
["introduction-camden","Introduction camden"],
["the-shady-back-garden","The shady back garden"],
["the-design-process-camden","The design process camden"],
["the-south-facing-front-garden","The south facing front garden"],
["reflections","Reflections"],
["introduction-hillside","Introduction hillside"],
["the-perennial-garden","The perennial garden"],
["creating-a-successful-planting-scheme","Creating a successful planting scheme"],
["the-boundary-hedge","The boundary hedge"],
["grasses","Grasses"],
["beside-the-studio","Beside the studio"],
["the-barn-garden","The barn garden"],
["the-pictorial-meadow","The pictorial meadow"]
],
"how-to-heal-your-soil": [
["starting-out-on-a-journey-of-soil-health","Starting out on a journey of soil health"],
["what-is-so-important-about-soil-lg","What is so important about soil lg"],
["the-land-gardeners-climate-compost","The land gardeners climate compost"],
["testing-your-soil","Testing your soil"],
["cutting-and-preparing-new-beds","Cutting and preparing new beds"],
["green-manures-lg","Green manures lg"],
["how-to-make-a-compost-cake","How to make a compost cake"],
["a-compost-cake-after-six-months","A compost cake after six months"],
["storing-ingredients","Storing ingredients"],
["other-ways-to-make-compost","Other ways to make compost"],
["compost-teas","Compost teas"],
["preparing-an-existing-bed-for-planting","Preparing an existing bed for planting"],
["key-points-of-how-to-heal-your-soil","Key points of how to heal your soil"]
],
"the-art-of-gardening-at-sissinghurst": [
["meet-troy","Meet troy"],
["the-history-of-sissinghurst","The history of sissinghurst"],
["planting-bulbs-in-the-orchard-part-one","Planting bulbs in the orchard, part 1"],
["planting-bulbs-in-the-orchard-part-two","Planting bulbs in the orchard, part 2"],
["lifting-and-dividing-in-the-rose-garden","Lifting and dividing in the rose garden"],
["reworking-a-large-flower-bed","Reworking a large flower bed"],
["how-to-maintain-your-lawn","How to maintain your lawn"],
["adding-biennials-to-the-cottage-garden","Adding biennials to the cottage garden"],
["planting-a-shrub-rose-part-one","Planting a shrub rose, part 1"],
["pruning-a-shrub-rose-part-two","Pruning a shrub rose, part 2"],
["bending-a-rose-into-shape-part-one","Bending a rose into shape, part 1"],
["bending-a-rose-into-shape-part-two","Bending a rose into shape, part 2"],
["how-to-train-a-rose-up-a-wall","How to train a rose up a wall"],
["coppicing-hazel","Coppicing hazel"],
["protecting-tender-plants-over-winter","Protecting tender plants over winter"],
["the-beauty-of-rose-hips-in-autumn","The beauty of rose hips in autumn"],
["lifting-and-storing-dahlias-for-winter","Lifting and storing dahlias for winter"],
["managing-a-bed-in-late-winter","Managing a bed in late winter"],
["planting-narcissi-in-late-winter","Planting narcissi in late winter"],
["planting-a-bare-root-rose-troy","Planting a bare root rose troy"],
["trained-roses-in-the-rose-garden","Trained roses in the rose garden"],
["planting-a-pear-tree-in-the-orchard","Planting a pear tree in the orchard"],
["early-spring-bulbs-in-the-orchard","Early spring bulbs in the orchard"],
["winter-pruning-a-fruit-tree","Winter pruning a fruit tree"],
["assessing-your-beds-in-spring","Assessing your beds in spring"],
["adding-annual-poppies-to-the-bed","Adding annual poppies to the bed"],
["planting-perennials-into-gaps-in-the-bed","Planting perennials into gaps in the bed"],
["troys-tools-for-weeding","Troys tools for weeding"],
["staking-aconites-in-spring","Staking aconites in spring"],
["how-to-prune-spring-flowering-shrubs","How to prune spring flowering shrubs"],
["how-to-prune-a-tender-shrub","How to prune a tender shrub"],
["how-to-stake-irises","How to stake irises"],
["supporting-peonies-with-hazel-benders","Supporting peonies with hazel benders"],
["cutting-back-pulmonaria","Cutting back pulmonaria"],
["lifting-and-dividing-primulas","Lifting and dividing primulas"],
["the-nuttery-in-spring","The nuttery in spring"],
["using-clematis-in-the-garden","Using clematis in the garden"],
["tying-up-a-later-flowering-clematis","Tying up a later flowering clematis"],
["clematis-montana","Clematis montana"],
["the-purple-border-in-may","The purple border in may"],
["how-to-map-out-a-bed","How to map out a bed"],
["pottering-in-the-rose-garden","Pottering in the rose garden"],
["troy-takes-on-the-chelsea-chop","Troy takes on the chelsea chop"],
["tidying-up-bearded-irises","Tidying up bearded irises"],
["bokashi-composting","Bokashi composting"],
["layering-the-planting-troy","Layering the planting troy"],
["woody-shrubs-and-climbers-troy","Woody shrubs and climbers troy"],
["adding-the-perennial-layer-troy","Adding the perennial layer troy"],
["annuals-bulbs-and-biennials-troy","Annuals bulbs and biennials troy"],
["working-with-existing-plans-troy","Working with existing plans troy"],
["adding-cosmos-to-the-white-garden","Adding cosmos to the white garden"],
["the-wisteria","The wisteria"],
["lifting-and-dividing-irises","Lifting and dividing irises"],
["sissinghurst-in-its-surroundings","Sissinghurst in its surroundings"],
["revisting-the-best-rose","Revisting the best rose"],
["final-thoughts-troy","Final thoughts troy"]
],
"garden-landscape-photography-masterclass": [
["meet-jason","Meet jason"],
["finding-inspiration-jason","Finding inspiration jason"],
["the-exposure-triangle","The exposure triangle"],
["using-exposure-creatively","Using exposure creatively"],
["understanding-camera-and-lenses","Understanding camera and lenses"],
["kit-bag-essentials","Kit bag essentials"],
["understanding-neutral-density-filters","Understanding neutral density filters"],
["shooting-in-late-winter","Shooting in late winter"],
["wide-shots","Wide shots"],
["mid-shots","Mid shots"],
["macro-shots","Macro shots"],
["pre-visualisation","Pre visualisation"],
["finding-backlight","Finding backlight"],
["shooting-off-the-tripod","Shooting off the tripod"],
["shooting-on-the-tripod","Shooting on the tripod"],
["shooting-the-sunset","Shooting the sunset"],
["the-wide-part-one","The wide, part 1"],
["the-wide-part-two","The wide, part 2"],
["shooting-on-a-telephoto-lens","Shooting on a telephoto lens"],
["shooting-in-harder-light","Shooting in harder light"],
["low-key-lighting-at-home","Low key lighting at home"],
["backing-up","Backing up"],
["selection-and-processing","Selection and processing"],
["exporting","Exporting"],
["editing-belcombe-court","Editing belcombe court"],
["editing-low-key-images","Editing low key images"],
["goodbye-from-jason","Goodbye from jason"]
],
"the-building-blocks-of-flavour": [
["meet-thomasina-miers","Meet thomasina miers"],
["thomasinas-approach-food-for-now","Thomasinas approach food for now"],
["Chilli-Oil","Chilli Oil"],
["Herb-Oil-Spiced-Nuts-Pink-Pickled-Onion-and-Salad-Dressing","Herb Oil Spiced Nuts Pink Pickled Onion and Salad Dressing"],
["Sexy-Sauces-Roast-Carrot-Hummus","Sexy Sauces Roast Carrot Hummus"],
["Sexy-sauces-anchovy-mayo","Sexy sauces anchovy mayo"],
["Eating-The-Seasons-Upside-Down-Cake","Eating The Seasons Upside Down Cake"],
["Eating-the-Season-Roast-Squash-and-Radicchio-with-White-Mole-and-Chimichurri","Eating the Season Roast Squash and Radicchio with White Mole and Chimichurri"],
["Thomasinas-Essential-Kitchen-Kit","Thomasinas Essential Kitchen Kit"],
["Griddled-Leeks-with-Romesco-and-Toasted-Hazelnuts","Griddled Leeks with Romesco and Toasted Hazelnuts"],
["spiced-apple-and-pear-chutney","Spiced apple and pear chutney"],
["Sticky-Smoky-Lime-and-Tamarind-Relish","Sticky Smoky Lime and Tamarind Relish"],
["Rosemary-Sea-Salt-and-Pumpkin-Seed-Soda-Bread","Rosemary Sea Salt and Pumpkin Seed Soda Bread"],
["The-Ultimate-Club-Sandwich-with-Chipotle-Mayo","The Ultimate Club Sandwich with Chipotle Mayo"],
["Deliciously-Smooth-Chicken-Liver-Pate-with-Pasilla-Relish","Deliciously Smooth Chicken Liver Pate with Pasilla Relish"],
["Killer-Salads","Killer Salads"],
["SWEET-ROAST-RED-ONION-SALAD-WITH-LENTILS-WATERCRESS-AND-BLUE-CHEESE","SWEET ROAST RED ONION SALAD WITH LENTILS WATERCRESS AND BLUE CHEESE"],
["CLASSIC-CHICKEN-STOCK","CLASSIC CHICKEN STOCK"],
["ASIAN-CHICKEN-BROTH","ASIAN CHICKEN BROTH"],
["Marinades-and-Meat","Marinades and Meat"],
["festive-slow-cooked-beef-shin-in-a-Guinness-and-ancho-sauce-Part-1","Festive slow cooked beef shin in a Guinness and ancho sauce Part 1"],
["festive-slow-cooked-beef-shin-in-a-Guinness-and-ancho-sauce-Part-2","Festive slow cooked beef shin in a Guinness and ancho sauce Part 2"],
["Baked-mushroom-spinach-and-oloroso-Conchiglie","Baked mushroom spinach and oloroso Conchiglie"],
["hibiscus-and-Pear-trifle","Hibiscus and Pear trifle"],
["Mexican-green-brunch-eggs","Mexican green brunch eggs"],
["Pomegranate-granita","Pomegranate granita"],
["chocolate-and-tequila-mousse-pots-with-Armagnac-prunes","Chocolate and tequila mousse pots with Armagnac prunes"],
["Orange-lime-and-Sauternes-syllabub","Orange lime and Sauternes syllabub"],
["Sloe-Ginger-margarita","Sloe Ginger margarita"],
["Smoky-pineapple-sour","Smoky pineapple sour"],
["Orange-and-passion-fruit-cocktail-jellies","Orange and passion fruit cocktail jellies"],
["Nettlebed-Creamery","Nettlebed Creamery"],
["Laylas-Bakery","Laylas Bakery"],
["Brooks-Butchers","Brooks Butchers"],
["Thomisinas-local-market","Thomisinas local market"],
["Thomasinas-closing-thoughts","Thomasinas closing thoughts"]
],
"the-joy-of-healthy-eating": [
["meet-amelia-freer","Meet amelia freer"],
["taking-responsibility","Taking responsibility"],
["kitchen-confidence","Kitchen confidence"],
["preparing-to-nourish","Preparing to nourish"],
["food-philosophy","Food philosophy"],
["eating-the-rainbow","Eating the rainbow"],
["setting-goals","Setting goals"],
["mindful-eating-an-exercise","Mindful eating an exercise"],
["shopping-well","Shopping well"],
["kitchen-kit","Kitchen kit"],
["knife-skills","Knife skills"],
["why-vegetables","Why vegetables"],
["rainbow-vegetable-gratin","Rainbow vegetable gratin"],
["why-fruit","Why fruit"],
["poached-pears-and-earl-grey-tea","Poached pears and earl grey tea"],
["why-protein","Why protein"],
["miso-cod","Miso cod"],
["why-carbohydrates","Why carbohydrates"],
["sweet-potato-gnocchi","Sweet potato gnocchi"],
["why-healthy-fats","Why healthy fats"],
["crackers-and-hummus","Crackers and hummus"],
["digestion","Digestion"],
["how-to-build-a-healthy-plate","How to build a healthy plate"],
["plant-based-balance","Plant based balance"],
["the-role-of-nutritional-supplements","The role of nutritional supplements"],
["batch-cooking-and-meal-preparation","Batch cooking and meal preparation"],
["the-hidden-messages-in-food","The hidden messages in food"],
["joyful-eating-for-life","Joyful eating for life"],
["the-elephant-in-the-room","The elephant in the room"],
["amelia-freer-the-bigger-picture","Amelia freer the bigger picture"]
],
"an-expert-guide-to-enjoying-wine": [
["meet-helen","Meet helen"],
["how-to-go-on-a-journey-of-wine-discovery-one","How to go on a journey of wine discovery one"],
["how-to-go-on-a-journey-of-wine-discovery-two","How to go on a journey of wine discovery two"],
["the-language-of-wine-one","The language of wine one"],
["the-language-of-wine-two","The language of wine two"],
["the-main-grape-varieties","The main grape varieties"],
["how-to-taste-wine","How to taste wine"],
["where-and-how-to-buy-wine","Where and how to buy wine"],
["navigating-a-restaurant-wine-list","Navigating a restaurant wine list"],
["how-to-read-a-wine-label","How to read a wine label"],
["how-to-host-a-wine-tasting-with-friends","How to host a wine tasting with friends"],
["pairing-food-with-wine-one","Pairing food with wine one"],
["pairing-food-with-wine-two","Pairing food with wine two"],
["pairing-food-with-wine-three","Pairing food with wine three"],
["pairing-food-with-wine-four","Pairing food with wine four"],
["basic-overview-of-the-process-of-making-wine","Basic overview of the process of making wine"],
["meet-the-winemaker","Meet the winemaker"],
["sparkling-wine","Sparkling wine"],
["fortified-wines-one","Fortified wines one"],
["fortified-wines-two","Fortified wines two"],
["sweet-wines","Sweet wines"],
["rose","Rose"],
["helens-dream-dinner-party-wine-list","Helens dream dinner party wine list"],
["organic-natural-and-biodynamic-wines","Organic natural and biodynamic wines"],
["farewell","Farewell"]
],
"how-to-grow-exceptional-produce": [
["meet-jane","Meet jane"],
["biodynamic-growing-part-one","Biodynamic growing, part 1"],
["what-to-consider-before-you-start","What to consider before you start"],
["how-to-plan-your-plot-part-one","How to plan your plot, part 1"],
["how-to-plan-your-plot-part-two","How to plan your plot, part 2"],
["the-equipment-you-need","The equipment you need"],
["an-introduction-to-spring","An introduction to spring"],
["seeds-part-one","Seeds, part 1"],
["seeds-part-two","Seeds, part 2"],
["seeds-part-three","Seeds, part 3"],
["how-to-plan-your-plot-part-three","How to plan your plot, part 3"],
["how-to-plan-your-plot-part-four","How to plan your plot, part 4"],
["growing-and-harvesting-tulips-for-cut-flowers","Growing and harvesting tulips for cut flowers"],
["biodynamic-growing-part-two","Biodynamic growing, part 2"],
["an-introduction-to-summer","An introduction to summer"],
["seeds-part-four","Seeds, part 4"],
["seeds-part-five","Seeds part five"],
["summer-flowers-at-fern-verrow","Summer flowers at fern verrow"],
["tomatoes-part-one","Tomatoes, part 1"],
["tomatoes-part-two","Tomatoes, part 2"],
["growing-soft-fruit-part-one","Growing soft fruit, part 1"],
["growing-soft-fruit-part-two","Growing soft fruit, part 2"],
["growing-soft-fruit-part-three","Growing soft fruit, part 3"],
["caring-for-your-plants-jane","Caring for your plants jane"],
["an-introduction-to-autumn","An introduction to autumn"],
["harvesting-your-onions","Harvesting your onions"],
["drying-your-onions","Drying your onions"],
["janes-favourite-onion-varieties","Janes favourite onion varieties"],
["brassicas","Brassicas"],
["squashes-pumpkins-and-gourds","Squashes pumpkins and gourds"],
["janes-favourite-squash-varieties","Janes favourite squash varieties"],
["beans","Beans"],
["biodynamic-growing-part-three","Biodynamic growing, part 3"],
["storing-and-freezing","Storing and freezing"],
["composting-and-preparing-your-land-for-winter","Composting and preparing your land for winter"],
["farewell-from-jane","Farewell from jane"]
],
"the-art-of-paper-lampshade-making": [
["meet-rosi","Meet rosi"],
["in-this-course","In this course"],
["rosi-philosophy-of-design","Rosi philosophy of design"],
["understanding-paper-part-one","Understanding paper, part 1"],
["understanding-paper-part-two","Understanding paper, part 2"],
["understanding-paper-part-three","Understanding paper, part 3"],
["understanding-trims","Understanding trims"],
["shade-shapes-fittings-bulbs-and-flex","Shade shapes fittings bulbs and flex"],
["what-tools-are-needed","What tools are needed"],
["project-one-part-one","Project one, part 1"],
["project-one-part-two","Project one, part 2"],
["project-one-part-three","Project one, part 3"],
["project-one-part-four","Project one, part 4"],
["project-one-part-five","Project one part five"],
["project-one-part-six","Project one part six"],
["project-one-part-seven","Project one part seven"],
["project-one-part-eight","Project one part eight"],
["project-one-part-nine","Project one part nine"],
["project-one-part-ten","Project one part ten"],
["project-two-part-one","Project two, part 1"],
["project-two-part-two","Project two, part 2"],
["project-three-part-one","Project three, part 1"],
["project-three-part-two","Project three, part 2"],
["the-kitchen-rosi-tour","The kitchen rosi tour"],
["kitchen-seating-area-bar-and-den-rosi-tour","Kitchen seating area bar and den rosi tour"],
["the-sitting-room-rosi-tour","The sitting room rosi tour"],
["the-main-bedroom-rosi-tour","The main bedroom rosi tour"],
["the-main-bathroom-rosi-tour","The main bathroom rosi tour"],
["thank-you-and-farewell-rosi","Thank you and farewell rosi"]
],
"a-complete-guide-to-modern-upholstery": [
["meet-micaela","Meet micaela"],
["different-upholstery-styles","Different upholstery styles"],
["how-to-choose-fabric-micaela-sharp","How to choose fabric micaela sharp"],
["sourcing-on-location-atomic-micaela","Sourcing on location atomic micaela"],
["sourcing-on-location-bright-sparks-micaela","Sourcing on location bright sparks micaela"],
["sourcing-on-location-sanderson-micaela","Sourcing on location sanderson micaela"],
["project-one-where-to-begin","Project one where to begin"],
["designing-your-headboard","Designing your headboard"],
["project-one-the-essential-toolkit","Project one the essential toolkit"],
["materials","Materials"],
["create-the-template","Create the template"],
["transferring-the-shape-to-the-wood","Transferring the shape to the wood"],
["part-seven-constructing-your-headboard","Part seven constructing your headboard"],
["cutting-the-fabric","Cutting the fabric"],
["pinning-pieces-of-fabric-together","Pinning pieces of fabric together"],
["cutting-the-piping","Cutting the piping"],
["cutting-the-borders","Cutting the borders"],
["sewing-the-fabric-and-piping","Sewing the fabric and piping"],
["adding-your-first-staples","Adding your first staples"],
["top-section","Top section"],
["concave-section","Concave section"],
["side-sections","Side sections"],
["adding-the-piping","Adding the piping"],
["adding-the-borders","Adding the borders"],
["adding-the-polyester","Adding the polyester"],
["the-finished-headboard-micaela","The finished headboard micaela"],
["project-two-where-to-begin","Project two where to begin"],
["project-two-the-essential-toolkit","Project two the essential toolkit"],
["project-two-materials","Project two materials"],
["disassembling-your-chair","Disassembling your chair"],
["creating-the-template","Creating the template"],
["using-your-template-to-cut-the-new-fabric","Using your template to cut the new fabric"],
["project-two-cutting-the-piping","Project two cutting the piping"],
["sewing-the-piping","Sewing the piping"],
["sewing-the-piping-to-your-cushion-cover","Sewing the piping to your cushion cover"],
["sewing-the-zip","Sewing the zip"],
["sewing-the-borders","Sewing the borders"],
["bottom-section","Bottom section"],
["sewing-the-corners","Sewing the corners"],
["cutting-the-foam","Cutting the foam"],
["wrapping-the-foam","Wrapping the foam"],
["the-finished-box-cushion","The finished box cushion"],
["project-three-where-to-begin","Project three where to begin"],
["project-three-the-essential-toolkit","Project three the essential toolkit"],
["project-three-materials","Project three materials"],
["before-we-start","Before we start"],
["preparing-your-chair","Preparing your chair"],
["stripping-your-chair","Stripping your chair"],
["removing-the-outside-back","Removing the outside back"],
["the-frame-of-the-chair","The frame of the chair"],
["project-three-cutting-the-fabric","Project three cutting the fabric"],
["sewing-the-cover","Sewing the cover"],
["upholstering-the-frame","Upholstering the frame"],
["adding-the-hessian","Adding the hessian"],
["adding-the-foam","Adding the foam"],
["attaching-your-dacron","Attaching your dacron"],
["attaching-your-seat-platform","Attaching your seat platform"],
["adding-dacron-to-the-inside-back","Adding dacron to the inside back"],
["Covering-the-inside-back","Covering the inside back"],
["finishing-the-inside-back","Finishing the inside back"],
["webbing-the-arms","Webbing the arms"],
["covering-the-arms","Covering the arms"],
["webbing-the-outside-back","Webbing the outside back"],
["stitching-the-chair","Stitching the chair"],
["hand-sewing-the-front","Hand sewing the front"],
["covering-the-base","Covering the base"],
["the-finished-chair","The finished chair"],
["summary-micaela","Summary micaela"]
],
"an-introduction-to-decorative-painting": [
["meet-tess","Meet tess"],
["Tess-inspiration-and-style","Tess inspiration and style"],
["finding-inspiration-in-historical-buildings","Finding inspiration in historical buildings"],
["tess-tool-kit-part-one","Tess tool kit, part 1"],
["tess-tool-kit-part-two","Tess tool kit, part 2"],
["tess-tool-kit-part-three","Tess tool kit, part 3"],
["what-to-paint","What to paint"],
["brush-handling-and-mark-making","Brush handling and mark making"],
["key-patterns-and-motifs-part-one","Key patterns and motifs, part 1"],
["key-patterns-and-motifs-part-two","Key patterns and motifs, part 2"],
["key-patterns-and-motifs-part-three","Key patterns and motifs, part 3"],
["key-patterns-and-motifs-part-four","Key patterns and motifs, part 4"],
["stencilling","Stencilling"],
["creating-patterns-with-masking-tape-and-templates","Creating patterns with masking tape and templates"],
["creating-a-colour-wash-part-one","Creating a colour wash, part 1"],
["creating-a-colour-wash-part-two","Creating a colour wash, part 2"],
["creating-a-colour-palette","Creating a colour palette"],
["composition-and-design","Composition and design"],
["a-painted-lampshade-part-one","A painted lampshade, part 1"],
["a-painted-lampshade-part-two","A painted lampshade, part 2"],
["a-painted-lampshade-part-three","A painted lampshade, part 3"],
["a-painted-lampshade-part-four","A painted lampshade, part 4"],
["a-gypsy-wagon-frame-part-one","A gypsy wagon frame, part 1"],
["a-gypsy-wagon-frame-part-two","A gypsy wagon frame, part 2"],
["a-painted-sideboard-part-one","A painted sideboard, part 1"],
["a-painted-sideboard-part-two","A painted sideboard, part 2"],
["a-painted-sideboard-part-three","A painted sideboard, part 3"],
["a-painted-sideboard-part-four","A painted sideboard, part 4"],
["a-foliage-ceiling-mural-part-one","A foliage ceiling mural, part 1"],
["a-foliage-ceiling-mural-part-two","A foliage ceiling mural, part 2"],
["a-foliage-ceiling-mural-part-three","A foliage ceiling mural, part 3"],
["a-foliage-ceiling-mural-part-four","A foliage ceiling mural, part 4"]
],
"botanical-painting": [
["meet-katharine","Meet katharine"],
["the-materials-you-need","The materials you need"],
["how-to-create-the-illusion-of-form","How to create the illusion of form"],
["a-pencil-drawing-of-a-shallot","A pencil drawing of a shallot"],
["how-to-paint-a-spherical-specimen-in-colour-one","How to paint a spherical specimen in colour one"],
["how-to-paint-a-spherical-specimen-in-colour-two","How to paint a spherical specimen in colour two"],
["how-to-create-shine","How to create shine"],
["how-to-paint-grapes-with-bloom","How to paint grapes with bloom"],
["painting-a-japanese-anemone","Painting a japanese anemone"],
["painting-a-rose-one","Painting a rose one"],
["painting-a-rose-two","Painting a rose two"],
["working-with-yellow-part-one","Working with yellow, part 1"],
["working-with-yellow-part-two","Working with yellow, part 2"],
["how-to-achieve-pattern-and-detail","How to achieve pattern and detail"],
["final-words-katharine","Final words katharine"],
["christmas-holly","Christmas holly"]
],
"furniture-painting-masterclass": [
["meet-annie","Meet annie"],
["colourful-lessons-from-history","Colourful lessons from history"],
["seeking-inspiration-with-annie","Seeking inspiration with annie"],
["developing-your-own-style","Developing your own style"],
["finding-furniture-to-paint","Finding furniture to paint"],
["toolkit","Toolkit"],
["surfaces-to-paint","Surfaces to paint"],
["techniques-and-finishes","Techniques and finishes"],
["common-pitfalls-and-mistakes","Common pitfalls and mistakes"],
["colour-theory-part-1","Colour theory part 1"],
["colour-theory-part-2","Colour theory part 2"],
["colour-theory-part-3","Colour theory part 3"],
["smooth-finish","Smooth finish"],
["rustic-finish","Rustic finish"],
["decoupage","Decoupage"],
["painting-a-stencilled-floor","Painting a stencilled floor"],
["layered-stencilling-on-furniture","Layered stencilling on furniture"],
["painting-kitchen-cupboards","Painting kitchen cupboards"],
["painting-the-wall-mounted-kitchen-cabinets","Painting the wall mounted kitchen cabinets"],
["frottage","Frottage"],
["malachite","Malachite"],
["annies-summary","Annies summary"]
],
"the-art-of-weaving": [
["meet-maria-sigma","Meet maria sigma"],
["the-basic-toolkit-weaving","The basic toolkit weaving"],
["how-to-make-a-diy-frame-loom","How to make a diy frame loom"],
["how-to-do-a-basic-weave","How to do a basic weave"],
["how-to-weave-horizontal-stripes","How to weave horizontal stripes"],
["how-to-weave-vertical-stripes","How to weave vertical stripes"],
["how-to-use-mixed-colours-along-the-weft","How to use mixed colours along the weft"],
["how-to-make-tassels","How to make tassels"],
["how-to-cut-and-finish-your-weave","How to cut and finish your weave"],
["how-to-approach-colour","How to approach colour"],
["repurposing-fabrics-to-make-yarns","Repurposing fabrics to make yarns"],
["t-shirt-rag-rug","T shirt rag rug"],
["what-you-need","What you need"],
["planning-your-warp-and-weft","Planning your warp and weft"],
["setting-up-your-warp","Setting up your warp"],
["start-the-basic-weave","Start the basic weave"],
["set-up-the-strings-on-the-odd-and-even-warp","Set up the strings on the odd and even warp"],
["start-weaving-with-all-three-warp-colours","Start weaving with all three warp colours"],
["prepare-the-weft-yarn","Prepare the weft yarn"],
["start-weaving-with-the-main-weft-yarn","Start weaving with the main weft yarn"],
["changing-the-weft-yarn-colour","Changing the weft yarn colour"],
["checking-and-removing-your-weave-from-the-loom","Checking and removing your weave from the loom"],
["tie-knots-to-secure-weft","Tie knots to secure weft"],
["the-finished-weave","The finished weave"],
["visiting-Marias-studio","Visiting Marias studio"],
["making-a-round-placemat","Making a round placemat"],
["basic-equipment-for-a-placemat","Basic equipment for a placemat"],
["setting-up-the-loom","Setting up the loom"],
["considering-the-design-of-the-piece","Considering the design of the piece"],
["start-weaving-your-weft-yarn","Start weaving your weft yarn"],
["use-two-yarns-as-your-weft","Use two yarns as your weft"],
["reviewing-the-finished-weave-placemat","Reviewing the finished weave placemat"],
["cut-and-knot-the-weave","Cut and knot the weave"],
["cut-and-thread-all-the-loose-ends","Cut and thread all the loose ends"],
["the-finished-piece-placemat","The finished piece placemat"],
["conclusion-maria","Conclusion maria"]
],
"handsewn-lampshade-masterclass": [
["meet-chloe","Meet chloe"],
["toolkit-chloe","Toolkit chloe"],
["different-types-of-lampshades","Different types of lampshades"],
["choosing-your-fabrics","Choosing your fabrics"],
["choosing-your-trim","Choosing your trim"],
["basic-sewing-techniques-and-materials","Basic sewing techniques and materials"],
["introducing-the-two-projects","Introducing the two projects"],
["calculating-how-much-fabric-chloe","Calculating how much fabric chloe"],
["measuring-and-cutting-the-lining-fabric","Measuring and cutting the lining fabric"],
["measuring-and-cutting-the-outer-fabric-chloe","Measuring and cutting the outer fabric chloe"],
["gathering-fabric-with-a-sewing-machine","Gathering fabric with a sewing machine"],
["gathering-fabric-by-hand","Gathering fabric by hand"],
["preparing-your-lampshade","Preparing your lampshade"],
["velvet-trim-attaching-the-outer-fabric-to-the-frame","Velvet trim attaching the outer fabric to the frame"],
["velvet-trim-attaching-the-lining","Velvet trim attaching the lining"],
["velvet-trim-attaching-the-trim","Velvet trim attaching the trim"],
["frilly-bottom-attaching-the-lining-to-the-frame","Frilly bottom attaching the lining to the frame"],
["frilly-bottom-attaching-the-outer-fabric","Frilly bottom attaching the outer fabric"],
["frilly-bottom-creating-your-own-trim","Frilly bottom creating your own trim"],
["frilly-bottom-attaching-the-self-made-trims","Frilly bottom attaching the self made trims"],
["farewell-from-chloe","Farewell from chloe"]
],
"how-to-make-beautiful-curtains": [
["gemmas-introduction","Gemmas introduction"],
["equipment-guide-and-recommendations","Equipment guide and recommendations"],
["curtain-styles","Curtain styles"],
["guide-to-measuring","Guide to measuring"],
["choosing-fabric","Choosing fabric"],
["choosing-your-lining","Choosing your lining"],
["sewing-techniques","Sewing techniques"],
["machine-sewing","Machine sewing"],
["history-of-curtains-18th-century","History of curtains 18th century"],
["History-of-curtains-19th-century","History of curtains 19th century"],
["part-1","Part 1"],
["part-2","Part 2"],
["part-3","Part 3"],
["part-1-2","Part 1 2"],
["part-2-2","Part 2 2"],
["part-1-3","Part 1 3"],
["part-2-3","Part 2 3"],
["part-1-4","Part 1 4"],
["4-2","4 2"],
["4-3","4 3"],
["part-4-4","Part 4 4"],
["guide-to-hanging-window-curtains","Guide to hanging window curtains"]
],
"making-botanical-art-with-metal": [
["meet-jess","Meet jess"],
["the-art-of-metalwork","The art of metalwork"],
["jess-wheelers-toolkit","Jess wheelers toolkit"],
["jess-wheelers-key-techniques","Jess wheelers key techniques"],
["finding-inspiration-with-jess-part-one","Finding inspiration with jess, part 1"],
["finding-inspiration-with-jess-part-two","Finding inspiration with jess, part 2"],
["reviewing-your-plants","Reviewing your plants"],
["part-one-creating-the-leaf","Part one creating the leaf"],
["part-two-creating-the-stem","Part two creating the stem"],
["part-3-the-finished-project","Part 3 the finished project"],
["part-one-creating-the-central-stem","Part one creating the central stem"],
["part-two-cutting-out-the-leaves","Part two cutting out the leaves"],
["part-three-attaching-the-leaves-to-the-stem","Part three attaching the leaves to the stem"],
["part-four-the-finishing-touches","Part four the finishing touches"],
["part-one-creating-the-stem","Part one creating the stem"],
["part-two-creating-the-leaves","Part two creating the leaves"],
["part-three-arranging-and-creating-the-short-stems","Part three arranging and creating the short stems"],
["part-four-adding-the-leaves-to-the-main-stem","Part four adding the leaves to the main stem"],
["part-five-the-finished-garland","Part five the finished garland"],
["farewell-from-jess","Farewell from jess"]
],
"a-complete-guide-to-contemporary-quilting": [
["meet-julius","Meet julius"],
["What-makes-a-quilt","What makes a quilt"],
["Quilting-tools-and-materials","Quilting tools and materials"],
["Choosing-fabric-","Choosing fabric"],
["Finding-inspiration-","Finding inspiration"],
["Finding-your-colour-inspiration","Finding your colour inspiration"],
["Part-1-Basting","Part 1 Basting"],
["Part-2-The-basic-quilt-stitch","Part 2 The basic quilt stitch"],
["Part-3-Guiding-and-turning-stitches","Part 3 Guiding and turning stitches"],
["Part-4-Design-with-stitches","Part 4 Design with stitches"],
["Part-5-Cutting-binding-strips","Part 5 Cutting binding strips"],
["Part-6-Create-your-binding","Part 6 Create your binding"],
["Part-7-Binding-your-quilt","Part 7 Binding your quilt"],
["Part-8-Hand-finishing-your-binding","Part 8 Hand finishing your binding"],
["Part-1-Introduction-","Part 1 Introduction"],
["Part-2-Squares-and-rectangles","Part 2 Squares and rectangles"],
["Part-3-Simple-curves","Part 3 Simple curves"],
["Part-4-Half-moon-blocks","Part 4 Half moon blocks"],
["Part-5-Freehand-curves","Part 5 Freehand curves"],
["Part-6-Bold-stripes","Part 6 Bold stripes"],
["Part-7-Building-panels","Part 7 Building panels"],
["Part-8-Assembling-your-quilt-top","Part 8 Assembling your quilt top"],
["Part-1-Create-your-template","Part 1 Create your template"],
["Part-2-Design-your-cushion-top","Part 2 Design your cushion top"],
["Part-3-Applique-your-shapes-","Part 3 Applique your shapes"],
["Part-4-Quilt-and-finish-your-cushion","Part 4 Quilt and finish your cushion"],
["Summary-","Summary"]
],
"spotlight-on-natural-dyeing": [
["meet-sian","Meet sian"],
["getting-started-sian","Getting started sian"],
["the-basic-principles","The basic principles"],
["project-one-silk-ribbons","Project one silk ribbons"],
["mordanting-and-preparing-the-dye","Mordanting and preparing the dye"],
["dyeing-with-madder","Dyeing with madder"],
["dyeing-with-weld","Dyeing with weld"],
["dyeing-with-coreopsis","Dyeing with coreopsis"],
["finished-madder-and-coreopsis-ribbons","Finished madder and coreopsis ribbons"],
["dyeing-with-brazilwood","Dyeing with brazilwood"],
["project-two-shibori-napkins","Project two shibori napkins"],
["project-two-creating-pattern","Project two creating pattern"],
["project-three-bundle-dyeing","Project three bundle dyeing"],
["project-three-bundle-dyeing-part-two","Project three bundle dyeing, part 2"],
["farewell-from-sian","Farewell from sian"]
],
"spotlight-on-hand-built-pottery": [
["meet-freya","Meet freya"],
["creating-a-pinch-bowl-freya","Creating a pinch bowl freya"],
["designing-your-vase-freya","Designing your vase freya"],
["the-base-and-coils","The base and coils"],
["the-coiling-technique","The coiling technique"],
["building-the-body-of-the-vase","Building the body of the vase"],
["forming-the-neck","Forming the neck"],
["painting-your-vase","Painting your vase"],
["adding-the-finishing-touches","Adding the finishing touches"]
],
"designing-experiences": [
["meet-martin","Meet martin"],
["intro-to-the-course","Intro to the course"],
["martin-s-design-approach","Martin s design approach"],
["how-to-use-narrative-in-design","How to use narrative in design"],
["martin-s-guide-to-colour","Martin s guide to colour"],
["being-brave-with-colour","Being brave with colour"],
["an-introduction-to-the-broadwick-soho-hotel","An introduction to the broadwick soho hotel"],
["creating-a-narrative-for-hospitality-design","Creating a narrative for hospitality design"],
["presenting-the-design-concept","Presenting the design concept"],
["laying-out-connected-spaces","Laying out connected spaces"],
["designing-a-restaurant-dear-jackie","Designing a restaurant dear jackie"],
["history-and-design-approach","History and design approach"],
["designing-the-layout-and-flow","Designing the layout and flow"],
["layout-of-furniture","Layout of furniture"],
["designing-lighting-for-a-bar","Designing lighting for a bar"],
["the-palette-of-finishes","The palette of finishes"],
["lighting-considerations-in-hospitality-design","Lighting considerations in hospitality design"],
["a-note-on-acoustic-considerations","A note on acoustic considerations"],
["introduction-to-binderton-house","Introduction to binderton house"],
["the-drawing-room-part-1-function-materiality","The drawing room part 1 function materiality"],
["the-drawing-room-part-2-objects-layering","The drawing room part 2 objects layering"],
["the-kitchen-2","The kitchen 2"],
["the-guest-room","The guest room"],
["the-main-bedroom-2","The main bedroom 2"],
["the-main-bathroom","The main bathroom"],
["thank-you-and-farewell-3","Thank you and farewell 3"]
],
"a-guide-to-pigments-paints-palettes": [
["Meet-Edward","Meet Edward"],
["A-history-of-colour-in-the-home-part-1","A history of colour in the home part 1"],
["A-history-of-colour-in-the-home-part-2","A history of colour in the home part 2"],
["Colour-in-action-the-music-room","Colour in action the music room"],
["A-history-of-colour-in-the-home-part-3","A history of colour in the home part 3"],
["A-history-of-colour-in-the-home-part-4","A history of colour in the home part 4"],
["A-history-of-colour-in-the-home-part-5","A history of colour in the home part 5"],
["Creating-colour","Creating colour"],
["Colour-in-action-the-master-bathroom","Colour in action the master bathroom"],
["How-to-choose-paint","How to choose paint"],
["The-theory-of-colour-part-1","The theory of colour part 1"],
["The-theory-of-colour-part-2","The theory of colour part 2"],
["Working-with-colour-part-1","Working with colour part 1"],
["Working-with-colour-part-2","Working with colour part 2"],
["Working-with-colour-part-3","Working with colour part 3"],
["Colour-in-Action-the-master-bedroom","Colour in Action the master bedroom"],
["Creating-a-decorating-scheme-where-to-begin","Creating a decorating scheme where to begin"],
["Creating-a-decorating-scheme-how-to-refine","Creating a decorating scheme how to refine"],
["Colour-in-action-the-canal-bedroom","Colour in action the canal bedroom"],
["Frequently-asked-questions-part-1","Frequently asked questions part 1"],
["Colour-in-action-the-hallway","Colour in action the hallway"],
["Frequently-asked-questions-part-2","Frequently asked questions part 2"],
["Colour-in-action-the-green-bathroom","Colour in action the green bathroom"]
],
"introduction-to-resourceful-interior-styling": [
["Meet-Lisa","Meet Lisa"],
["The-essentials-of-styling-your-home","The essentials of styling your home"],
["How-to-use-a-moodboard-to-plan-your-room","How to use a moodboard to plan your room"],
["A-finished-project-The-garden-room","A finished project The garden room"],
["How-to-be-resourceful","How to be resourceful"],
["Kitchens-on-a-budget","Kitchens on a budget"],
["Ask-Lisa-Answers-to-common-styling-problems","Ask Lisa Answers to common styling problems"],
["Sourcing-furniture-and-accesories","Sourcing furniture and accesories"],
["Sourcing-on-location-Junk-and-Jewels","Sourcing on location Junk and Jewels"],
["Sourcing-on-location-The-French-House","Sourcing on location The French House"],
["Styling-in-action-Dining-Room","Styling in action Dining Room"],
["Styling-in-action-Kitchen","Styling in action Kitchen"],
["Styling-in-action-Coffee-Table","Styling in action Coffee Table"],
["Styling-in-action-Picture-Gallery","Styling in action Picture Gallery"],
["Styling-in-action-Shelves","Styling in action Shelves"]
]
};
var COVERS = window.COVERS = {
"learn-the-magic-of-decorating": "https://cdn.sanity.io/images/eqnrd3nu/production/8f37725fd1ba1fc2aca799c4b2b15ded881e37ed-1661x2160.jpg",
"the-ultimate-guide-to-interior-design": "https://cdn.sanity.io/images/eqnrd3nu/production/c7c7fb3d2d59965c70c11f9fee5caea5392fb531-2100x2731.jpg",
"the-advanced-guide-to-interior-design": "https://cdn.sanity.io/images/eqnrd3nu/production/c5aa72545d9f89993d1e27d92d25178e2653b705-2100x2731.jpg",
"designing-spaces-with-purpose": "https://cdn.sanity.io/images/eqnrd3nu/production/a4f508960cb966412c87d804f24a6530053e9da1-2100x2731.jpg",
"how-to-style-with-pattern-colour": "https://cdn.sanity.io/images/eqnrd3nu/production/c5ce10ebf22e20bdd0a95893cbbfa8d38fc56d90-2137x2731.jpg",
"a-guide-to-pigments-paints-palettes": "https://cdn.sanity.io/images/eqnrd3nu/production/9a799fdc2b87d7d067160dfccf8e8d6a899a6725-2100x2731.jpg",
"how-to-create-timeless-interiors": "https://cdn.sanity.io/images/eqnrd3nu/production/193ec5177d14e88db4e13545e3015c953ee73f65-2099x2729.jpg",
"how-to-be-a-successful-interior-designer": "https://cdn.sanity.io/images/eqnrd3nu/production/1378bee7bbd812acafc04660dfbbbd84c36f7983-2100x2731.jpg",
"how-to-be-mad-about-your-house": "https://cdn.sanity.io/images/eqnrd3nu/production/6f4b1ce97ef766c7b5f8b2ee27a504fa46949b05-2135x2731.jpg",
"how-to-design-your-dream-home": "https://cdn.sanity.io/images/eqnrd3nu/production/f23fdbb9e089c2bbd16c1c10db4099ba3109d065-2137x2731.jpg",
"a-definitive-guide-to-decorating": "https://cdn.sanity.io/images/eqnrd3nu/production/0f0f277a84c5085ca7b7c8d35c7be1b3ee9826fd-2100x2731.jpg",
"learn-to-design-dramatic-interiors": "https://cdn.sanity.io/images/eqnrd3nu/production/d5af216d0146580055d8f26a5f60348accec15cc-2137x2731.jpg",
"a-life-in-design": "https://cdn.sanity.io/images/eqnrd3nu/production/deefb35492c569e0e2bf4fa65a298c3a7ed0f0fa-5566x3711.jpg",
"designing-with-salvaged-and-reclaimed-materials": "https://cdn.sanity.io/images/eqnrd3nu/production/a9073d502ca3a4da5ea07f8e53414bc97fb813b1-2100x2731.jpg",
"design-interiors-for-entertaining": "https://cdn.sanity.io/images/eqnrd3nu/production/dce6ff762e1610aefb8c3e75d010907fec30ad9f-2099x2732.jpg",
"introduction-to-resourceful-interior-styling": "https://cdn.sanity.io/images/eqnrd3nu/production/9b0f4c4cb17c014a4eab0eaa213137ed78b2eb81-2137x2731.jpg",
"artfully-edited-interiors": "https://cdn.sanity.io/images/eqnrd3nu/production/7d3169cc77874b0937139d5be678bec53e937672-2099x2731.jpg",
"embrace-bold-interior-design": "https://cdn.sanity.io/images/eqnrd3nu/production/bee3ac4f04dcabd8dffd039e4f2f59d251999b09-2099x2733.jpg",
"spotlight-on-a-tranquil-home": "https://cdn.sanity.io/images/eqnrd3nu/production/5b01c7cb72aefe19c450f660b9b0dfc035c128e7-2099x2726.jpg",
"learn-the-art-of-lighting-design": "https://cdn.sanity.io/images/eqnrd3nu/production/9414bc49841bb1ef1d3c471f79641dcb654b07ca-2050x2731.jpg",
"create-a-perennial-paradise-in-pots": "https://cdn.sanity.io/images/eqnrd3nu/production/34afe5bc9ec48739f6ca54ebe816e50ac4bc6f26-1661x2160.jpg",
"the-fundamentals-of-garden-design": "https://cdn.sanity.io/images/eqnrd3nu/production/0d4003ebbba2d05fc34dedddc4a67e9c235f2520-2099x2729.jpg",
"grow-your-own-food": "https://cdn.sanity.io/images/eqnrd3nu/production/2e806336afd3a0066d58cdafb3237487e488bc45-2137x2731.jpg",
"the-complete-floristry-masterclass": "https://cdn.sanity.io/images/eqnrd3nu/production/7f1fb0c2e0c175830c4da07123567e00de30ee98-2099x2734.jpg",
"a-year-of-cut-flowers": "https://cdn.sanity.io/images/eqnrd3nu/production/d4e56fc8939986030d786b60c4d235d6c9a884c3-2099x2729.jpg",
"small-garden-design": "https://cdn.sanity.io/images/eqnrd3nu/production/9f9339f67f5d2e008a6ada3d39c6ebfcdba56dcd-2137x2731.jpg",
"grow-a-spectacular-garden-in-pots": "https://cdn.sanity.io/images/eqnrd3nu/production/dda7bf9646795550e2f9cfeac5ab9e36dbe9ccda-2100x2731.jpg",
"magnificent-pots": "https://cdn.sanity.io/images/eqnrd3nu/production/376f49f801fba86daf1c9441da07da8ad3d4e101-2100x2731.jpg",
"indoor-gardening-masterclass": "https://cdn.sanity.io/images/eqnrd3nu/production/790e7808f69ce9b4cf14b372157404003ad9002f-2050x2731.jpg",
"a-seasonal-guide-to-wild-gardening": "https://cdn.sanity.io/images/eqnrd3nu/production/ccd76dbf200fe0f0f7399b7ab84da00c832c578c-2100x2731.jpg",
"how-to-create-forever-flowers": "https://cdn.sanity.io/images/eqnrd3nu/production/2fec22a6f2f59568bce0c32ed6baee70a9ab4322-2099x2734.jpg",
"learn-the-art-of-flower-pressing": "https://cdn.sanity.io/images/eqnrd3nu/production/7e2d3dac0d325d28d0c2e6694eeed4d99759a9a5-2099x2734.jpg",
"advanced-floral-design": "https://cdn.sanity.io/images/eqnrd3nu/production/e8ef76091ddee1a732e05ca99a10295531a1d36c-2099x2729.jpg",
"cut-and-come-again-masterclass": "https://cdn.sanity.io/images/eqnrd3nu/production/4a041b6567365466717e068c628ce907a1dfbd7c-2100x2731.jpg",
"creating-a-romantic-english-country-garden": "https://cdn.sanity.io/images/eqnrd3nu/production/25989cf9ec87d5189de9bca321999ce74e408f0e-2100x2731.jpg",
"how-to-grow-flowers-from-seed": "https://cdn.sanity.io/images/eqnrd3nu/production/12ca6a90d434db5237517a6712d69daa12db9628-2100x2731.jpg",
"naturalistic-garden-design-masterclass": "https://cdn.sanity.io/images/eqnrd3nu/production/a0e49209dde91d2eda0128f564a5d49eeab090ac-2100x2731.jpg",
"an-expert-guide-to-planting-design": "https://cdn.sanity.io/images/eqnrd3nu/production/b9c452a106ac74b0f6f9c94d8442ad36b83f42b0-2100x2731.jpg",
"how-to-heal-your-soil": "https://cdn.sanity.io/images/eqnrd3nu/production/d7e1624b00fad8a80eb2f7f3b43ce7e5fc694b0f-2099x2729.jpg",
"the-art-of-gardening-at-sissinghurst": "https://cdn.sanity.io/images/eqnrd3nu/production/b256d06a34cb3c1d7ac6f126698d61ce5ce667f9-2099x1576.jpg",
"garden-landscape-photography-masterclass": "https://cdn.sanity.io/images/eqnrd3nu/production/0c1a9f9f7e3eceaa052b101ca9942580066bafa0-2099x2733.jpg",
"the-ultimate-guide-to-vegetarian-cooking": "https://cdn.sanity.io/images/eqnrd3nu/production/b6ee3dcdcb3d7e1e6f951668e06cde7fe7a15b08-2050x2731.jpg",
"the-building-blocks-of-flavour": "https://cdn.sanity.io/images/eqnrd3nu/production/1c0d849e451f09d683da591c4e9270dec2443586-2050x2731.jpg",
"the-joy-of-healthy-eating": "https://cdn.sanity.io/images/eqnrd3nu/production/54106e2302dca6c005807a234d653ab30de858e4-2137x2731.jpg",
"an-expert-guide-to-enjoying-wine": "https://cdn.sanity.io/images/eqnrd3nu/production/d81651b20061d92790325780d33e43cb7652ee40-2099x2731.jpg",
"how-to-grow-exceptional-produce": "https://cdn.sanity.io/images/eqnrd3nu/production/ed919e007b71e720bf9e8f02b854deb5f443e3ee-2137x2731.jpg",
"the-art-of-paper-lampshade-making": "https://cdn.sanity.io/images/eqnrd3nu/production/de24f74561646b32cc169872861971aea788ee7a-1661x2160.jpg",
"a-complete-guide-to-modern-upholstery": "https://cdn.sanity.io/images/eqnrd3nu/production/1f14003207a650e2791024be972593067bf9100c-2100x2731.jpg",
"an-introduction-to-decorative-painting": "https://cdn.sanity.io/images/eqnrd3nu/production/25d025eeb80e77a2208cbd16e48da1b73743b2ac-2100x2731.jpg",
"botanical-painting": "https://cdn.sanity.io/images/eqnrd3nu/production/28389c9ef11baaec04028cc266c2791b1861168b-2137x2731.jpg",
"furniture-painting-masterclass": "https://cdn.sanity.io/images/eqnrd3nu/production/75196ec6256781b4168d1101b6f3a8b7006fa69e-2099x2733.jpg",
"the-art-of-weaving": "https://cdn.sanity.io/images/eqnrd3nu/production/acbd222346f26f92b6afa92cf2ca1b6f99b210c2-2137x2731.jpg",
"handsewn-lampshade-masterclass": "https://cdn.sanity.io/images/eqnrd3nu/production/dc88d5668fa3491ac270bc952723a1396aa417fa-2137x2731.jpg",
"how-to-make-beautiful-curtains": "https://cdn.sanity.io/images/eqnrd3nu/production/e5ad5cbc3fdc5456b81e2eb97d16921b4c85a630-2099x2734.jpg",
"master-the-art-of-block-printing": "https://cdn.sanity.io/images/eqnrd3nu/production/da8da580d5725f83435bbc9f3bbe2c21bbae09f3-2099x2734.jpg",
"making-botanical-art-with-metal": "https://cdn.sanity.io/images/eqnrd3nu/production/9ee614c75890fadff41bb2f107dbee85d77f69c7-2099x2734.jpg",
"a-complete-guide-to-contemporary-quilting": "https://cdn.sanity.io/images/eqnrd3nu/production/5f00fc24f85e035ecb93a28bb9b3975ab6f41d87-2100x2731.jpg",
"spotlight-on-natural-dyeing": "https://cdn.sanity.io/images/eqnrd3nu/production/c76d27ee403c98f0fab421e654f7e8e388eeb100-2099x2734.jpg",
"spotlight-on-hand-built-pottery": "https://cdn.sanity.io/images/eqnrd3nu/production/2c697ab25fd17ea376d49fda94d0ce0002f05dd6-2099x2729.jpg",
"the-english-approach-to-decorating": "https://cdn.sanity.io/images/eqnrd3nu/production/efd72307028ad10724f560797a8d5cda9276b1cc-1661x2160.jpg",
"designing-experiences": "https://cdn.sanity.io/images/eqnrd3nu/production/48878adb655c153e9fb413420193cad95bf660d4-1661x2160.jpg",
"how-to-live-well-in-your-home": "https://cdn.sanity.io/images/eqnrd3nu/production/fad790b41bab24fed1e4c807b113af58962588a6-1661x2160.jpg"
};

/* Runs on Create Academy's lesson pages: fills the screen with the lesson's own video, maps the TV remote
   to it, and moves on to the next lesson when it ends. It never copies or saves the video. */
function mcPlayer(slug) {
  var KEY = 'mycourses1', HUB = '/robots.txt', d = document, v = null, tries = 0, t0 = Date.now(), over = false, hideAt = 0, timer = 0, choices = null, pick = 0;
  var S = {}; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  S.watched = S.watched || {}; S.pos = S.pos || {}; S.mine = S.mine || [];
  var c = COURSES.filter(function (x) { return location.pathname.indexOf('/' + x.id + '/lessons/') > -1; })[0];
  var L = c && LESSONS[c.id] || [], i = -1;
  L.forEach(function (l, n) { if (l[0] === slug) i = n; });
  var title = i > -1 ? L[i][1] : slug.replace(/-/g, ' '), next = i > -1 && L[i + 1], pk = (c ? c.id : '') + '/' + slug;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  if (c) { S.last = c.id; if (S.mine.indexOf(c.id) < 0) S.mine.unshift(c.id); S.pending = null; save(); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function clock(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }

  var css = d.createElement('style');
  css.textContent = 'html,body{background:#000!important;overflow:hidden!important}body *{visibility:hidden!important}' +
    '#mc{position:fixed;top:0;left:0;width:100%;height:100%;z-index:2147483647;pointer-events:none;color:#fff;font:400 32px/1.35 SamsungOne,Arial,sans-serif;text-align:left}' +
    '#mc h1{font:400 76px/1.1 Italiana,Didot,Georgia,serif;margin:12px 0 28px;color:inherit}#mc p{margin:0;color:inherit}' +
    '#mc .full{position:absolute;top:0;left:0;width:100%;height:100%;background:#f7f5f2;color:#23211e;padding:0 128px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center}' +
    '#mc .bar{position:absolute;left:0;right:0;bottom:0;padding:120px 96px 56px;background:linear-gradient(transparent,rgba(0,0,0,.8))}' +
    '#mc .line{height:6px;background:rgba(255,255,255,.35);margin:18px 0 12px}#mc .line i{display:block;height:100%;background:#fff}' +
    '#mc .row{display:flex;justify-content:space-between}#mc b{font-weight:400;display:inline-block;border:2px solid #8d867c;border-radius:60px;padding:16px 48px;margin:36px 28px 0 0}#mc b.on{background:#23211e;color:#fff;border-color:#23211e}';
  var ui = d.createElement('div'); ui.id = 'mc';
  function mount() { if (!css.parentNode) (d.head || d.documentElement).appendChild(css); if (ui.parentNode !== d.documentElement) d.documentElement.appendChild(ui); }
  function full(small, big, opts) {
    choices = opts || null; pick = 0;
    ui.innerHTML = '<div class="full"><p id="mcs">' + esc(small) + '</p><h1>' + esc(big) + '</h1><div>' + (opts || []).map(function (o, n) { return '<b class="' + (n ? '' : 'on') + '">' + esc(o[0]) + '</b>'; }).join('') + '</div></div>';
  }
  function bar(note) {
    if (over || !v || choices) return;
    ui.innerHTML = '<div class="bar"><p>' + esc(note || title) + '</p><div class="line"><i style="width:' + (100 * v.currentTime / (v.duration || 1)) + '%"></i></div><div class="row"><span>' + clock(v.currentTime) + '</span><span>' + clock(v.duration) + '</span></div></div>';
    hideAt = v.paused ? Infinity : Date.now() + 3500;
  }
  function hub() { keep(); location.href = HUB; }
  function lesson(l) { location.href = location.pathname.replace(/[^\/]+\/?$/, l[0]); }
  function keep() { if (v && v.duration && !over) { S.pos[pk] = v.currentTime; if (v.currentTime > v.duration * 0.95) watched(); save(); } }
  function watched() { if (!c) return; var w = S.watched[c.id] = S.watched[c.id] || []; if (w.indexOf(slug) < 0) w.push(slug); delete S.pos[pk]; save(); }

  /* The video may sit inside the site's own player element, so look inside those too. */
  function find(root, out) {
    var all = root.querySelectorAll('*');
    for (var n = 0; n < all.length; n++) { if (all[n].tagName === 'VIDEO') out.push(all[n]); if (all[n].shadowRoot) find(all[n].shadowRoot, out); }
    return out;
  }
  function best() {
    var a = find(d, []).filter(function (x) { return !x.loop && (x.currentSrc || x.src || x.srcObject || x.querySelector('source')); });
    a.sort(function (x, y) { return y.getBoundingClientRect().width - x.getBoundingClientRect().width; });
    return a[0];
  }
  function force(e, o) { for (var k in o) e.style.setProperty(k, o[k], 'important'); }
  function fill() {
    force(v, { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', 'max-width': 'none', 'max-height': 'none', margin: 0, 'object-fit': 'contain', background: '#000', visibility: 'visible', opacity: 1, transform: 'none', 'border-radius': 0, display: 'block', 'z-index': 2147483000 });
    for (var e = v.parentNode; e && e !== d.body && e !== d; e = e.parentNode || e.host) {
      if (e.host) { e = e.host; }
      if (e.style) force(e, { transform: 'none', filter: 'none', perspective: 'none', contain: 'none', 'will-change': 'auto', 'clip-path': 'none', 'backdrop-filter': 'none', opacity: 1 });
      if (e === d.body) break;
    }
  }
  function play() {
    var p = v.play();
    if (p && p.catch) p.catch(function () { if (v.paused && !over) bar('Press OK to play: ' + title); });
  }
  function attach(x) {
    v = x; v.muted = false; v.controls = false; choices = null;
    var resumed = false, start = function () { if (!resumed && v.duration) { resumed = true; var p = S.pos[pk]; if (p > 15 && p < v.duration - 20) v.currentTime = p; } };
    if (v.readyState > 0) start(); v.addEventListener('loadedmetadata', start);
    v.addEventListener('ended', done);
    v.addEventListener('playing', function () { if (!over) bar(); });
    fill(); play(); bar();
  }
  function done() {
    if (over) return; watched(); over = true;
    if (!next) return full('You finished', c ? c.title : title, [['Back to my courses', hub]]);
    var n = 6;
    full('Up next in ' + n, next[1], [['Play now', function () { lesson(next); }], ['Back to my courses', hub]]);
    timer = setInterval(function () { n--; var e = d.getElementById('mcs'); if (e) e.textContent = 'Up next in ' + n; if (n < 1) { clearInterval(timer); lesson(next); } }, 1000);
  }
  /* Some lessons wait for a click on their picture before the video is added. */
  function nudge() {
    var a = [].slice.call(d.querySelectorAll('button,[role=button],a')).filter(function (e) {
      var t = ((e.getAttribute('aria-label') || '') + ' ' + (e.textContent || '')).trim(), h = e.getAttribute('href') || '';
      return t.length < 40 && /^(play|watch|start|resume)\b/i.test(t) && !/trailer|preview|subscri|join|trial/i.test(t) && (!h || h.charAt(0) === '#' || h.split(/[?#]/)[0] === location.pathname);
    });
    if (a[0]) a[0].click();
  }
  function stuck() {
    full('This lesson didn’t start', 'Sign in to Create Academy, or try again', [['Sign in', function () { location.href = '/sign_in?return_to=' + encodeURIComponent(location.pathname); }], ['Try again', function () { location.reload(); }], ['Back to my courses', hub]]);
  }

  full(c ? c.title : 'Loading', title); mount();
  setInterval(function () {
    mount();
    if (over) return;
    if (v && !v.isConnected) v = null;
    if (!v) {
      var x = best(), s = Date.now() - t0;
      if (x) return attach(x);
      if (s > 1500 + tries * 2500 && tries < 4) { tries++; nudge(); }
      if (s > 14000 && !choices) stuck();
      return;
    }
    fill();
    if (v.duration && v.currentTime > v.duration - 0.4 && v.paused) return done();
    if (Date.now() > hideAt) { ui.innerHTML = ''; hideAt = Infinity; }
  }, 400);
  setInterval(function () { if (v && !v.paused) keep(); }, 5000);

  window.addEventListener('keydown', function (e) {
    var k = e.keyCode, used = true;
    if (choices) {
      if (k === 37 || k === 39) { pick = Math.max(0, Math.min(choices.length - 1, pick + (k === 39 ? 1 : -1))); [].forEach.call(ui.querySelectorAll('b'), function (b, n) { b.className = n === pick ? 'on' : ''; }); }
      else if (k === 13) { clearInterval(timer); choices[pick][1](); }
      else if (k === 10009 || k === 27) { clearInterval(timer); hub(); }
      else used = false;
    } else if (k === 10009 || k === 27 || k === 413) hub();
    else if (v && (k === 13 || k === 10252 || k === 415 || k === 19)) { if (k !== 19 && v.paused) play(); else v.pause(); bar(); }
    else if (v && (k === 37 || k === 39 || k === 412 || k === 417)) { v.currentTime = Math.max(0, Math.min((v.duration || 1e9) - 1, v.currentTime + (k === 37 ? -10 : k === 39 ? 10 : k === 412 ? -30 : 30))); bar(); }
    else if (k === 38 || k === 40) bar();
    else used = false;
    if (used) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
}

/* Lets the remote's arrows and OK reach the boxes and buttons on ordinary pages, such as sign-in. */
function mcPages() {
  var d = document, home = /(^|\.)createacademy\.com$/.test(location.hostname);
  var s = d.createElement('style');
  s.textContent = '.mcf{outline:5px solid #23211e!important;outline-offset:4px!important;box-shadow:0 0 0 4px #fff!important}#mch{position:fixed;left:0;right:0;bottom:0;z-index:2147483647;background:#23211e;color:#fff;font:26px/1.4 Arial,sans-serif;padding:14px 40px;text-align:center}';
  (d.head || d.documentElement).appendChild(s);
  var h = d.createElement('div'); h.id = 'mch'; h.textContent = 'Arrows move, OK selects, Back ' + (home ? 'returns to your courses' : 'goes back'); d.documentElement.appendChild(h);
  var cur = null;
  function list() { return [].slice.call(d.querySelectorAll('a[href],button,input,select,textarea,[role=button]')).filter(function (e) { var r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && !e.disabled && e.type !== 'hidden' && getComputedStyle(e).visibility !== 'hidden'; }); }
  function typing(e) { return e && (e.tagName === 'TEXTAREA' || e.tagName === 'INPUT' && !/^(checkbox|radio|submit|button)$/.test(e.type)); }
  function set(e) { if (!e) return; if (cur) cur.classList.remove('mcf'); cur = e; e.classList.add('mcf'); if (typing(d.activeElement)) d.activeElement.blur(); if (!typing(e)) e.focus(); e.scrollIntoView({ block: 'center' }); }
  function first() { var a = list(); return a.filter(typing)[0] || a[0]; }
  setTimeout(function () { if (!cur) set(first()); }, 1200);
  window.addEventListener('keydown', function (e) {
    var k = e.keyCode, dx = k === 39 ? 1 : k === 37 ? -1 : 0, dy = k === 40 ? 1 : k === 38 ? -1 : 0;
    if (k === 10009) { e.preventDefault(); e.stopImmediatePropagation(); if (home) location.href = '/robots.txt'; else history.back(); return; }
    if (k === 65376 || k === 65385) { if (typing(d.activeElement)) d.activeElement.blur(); return; }
    if (dx && typing(d.activeElement)) return;
    if (dx || dy) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (!cur || !cur.isConnected) return set(first());
      var a = cur.getBoundingClientRect(), b = null, m = 1e9;
      list().forEach(function (x) {
        if (x === cur) return; var r = x.getBoundingClientRect(), ox = (r.left + r.right - a.left - a.right) / 2, oy = (r.top + r.bottom - a.top - a.bottom) / 2;
        var along = dy ? dy * oy : dx * ox, side = Math.abs(dy ? ox : oy); if (along < 4 || (dx && side > along)) return;
        var sc = along + side * 0.6; if (sc < m) { m = sc; b = x; }
      });
      return set(b);
    }
    if (k === 13 && cur && cur.isConnected) { e.preventDefault(); e.stopImmediatePropagation(); if (typing(cur)) { cur.blur(); cur.focus(); } else cur.click(); }
  }, true);
}

function mcHome() {
document.documentElement.innerHTML = '<head><title>My courses</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Italiana&family=Jost:wght@300;400;500&display=swap"></head><body><main id="app"></main><div id="ask" role="dialog"><div></div></div><div id="toast"></div></body>';
var st = document.createElement('style'); st.textContent = "/* Avoids newer CSS (gap, inset, clamp) so older Samsung TVs can draw it. 1rem = 16px on a 1920 screen. */\nhtml{font-size:.8333vw;height:100%}\n*{box-sizing:border-box;min-width:0}\nbody{margin:0;height:100%;background:#f7f5f2;color:#23211e;color-scheme:light;font:400 2.1rem/1.4 Jost,SamsungOne,\"Helvetica Neue\",Arial,sans-serif;overflow:hidden}\n#app{height:100%;overflow-y:auto;overflow-x:hidden}\nbutton{font:inherit;color:inherit;border:0;background:none;text-align:left;cursor:pointer;padding:0;margin:0}\nbutton:hover{outline:.2rem solid #8d867c;outline-offset:.6rem}\nbutton:focus{outline:.3rem solid #23211e;outline-offset:.6rem}\nh1,h2,p{margin:0}\nh1,h2,.tile b{font-family:Italiana,Didot,\"Bodoni MT\",Georgia,serif;font-weight:400}\n.btn{border:1px solid #8d867c;border-radius:4rem;padding:1.2rem 3.2rem;min-height:44px;margin:0 2.2rem 1.2rem 0}\n.btn.main{background:#23211e;border-color:#23211e;color:#fff}\n@media (max-width:900px){html{font-size:8px}}\n@media (prefers-reduced-motion:reduce){*{transition:none!important}}\n\n\n.hero{display:flex;min-height:62rem}\n.hero .txt{flex:1;padding:6rem 5rem 5rem 8rem;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}\n.hero h1{font-size:8.4rem;line-height:1.04;margin:1.4rem 0 2rem;text-transform:uppercase}\n.hero p{color:#645e55}\n.hero .sub{font-size:2.5rem;margin-bottom:3.4rem}\n.hero .art{width:44%;flex:none;align-self:stretch;overflow:hidden;position:relative}\n.hero .art svg{position:absolute;top:0;left:0;width:100%;height:100%;display:block}\n.bar{width:40rem;max-width:100%;height:2px;background:#d3ccc2;margin:0 0 3.6rem}\n.bar i{display:block;height:100%;background:#23211e}\n.row{padding:5rem 0 0}\n.row h2{font-size:4rem;line-height:1.1;padding:0 8rem 1.8rem}\n.strip{display:flex;overflow-x:auto;padding:1.2rem 8rem 2rem;scrollbar-width:none}\n.strip::-webkit-scrollbar{display:none}\n.tile{flex:none;width:40rem;height:29rem;margin-right:2.8rem;padding:2.4rem 2.6rem;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between}\n.tile b{font-size:3.1rem;line-height:1.12;display:block;position:relative;max-width:32rem}\n.tile span{font-size:1.9rem;position:relative;color:#4d483f}\n.tile svg{position:absolute;right:-1.4rem;bottom:-1.4rem;width:17rem;height:17rem}\n.tile u{display:none}\n.tile.pic{background:none!important;padding:0}\n.tile.pic svg,.art.pic svg{display:none}\n.tile.pic u{display:block;width:100%;height:18.4rem;flex:none;background:#e9e3da center/cover no-repeat}\n.tile.pic b{font-size:2.5rem;max-width:none;width:100%;padding:1rem .4rem 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.tile.pic span{padding:0 .4rem .6rem}\n.art.pic{background:50% 20%/cover no-repeat}\n.top{padding:7rem 8rem 3.4rem}\n.top h1{font-size:6.6rem;line-height:1.05;margin-bottom:1rem}\n.top .acts{display:flex;flex-wrap:wrap;margin-top:3.2rem}\n.list{padding:3rem 8rem 7rem}\n.les{display:flex;align-items:center;width:100%;min-height:7rem;padding:1.1rem 2.4rem;border-bottom:1px solid #ddd6cc;font-size:2.4rem}\n.les em{font-style:normal;width:6rem;flex:none;color:#756e64}\n.les span{flex:1}\n.les i{font-style:normal;color:#756e64;font-size:2rem;margin-left:2rem}\n.les.next{background:#ece7df}\n.les:focus{background:#23211e;color:#fff;outline:0}\n.les:focus em,.les:focus i{color:#cfc7bb}\n.msg{padding:3rem 8rem;max-width:90rem}\n#ask{position:fixed;top:0;right:0;bottom:0;left:0;background:#f7f5f2;display:none;align-items:center;justify-content:center;padding:3rem}\n#ask.on{display:flex}\n#ask div{max-width:110rem}\n#ask h1{font-size:7.4rem;line-height:1.06;margin:0 0 4rem;text-transform:uppercase}\n#ask p{color:#645e55;margin-bottom:1.2rem}\n.foot{padding:5rem 8rem 7rem;color:#645e55;font-size:1.9rem}\n#toast{position:fixed;left:8rem;right:8rem;bottom:4rem;background:#23211e;color:#fff;padding:2rem 3rem;display:none}\n@media (max-width:900px){\n.hero{min-height:0}.hero .art{width:15rem}.hero .txt{padding:5rem 2rem 4rem}.hero h1{font-size:4.8rem}\n.top h1,#ask h1{font-size:4.8rem}\n.row h2,.strip,.list,.top,.foot,.msg{padding-left:2rem;padding-right:2rem}\n}\n"; document.head.appendChild(st);
/* Remote-friendly launcher. Plain ES5 so older TVs can run it. */
(function () {
  var SITE = 'https://www.createacademy.com', KEY = 'mycourses1';
  var app = document.getElementById('app'), ask = document.getElementById('ask'), toastEl = document.getElementById('toast');
  var tv = false;
  var COLORS = { interiors: '#e9e3da', garden: '#dfe1d8', food: '#ecdfd3', craft: '#e0dfde' };
  var NAMES = { interiors: 'Interiors', garden: 'Garden and flowers', food: 'Food and drink', craft: 'Arts and craft' };
  var ART = {
    /* paper lantern, branch in a vase, bowl with a pear, brushed ink circle */
    interiors: '<path d="M100 0v42" stroke="#4d483f" stroke-width="1.5"/><ellipse cx="100" cy="98" rx="66" ry="56" fill="#fffdf9"/><path d="M118 44a66 56 0 0 1 0 108q30-54 0-108z" fill="#d8cfc1"/><path d="M42 72q58 14 116 0M34 98q66 16 132 0M42 124q58 14 116 0" stroke="#bdb2a2" stroke-width="1.5" fill="none"/><path d="M86 42h28M86 154h28" stroke="#4d483f" stroke-width="4"/>',
    garden: '<path d="M96 122Q92 66 132 14M97 92Q78 70 60 66M108 58q22-6 36-2" stroke="#5d5a4c" stroke-width="2.5" fill="none"/><path d="M132 14q18 2 20 22-20-2-20-22zM60 66q-20-10-26 6 16 10 26-6zM144 56q18-10 26 6-16 10-26-6zM116 40q-22-4-22-22 20 4 22 22zM80 74q-4-20 12-28 8 18-12 28z" fill="#8b9078"/><path d="M86 122h24q-2 14 14 26 14 30-10 46H82q-24-16-10-46 16-12 14-26z" fill="#fbf9f5"/><path d="M102 122h8q-2 14 14 26 14 30-10 46h-14q20-24 6-46-6-10-4-26z" fill="#cdc7b9"/>',
    food: '<path d="M106 84q-26-2-24-30 2-14 14-18 4-16 14-14t10 18q14 8 12 24-2 20-26 20z" fill="#a99a72"/><path d="M110 22q-2-10 6-16" stroke="#4d483f" stroke-width="3" fill="none"/><path d="M26 84h148q-4 78-74 78T26 84z" fill="#fbf7f1"/><path d="M126 84h48q-4 78-74 78 36-20 26-78z" fill="#d3c2b0"/><path d="M76 162h48v8H76z" fill="#bba893"/>',
    craft: '<path d="M132 38C84 14 34 50 34 102s46 80 88 66 56-66 28-104" stroke="#2b2926" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M137 48C94 26 48 56 45 102" stroke="#e0dfde" stroke-width="2" fill="none"/><path d="M146 58q26 34 6 78" stroke="#2b2926" stroke-width="5" fill="none"/>'
  };
  var S = { watched: {}, mine: [], last: '', pending: null, lessons: {}, signed: false, pics: {}, pos: {} };
  var view = { name: 'home', id: '' }, homeFocus = '';

  try { var saved = JSON.parse(localStorage.getItem(KEY)); if (saved) for (var k in S) if (saved[k]) S[k] = saved[k]; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function art(c) { return '<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + ART[c.cat] + '</svg>'; }
  function scene(c) {
    return '<svg viewBox="0 0 440 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9d2c7"/><stop offset="1" stop-color="#c8bfb2"/></linearGradient></defs>' +
      '<path d="M0 0h440v460H0z" fill="url(#w)"/><path d="M60 0h120l170 372H230z" fill="#f1ece3" opacity=".75"/><path d="M210 0h64l166 364v8h-60z" fill="#f1ece3" opacity=".6"/>' +
      '<path d="M0 372h440v88H0z" fill="#b8ad9e"/><path d="M230 372h120l40 88H270zM380 372h60v88h-20z" fill="#d9cfc1"/>' +
      (c.cat === 'garden' || c.cat === 'food' ? '<ellipse cx="' + (c.cat === 'food' ? 235 : 240) + '" cy="384" rx="110" ry="9" fill="#8f8474" opacity=".45"/>' : '') +
      '<g transform="' + { interiors: 'translate(80 0) scale(1.4)', garden: 'translate(60 72) scale(1.6)', food: 'translate(70 132) scale(1.45)', craft: 'translate(95 80) scale(1.25)' }[c.cat] + '">' + ART[c.cat].replace('stroke="#e0dfde"', 'stroke="#e6dfd4"') + '</g></svg>';
  }
  function course(id) { for (var i = 0; i < COURSES.length; i++) if (COURSES[i].id === id) return COURSES[i]; }
  var COVER = window.COVERS || {};
  function ready(c) { return c && lessons(c).length > 0; }
  function lessons(c) { return LESSONS[c.id] || S.lessons[c.id] || []; }
  function seen(c, l) { return (S.watched[c.id] || []).indexOf(l[0]) > -1; }
  function next(c) { var L = lessons(c); for (var i = 0; i < L.length; i++) if (!seen(c, L[i])) return i; return -1; }
  function btn(act, label, cls) { return '<button class="btn ' + (cls || '') + '" data-act="' + act + '">' + label + '</button>'; }
  function signin() { return S.signed ? '' : btn('signin', 'Sign in'); }
  function courseUrl(c) { return SITE + '/online-courses/' + c.path; }

  /* ---------- Screens ---------- */
  function tile(c) {
    var L = lessons(c), done = (S.watched[c.id] || []).length;
    return '<button class="tile" style="background:' + COLORS[c.cat] + '" data-act="open:' + c.id + '">' + art(c) + '<u></u>' +
      '<b>' + esc(c.title) + '</b><span>' + esc(c.by) + '<br>' + (done && L.length ? done + ' of ' + L.length + ' watched' : c.n + ' lessons') + '</span></button>';
  }
  function row(name, list) {
    return list.length ? '<section class="row"><h2>' + name + '</h2><div class="strip">' + list.map(tile).join('') + '</div></section>' : '';
  }
  function home() {
    view = { name: 'home', id: '' };
    var c = ready(course(S.last)) ? course(S.last) : course(START), L = lessons(c), i = next(c), h = '<section class="hero"><div class="txt"><p>';
    if (i > -1) {
      h += (S.last ? 'Up next' : 'A place to start') + '</p><h1>' + esc(L[i][1]) + '</h1><p class="sub">' + esc(c.title) + ', lesson ' + (i + 1) + ' of ' + L.length + '</p>' +
        '<div class="bar"><i style="width:' + Math.round(100 * (S.watched[c.id] || []).length / L.length) + '%"></i></div><div>' +
        btn('play:' + c.id + ':' + i, 'Play', 'main') + btn('open:' + c.id, 'All lessons') + signin() + '</div>';
    } else {
      h += (L.length ? 'You finished' : 'Continue') + '</p><h1>' + esc(c.title) + '</h1><p class="sub">' + esc(c.by) + '</p><div>' + btn('open:' + c.id, 'Open course', 'main') + signin() + '</div>';
    }
    h += '</div><div class="art" data-pic="' + c.id + '">' + scene(c) + '</div></section>';
    h += row('My courses', S.mine.map(course).filter(ready));
    ['interiors', 'garden', 'food', 'craft'].forEach(function (cat) { h += row(NAMES[cat], COURSES.filter(function (x) { return x.cat === cat && ready(x); })); });
    h += '<div class="foot">' + btn('signin', 'Sign in to Create Academy again') + '<p>Lessons play on the Create Academy site with your own account. Your password is typed there and never seen or stored by this app. This is a personal app, not made by Create Academy.</p></div>';
    app.innerHTML = h; app.scrollTop = 0;
    dress();
    focus(homeFocus && app.querySelector('[data-act="' + homeFocus + '"]') || app.querySelector('button'));
  }
  function open(id) {
    var c = course(id), L = lessons(c), i = next(c), kept = S.mine.indexOf(id) > -1;
    if (!L.length) return act('page:' + id);
    view = { name: 'course', id: id };
    var h = '<section class="top" style="background:' + COLORS[c.cat] + '"><h1>' + esc(c.title) + '</h1><p>' + esc(c.by) + ', ' + (L.length || c.n) + ' lessons</p><div class="acts">' +
      (i > -1 ? btn('play:' + id + ':' + i, i ? 'Play lesson ' + (i + 1) : 'Play from the start', 'main') : btn('page:' + id, 'Open course page', 'main')) +
      btn('keep:' + id, kept ? 'Remove from my courses' : 'Add to my courses') +
      ((S.watched[id] || []).length ? btn('reset:' + id, 'Start over') : '') + btn('home', 'Back') + '</div></section>';
    h += '<div class="list">' + L.map(function (l, n) {
      return '<button class="les' + (n === i ? ' next' : '') + '" data-act="play:' + id + ':' + n + '"><em>' + (n + 1) + '</em><span>' + esc(l[1]) + '</span><i>' + (seen(c, l) ? 'Watched' : n === i ? 'Up next' : '') + '</i></button>';
    }).join('') + '</div>';
    app.innerHTML = h; app.scrollTop = 0; focus(app.querySelector('button'));
  }

  /* Cover pictures: read from each public course page, two at a time, then remembered. The drawings stay if one is missing. */
  var shown = {}, tried = {}, busy = 0, fails = 0;
  var bad = {};
  function pic(id) { return bad[id] ? '' : COVER[id] || S.pics[id]; }
  function spots(id) { return app.querySelectorAll('.tile[data-act="open:' + id + '"],[data-pic="' + id + '"]'); }
  /* Asks the image host for TV-sized versions; the originals are too big. */
  function sized(u, big) { return /^https:\/\/cdn\.sanity\.io\/images\//.test(u) ? u.split('?')[0] + (big ? '?w=960&q=80' : '?w=640&h=400&fit=crop&crop=top&q=75') : u; }
  function paint(id) {
    var e = spots(id);
    for (var i = 0; i < e.length; i++) {
      if (/ pic/.test(e[i].className)) continue;
      var box = e[i].querySelector('u') || e[i];
      box.style.backgroundImage = 'url("' + sized(pic(id), !e[i].querySelector('u')).replace(/["\\\n]/g, encodeURIComponent) + '")'; e[i].className += ' pic';
    }
  }
  function show(id) {
    if (shown[id]) return paint(id);
    var im = new Image(); im.onload = function () { shown[id] = 1; paint(id); };
    im.onerror = function () { delete S.pics[id]; bad[id] = 1; save(); }; im.src = sized(pic(id));
  }
  function dress() {
    COURSES.forEach(function (c) { if (pic(c.id)) show(c.id); });
    fetchPics();
  }
  function fetchPics() {
    if (!tv || fails > 3) return;
    var ids = S.mine.concat(COURSES.map(function (c) { return c.id; }));
    if (S.last) ids.unshift(S.last);
    for (var i = 0; i < ids.length && busy < 2; i++) if (!(pic(ids[i]) && ready(course(ids[i]))) && !tried[ids[i]] && course(ids[i])) getPic(course(ids[i]));
  }
  function getPic(c) {
    var x = new XMLHttpRequest(), over = false; tried[c.id] = 1; busy++;
    function done(html) {
      if (over) return; over = true; busy--;
      if (html) {
        fails = 0;
        var u = cover(html); if (u) { S.pics[c.id] = u; show(c.id); }
        if (!lessons(c).length) { var L = parse(html, c); if (L.length) S.lessons[c.id] = L; }
        save();
      } else fails++;
      if (!busy && view.name === 'home' && ask.className !== 'on') { var f = document.activeElement; homeFocus = f && f.getAttribute('data-act') || ''; home(); }
      setTimeout(fetchPics, 250);
    }
    try {
      x.open('GET', courseUrl(c)); x.timeout = 12000;
      x.onload = function () { done(x.status === 200 && x.responseText); }; x.onerror = x.ontimeout = function () { done(''); }; x.send();
    } catch (e) { done(''); }
  }
  function cover(html) {
    var m = new DOMParser().parseFromString(html, 'text/html').querySelector('meta[property="og:image"],meta[name="og:image"],meta[name="twitter:image"]');
    var u = m && m.getAttribute('content') || ''; if (u.charAt(0) === '/' && u.charAt(1) !== '/') u = SITE + u;
    return /^https:\/\//.test(u) ? u : '';
  }
  function parse(html, c) {
    var doc = new DOMParser().parseFromString(html, 'text/html'), as = doc.querySelectorAll('a[href*="/lessons/"]'), L = [], at = {};
    for (var i = 0; i < as.length; i++) {
      var p = as[i].getAttribute('href').split(/[?#]/)[0], m = p.match(/\/lessons\/([a-z0-9-]+)\/?$/i);
      if (!m || p.indexOf('/' + c.id + '/lessons/') < 0) continue;
      if (at[m[1]]) continue;
      at[m[1]] = 1;
      var t = m[1].replace(/-/g, ' ');
      L.push([m[1], t.charAt(0).toUpperCase() + t.slice(1)]);
    }
    return L;
  }

  /* ---------- Opening lessons ---------- */
  function go(url) {
    if (tv) {
      try {
        var ac = new tizen.ApplicationControl('http://tizen.org/appcontrol/operation/view', url), fail = function () { toast('The TV browser didn’t open. Open Internet from the Home screen and try again.'); };
        var any = function () { try { tizen.application.launchAppControl(ac, null, null, fail); } catch (e) { fail(); } };
        try { tizen.application.launchAppControl(ac, 'org.tizen.browser', null, any); } catch (e) { any(); }
      } catch (e) { toast('This TV can’t open the browser from an app.'); }
      return;
    }
    var a = document.createElement('a'); a.href = url; a.rel = 'noopener';
    if (window.top !== window) a.target = '_blank';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }
  function play(id, i) {
    var c = course(id), l = lessons(c)[i]; if (!l) return;
    S.last = id; if (S.mine.indexOf(id) < 0) S.mine.unshift(id);
    S.pending = null; save(); stop();
    go(courseUrl(c) + '/lessons/' + l[0]);
    if (tv || window.top !== window) setTimeout(function () { if (!document.hidden) back(); }, 1500);
  }
  /* Coming back from a lesson starts the next one after a short countdown, unless you were only gone a moment. */
  var timer = 0;
  function stop() { clearInterval(timer); timer = 0; var e = document.getElementById('count'); if (e) e.textContent = 'Up next'; }
  function count(n) {
    var e = document.getElementById('count'); stop();
    e.textContent = 'Up next in ' + n;
    timer = setInterval(function () { n--; if (n < 1) { stop(); act('done:1'); } else e.textContent = 'Up next in ' + n; }, 1000);
  }
  /* Shown when you come back from a lesson. */
  function back() {
    var p = S.pending, c = p && course(p.c), L = c && lessons(c); if (!c || !L[p.i]) return;
    var n = L[p.i + 1];
    ask.firstChild.innerHTML = '<p id="count">' + (n ? 'Up next' : 'Last lesson') + '</p><h1>' + esc(n ? n[1] : L[p.i][1]) + '</h1>' +
      (n ? btn('done:1', 'Play next lesson', 'main') : btn('done:0', 'Finish course', 'main')) +
      (n ? btn('done:0', 'Mark watched and stop') : '') + btn('later', 'I haven’t finished yet');
    ask.className = 'on'; focus(ask.querySelector('button'));
    if (n && window.top === window && Date.now() - p.t > 60000) count(10);
  }
  function closeAsk() { stop(); ask.className = ''; S.pending = null; save(); }

  function act(s) {
    var a = s.split(':'), id = a[1], p = S.pending;
    if (view.name === 'home' && a[0] === 'open') homeFocus = s;
    if (a[0] === 'open') open(id);
    else if (a[0] === 'home') home();
    else if (a[0] === 'play') play(id, +a[2]);
    else if (a[0] === 'page') { S.last = id; if (S.mine.indexOf(id) < 0) S.mine.unshift(id); save(); go(courseUrl(course(id))); }
    else if (a[0] === 'signin') { S.signed = true; save(); go(SITE + '/sign_in?return_to=%2Frobots.txt'); }
    else if (a[0] === 'keep') { var n = S.mine.indexOf(id); if (n > -1) S.mine.splice(n, 1); else S.mine.unshift(id); save(); open(id); focus(app.querySelector('[data-act="' + s + '"]')); }
    else if (a[0] === 'reset') { S.watched[id] = []; save(); open(id); }
    else if (a[0] === 'later') { closeAsk(); homeFocus = ''; home(); }
    else if (a[0] === 'done' && p) {
      var c = course(p.c), l = lessons(c)[p.i], w = S.watched[p.c] = S.watched[p.c] || [];
      if (w.indexOf(l[0]) < 0) w.push(l[0]);
      closeAsk(); homeFocus = ''; home();
      if (id === '1') play(p.c, p.i + 1);
    }
  }

  /* ---------- Remote ---------- */
  function focus(el) {
    if (!el) return; el.focus();
    var r = el.getBoundingClientRect(), strip = el.parentNode, H = window.innerHeight;
    if (ask.contains(el)) return;
    if (strip.className === 'strip') { var s = strip.getBoundingClientRect(), pad = parseFloat(getComputedStyle(strip).paddingLeft); strip.scrollLeft += r.left - s.left - pad; }
    if (el.parentNode.parentNode.className === 'txt' || el.parentNode.className === 'acts') app.scrollTop = 0;
    else app.scrollTop += r.top - (H - r.height) / 2;
  }
  function move(dx, dy) {
    var on = ask.className === 'on', all = (on ? ask : app).querySelectorAll('button'), cur = document.activeElement;
    if (!cur || cur.tagName !== 'BUTTON') return focus(all[0]);
    var a = cur.getBoundingClientRect(), best = null, score = 1e9, ax = (a.left + a.right) / 2, ay = (a.top + a.bottom) / 2;
    if (dx && cur.parentNode.className === 'strip') return focus(dx > 0 ? cur.nextElementSibling : cur.previousElementSibling);
    for (var i = 0; i < all.length; i++) {
      if (all[i] === cur) continue;
      var b = all[i].getBoundingClientRect(), bx = (b.left + b.right) / 2, by = (b.top + b.bottom) / 2, along, side;
      if (dy) { along = dy > 0 ? b.top - a.bottom : a.top - b.bottom; side = Math.abs(bx - ax); if (along < -2) continue; }
      else { if (Math.abs(by - ay) > a.height / 2) continue; along = dx > 0 ? b.left - a.right : a.left - b.right; side = 0; if (along < -2) continue; }
      var v = along * 20 + side;
      if (v < score) { score = v; best = all[i]; }
    }
    focus(best);
  }
  document.addEventListener('click', function (e) {
    var t = e.target; while (t && t !== document && !(t.getAttribute && t.getAttribute('data-act'))) t = t.parentNode;
    if (t && t !== document) act(t.getAttribute('data-act'));
  });
  document.addEventListener('keydown', function (e) {
    var k = e.keyCode, on = ask.className === 'on'; if (timer && k !== 13) stop();
    if (k === 37) move(-1, 0); else if (k === 39) move(1, 0); else if (k === 38) move(0, -1); else if (k === 40) move(0, 1);
    else if (k === 415 || k === 10252) { var m = (on ? ask : app).querySelector('.main'); if (m) act(m.getAttribute('data-act')); }
    else if (k === 10009 || k === 27) {
      if (on) act('later'); else if (view.name !== 'home') home();
      else { try { tizen.application.getCurrentApplication().exit(); } catch (x) { toast('Press Home or Exit on the remote to leave.'); } }
    } else return;
    e.preventDefault();
  });
  if (tv) ['MediaPlay', 'MediaPlayPause'].forEach(function (n) { try { tizen.tvinputdevice.registerKey(n); } catch (e) {} });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && S.pending) back(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted && S.pending) back(); });
  function toast(t) { toastEl.textContent = t; toastEl.style.display = 'block'; setTimeout(function () { toastEl.style.display = 'none'; }, 6000); }

  home(); if (S.pending) back();
})();

}
function start() {
  var root = document.documentElement; if (root.getAttribute('data-mycourses')) return; root.setAttribute('data-mycourses', '1');
  var site = /(^|\.)createacademy\.com$/.test(location.hostname), m = location.pathname.match(/\/lessons\/([^\/]+)/);
  if (site && location.pathname === '/robots.txt') mcHome();
  else if (site && m) mcPlayer(m[1]);
  else mcPages();
}
if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
