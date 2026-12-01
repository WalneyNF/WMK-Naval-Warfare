"""WMK Material Studio — exemplos bpy originais, MIT.
Execute na aba Scripting de uma cena de teste. Não exclui objetos existentes.
Preparado para Blender 3.6 e 4.x; execução bpy ainda não validada.
"""
import bpy

def material(name, color, metallic, roughness):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    tree = mat.node_tree
    bsdf = tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    return mat, tree, bsdf

metal, tree, shader = material("WMK Metal Escovado", (.32,.40,.45), 1,.32)
wave = tree.nodes.new("ShaderNodeTexWave")
wave.wave_type = "BANDS"
wave.inputs["Scale"].default_value = 85
bump = tree.nodes.new("ShaderNodeBump")
bump.inputs["Strength"].default_value = .20
bump.inputs["Distance"].default_value = .01
tree.links.new(wave.outputs["Fac"], bump.inputs["Height"])
tree.links.new(bump.outputs["Normal"], shader.inputs["Normal"])

glass, tree, shader = material("WMK Vidro", (.82,.92,.96), 0,.08)
shader.inputs["IOR"].default_value = 1.45
socket = shader.inputs.get("Transmission Weight")
if socket is None:
    socket = shader.inputs.get("Transmission")
if socket is not None:
    socket.default_value = 1

rubber, tree, shader = material("WMK Borracha", (.035,.035,.035), 0,.85)
noise = tree.nodes.new("ShaderNodeTexNoise")
noise.inputs["Scale"].default_value = 60
bump = tree.nodes.new("ShaderNodeBump")
bump.inputs["Strength"].default_value = .15
bump.inputs["Distance"].default_value = .01
tree.links.new(noise.outputs["Fac"], bump.inputs["Height"])
tree.links.new(bump.outputs["Normal"], shader.inputs["Normal"])

for i, mat in enumerate((metal, glass, rubber)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1, location=(i*2.6,0,1))
    obj = bpy.context.object
    obj.name = mat.name + " Amostra"
    obj.data.materials.append(mat)
    for poly in obj.data.polygons:
        poly.use_smooth = True
print("WMK: três amostras criadas; use Material Preview.")
