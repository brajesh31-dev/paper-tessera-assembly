# Model contract

Seven fixed convex polygons with area total36. Quarter-turn around origin, normalize minima, integer translations. move rejects invalid pose and vertices outside0…12. Pair overlap uses separation on all edge normals; equality at projected interval boundary means no interior overlap. report returns actual polygons, positive-overlap pairs, containment in3…9 and exact fill iff all seven inside and no pair overlap. No general solver or physical guidance.
