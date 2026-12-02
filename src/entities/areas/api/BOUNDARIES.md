# Almaty district boundary data

The district polygons in `almaty-districts.geo.json` are based on the
OpenStreetMap-derived GeoJSON published at
<https://github.com/akilbekov/almaty.geo.json> (`almaty-districts.geo.json`).
Its README states that the city and district boundaries were made from OSM.
The source file contains the eight current Almaty district relations and their
OSM relation IDs.

The source was downloaded on 2026-12-03. One tiny polygon overlap between the
Medeu and Almaly features was removed by assigning the shared sliver to Medeu;
no other district geometry was changed. The delivered polygons are valid and
have no pairwise interior overlap. District label anchors are generated from
interior representative points.

OpenStreetMap data is available under the Open Database License (ODbL).
Attribution is shown on the map as “© OpenStreetMap contributors · ODbL” and
links to <https://www.openstreetmap.org/copyright>.

These are open OSM-derived map boundaries, not a legal cadastral survey or an
official determination of administrative boundaries. Confirm against the
official city/geospatial authority before using them for legal or operational
decisions.
