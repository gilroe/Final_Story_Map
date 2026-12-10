var config = {
    // The basemap style. OpenFreeMap's styles need no account and no key.
    style: "https://tiles.openfreemap.org/styles/fiord",

    // A marker at the centre of each chapter's view
    showMarkers: true,
    markerColor: "#3FB1CE",

    // A small overview map in one corner
    inset: true,
    insetStyle: "https://tiles.openfreemap.org/styles/fiord",
    insetPosition: "bottom-right", // "top-left", "top-right", "bottom-left" or "bottom-right"
    insetZoom: 3,
    insetOptions: {
        markerColor: "orange"
    },

    // The colour of the story panels: "light" or "dark"
    theme: "light",

    // 3D terrain (off here)
    use3dTerrain: false,

    // Move through the chapters by itself (off here)
    auto: false,

    title: "Visualizing Traffic in the Greater Toronto Area",
    subtitle: "The spatial distribution and analysis of traffic volume, collisions, and policy",
    byline: "By Ian Mintz, Isabela Hrehorsky, Gil Rowe, Terri MacKean",
    footer: "Data: <a href='https://github.com/UBCGeodata/ubc-geospatial-opendata' target='_blank'>UBC Geodata</a>. Imagery: EOxCloudless <a href='https://cloudless.eox.at' target='_blank'>https://cloudless.eox.at</a> by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2024). Elevation (chapter four): Terrain Tiles, accessed on 29 October 2026 from <a href='https://registry.opendata.aws/terrain-tiles' target='_blank'>https://registry.opendata.aws/terrain-tiles</a>. Videos: Musqueam Indian Band (chapter five) and Metro Vancouver (chapter six), on Vimeo. Basemap: <a href='https://openfreemap.org/' target='_blank'>OpenFreeMap</a>, <a href='https://openmaptiles.org/' target='_blank'>OpenMapTiles</a>, © <a href='https://www.openstreetmap.org/copyright' target='_blank'>OpenStreetMap contributors</a>. Created using the <a href='https://github.com/opengeos/maplibre-gl-storymaps' target='_blank'>MapLibre Storytelling</a> template, inspired by <a href='https://github.com/mapbox/storytelling' target='_blank'>Mapbox Storytelling</a>.",

    // The layers your story can show. Each layer starts invisible.
    // A chapter shows a layer when the layer's id is in the chapter's show list.
    layers: [
        // Traffic flow layer/style
           //from style.json. Adds the street lines and siplays them on the map
{id: 'streets_flow_map',
type: 'line',
data: 'https://raw.githubusercontent.com/gilroe/myfinalmap/main/streets_w_volume.geojson',
filter: ['any',['>=',['to-number', ['get', 'avg_daily_vol']],4511],['==', ['get', 'avg_daily_vol'], null]],
paint: {'line-color': [ 'case',   // sets line color gradient... based on the average daily volume data in GeoJSON
  ['==', ['get', 'avg_daily_vol'], null],'#777777',
  ['step',['to-number', ['get', 'avg_daily_vol']],
    "rgba(232, 214, 190, 0.6)",     // set opacity for smallest yet most abundant line (helps with visual hierarchy)
    4511, '#ef6548',
    11421, '#d7301f',
    20253, '#b30000',
    34472, '#67000d']
],
'line-opacity': 0.8,     //changes the line width depending on volume data
'line-width': [ 'interpolate',['linear'], ['coalesce', ['to-number', ['get', 'avg_daily_vol']], 0],  //coalesce treats null values as 0
    0, 1,
    4511, 2,
    11421, 3,
    20253, 4,
    34472, 5,]}
  }
// collision hotspot layer/style

//bike crash layer/style
],

    // The chapters, in the order a reader scrolls through them
    chapters: [
// Traffic flow map oirginal and able to move around
        {
            alignment: "left",
            title: "Traffic Volume and Flows",
            description: "...",
            location: { center: [-79.3832, 43.6532], zoom: 10, pitch: 0, bearing: 0 },
            style: "https://tiles.openfreemap.org/styles/fiord",
            show: { streets_flow_map: 1 },
            exploreAllowed: true,
            showMarker: false,
            legend: [
                { color: "#777777", label: "No data" },
                { color: "#E8D6BE", label: "Below 4,511" },
                { color: "#ef6548", label: "4,511–11,420" },
                { color: "#d7301f", label: "11,421–20,252" },
                { color: "#b30000", label: "20,253–34,471" },
                { color: "#67000d", label: "34,472+" }
            ],
        },
        // zoomed in look at down town
            {
            alignment: "left",
            title: "A Look at Downtown",
            description: "...",
            location: { center: [-79.3832, 43.6532], zoom: 14.5, pitch: 0, bearing: 0 },
            style: "https://tiles.openfreemap.org/styles/fiord",
            show: { streets_flow_map: 1 },
            exploreAllowed: true,
            showMarker: false,
            legend: [
                { color: "#777777", label: "No data" },
                { color: "#E8D6BE", label: "Below 4,511" },
                { color: "#ef6548", label: "4,511–11,420" },
                { color: "#d7301f", label: "11,421–20,252" },
                { color: "#b30000", label: "20,253–34,471" },
                { color: "#67000d", label: "34,472+" }
            ],
        },
// Collision hotspot map (maybe zoomed in look) then do a zoomed out one too

// Bike crash map
        
    ]
};

// Your own functions go below this line (see "Run your own code at a chapter" in README.md).
