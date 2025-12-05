var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_TokoModern2_1 = new ol.format.GeoJSON();
var features_TokoModern2_1 = format_TokoModern2_1.readFeatures(json_TokoModern2_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TokoModern2_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TokoModern2_1.addFeatures(features_TokoModern2_1);
var lyr_TokoModern2_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TokoModern2_1, 
                style: style_TokoModern2_1,
                popuplayertitle: 'Toko Modern2',
                interactive: true,
                title: '<img src="styles/legend/TokoModern2_1.png" /> Toko Modern2'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_TokoModern2_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_TokoModern2_1];
lyr_TokoModern2_1.set('fieldAliases', {'Toko Moderen': 'Toko Moderen', 'x': 'x', 'y': 'y', 'Alamat': 'Alamat', });
lyr_TokoModern2_1.set('fieldImages', {'Toko Moderen': '', 'x': '', 'y': '', 'Alamat': '', });
lyr_TokoModern2_1.set('fieldLabels', {'Toko Moderen': 'inline label - always visible', 'x': 'no label', 'y': 'no label', 'Alamat': 'inline label - always visible', });
lyr_TokoModern2_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});