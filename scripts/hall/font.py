"""Cuts one weight and width out of the variable font, because Blender wants a plain TTF."""
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

font = instantiateVariableFont(TTFont('src/fonts/archivo-latin.woff2'), {'wght': 800, 'wdth': 112})
font.flavor = None
font.save('archivo.ttf')
