const areaArray = [
    {
        name: "Ventral Tegmental Area",
        function: "Goal-directed behavior e.g., eating, drinking, movement",
        location: "Mesencephalon (midbrain), medial to substantia nigra",
        relationships: "Connects with amygdala, hypothalamus, hippocampus",
        locationUrl: "./images/VT.jpg",
        mainRole: "Motivation and reward"
    },
    {
        name: "Hypothalamus",
        function: "Internal balance within body e.g., hunger, thirst; regulation of hunger via hormones e.g., leptin, glucose, ghrelin",
        location: "Diencephalon, inferior to thalamus and superior to pituitary gland",
        relationships: "Connects with amygdala, hypothalamus, hippocampus",
        locationUrl: "./images/hypothalamus.jpg",
        mainRole: "Homeostasis"
    },
    {
        name: "Amygdala",
        function: "Detects threats based on senses",
        location: "Anteriormedial temporal lobe, anterior to hippocampus",
        locationUrl: "./images/amygdala.jpg",
        relationships: "Connects with hypothalamus to regulate heart and breathing rates, connects with pituitary gland to regulate endocrine system",
        mainRole: "Emotion"
    },
    {
        name: "Hippocampus",
        function: "Memory formation (encoding), explicit memories (facts, dates, etc), memory consolidation: strengthening of neural connections (long term potentiation)",
        location: "Medial temporal lobe",
        relationships: "Connects with amygdala",
        locationUrl: "./images/hippocampus.jpg",
        mainRole: "Memory and learning"
    },
    {
        name: "Fornix ",
        function: "Major connection pathway within the limbic system",
        location: "Fornix in corpus callosum, posterior to hippocampus, extends to hypothalamus (mammillary bodies)",
        relationships: "Fornix connects with the hippocampus and hypothalamus. All structures are interconnected and don't necessarily have well-defined borders",
        locationUrl: "./images/fornix.jpg",
        mainRole: "White matter pathway"
    }
]


const searchInput = $("#search-input");
const cardGrid = $("#card-grid");
const goBtn = $("#go");

// build the initial list of limbic areas
function populateAreaCards() {
    areaArray.forEach((areaObj) => {
        const card = $("<div>").addClass('area-card').addClass('item');

        const areaName = $("<span>").addClass('name').html(`${areaObj.name}`);
        const func = $("<span>").addClass('function').html(`<span class='first'>Function:</span> ${areaObj.function}`);
        const loc = $("<span>").addClass('location').html(`<span class='first'>Location:</span> ${areaObj.location}`);
        const mainRole = $("<span>").addClass('main-role').html(`<span class='first'>Main Role:</span> ${areaObj.mainRole}</span>`)
        const relationships = $("<span>").addClass('relationships').html(`<span class='first'>Relationships and pathways:</span> ${areaObj.relationships}`);
        const img = $("<div>").addClass("image").html(`<img src='${areaObj.locationUrl}'>`).css("display", "none");

        card.append(areaName, func, loc, mainRole, relationships, img);

        card.addClass("mix")
        card.attr({
            "data-type": areaObj.type,
            "data-function": areaObj.function,
            "data-CN": areaObj.number
        })

        cardGrid.append(card);
    })
}

populateAreaCards();

const mixer = mixitup(cardGrid, {
    multifilter: {
        enable: true
    }
})

$(".area-card").on('mouseenter', function() {
    $(this).find('.image').fadeIn({duration: 300});
})
$(".area-card").on('mouseleave', function() {
    $(this).find('.image').fadeOut({duration: 300});
})
