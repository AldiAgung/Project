# from flask import Blueprint, render_template
# import pickle
# import pandas as panda
# import numpy as np

# tampilan = Blueprint(__name__, "tampilan")
# model = pickle.load(open(' ', 'rb'))

# @tampilan.route("/tampilan", methods = ['POST'])
# def prediksi():
#     return render_template('interface.html')

# @tampilan.route("/<name>")
# def beranda():
#     return render_template("interface.html")

items = []

class itembelanja():
        
    def __init__(self):
        self.items = items
        
    def add (self, item):
        self.items.append(item)
        
keranjang1 = itembelanja()
keranjang2 = itembelanja()
keranjang1.add("Apel")
print(keranjang1.items)
print(keranjang2.items)