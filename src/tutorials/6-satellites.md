---
title: Making Data from Satellites
date: "2022-01-19"
author: Dare Brawley
sequence: 6
cat: tutorial
published: true
---


## Multispectral satellite imagery 

This module will introduce you to multispectral satellite imagery, and to the process of visualizing phenomena through 'false color composites'. As an introduction we will create false color composites using Landsat satellite imagery of Puerto Rico captured just before and after [Hurricane Maria](https://en.wikipedia.org/wiki/Hurricane_Maria) (on September 17 2017 and October 3 2017).

After completing this exercise you will:
* have familiarity with basic characteristics of multispectral satellite imagery
* learned how to acquire Landsat satellite imagery through the U.S. Geological Survey
* created a false color composite from multispectral Landsat dataset

## Some Background on Working with Landsat Satellite Imagery

**Multispectral** satellite imagery refers to a type of data that records specific wavelength ranges in the electromagnetic spectrum. In the case of the Landsat program, the Landsat Satellite has sensors that are able to detect light waves beyond the [visible light spectrum](https://en.wikipedia.org/wiki/Visible_spectrum) (near infrared, shortwave infrared, and thermal infrared). Specific frequency ranges are each recorded in a distinct **band**.

A single Landsat 'image' is actually composed of multiple bands. Each band is an individual **raster** dataset where the value of each pixel records how much light the satellite captured in that band. These datasets are stored as individual `.tif` files which appear as monochromatic images when we load them in QGIS individually.

For example the image below shows band 5 from a Landsat 8 satellite image captured of the western portion of Puerto Rico on October 3, 2017:
![satellite12a]

This image shows wavelengths along the electromagnetic spectrum as well as the ranges that are captured by each Landsat band.  
![spectrum]

The field of remote sensing science is dedicated, in part, to understanding the different 'spectral signatures' of features on the earth's surface. In other words, what frequencies of light in the electromagnetic spectrum do various types of vegetation reflect? Do certain types of man-made surfaces reflect more shortwave infrared light? Does healthy vegetation reflect greater or less light in the near infrared range than vegetation in drought conditions?

From the answers to these questions researchers study topics like landscape change, [ecological vulnerability](https://landsat.visibleearth.nasa.gov/view.php?id=88873), and large scale [urban development](https://www.wired.com/2012/07/landsat-city-change/).

One of the ways that remote sensing scientists study these 'spectral signatures' is through creating color composite images using multiple of the monochromatic bands from multispectral imagery. This is a method by which each band is assigned a color (red, green, or blue) and its values are mapped onto an RGB color scale. We can make color composites that approximate a 'natural color' image of the earth's surface. Or we can combine different frequency ranges from the electro magnetic spectrum into **false color composites** to reveal different phenomena on the ground.
Below shows natural color and 'near infrared' false color composite images:
![compare]

[This introduction](https://www.earthdata.nasa.gov/learn/trainings/fundamentals-remote-sensing) to remote sensing from NASA provides a good entry point to further information on many of these concepts.

Students in this course might be interested in using Landsat satellite imagery as a base map for other analysis, or as an illustration of change over time in a particular area. 

Each Landsat satellite circles the globe on a 16 day cycle. Landsat 8 and 9 are offset, so together they cover the same place every 8 days. [This page](https://landsat.usgs.gov/landsat_acq) from the USGS is helpful for identifying the days of coverage for a particular area. From it we can see that the western portion of Puerto Rico falls between two paths of the landsat's orbit: the western portion of the island is captured on Day 1 of the cycle, and the eastern portion is captured on the 10th day of the cycle.

For a history of the Landsat Satellite program please see NASA's website [here](https://science.nasa.gov/mission/landsat/).

This exercise will walk through how to create false color composites using multiple landsat bands in QGIS and also how to download Landsat data from USGS. 

### Downloading Landsat satellite images

Landsat satellite data is freely available and can be downloaded via a number of different websites. We will be using the USGS website: [EarthExplorer](https://earthexplorer.usgs.gov/)

These are instructions for how to download Landsat satellite imagery via USGS for future reference, and for use in the assignment. These instructions are provided to assist you in obtaining your own satellite imagery for the assignment. 

But first complete this tutorial to get familiar with the steps involved -- for the tutorial landsat scenes have been provided to you, so scroll down to the next section **Creating False Color Composites**.  

1. Select `Register` and then follow steps to **Register for an EarthExplorer account**. You need to be logged in to download.
2. Use the map to zoom in to your area of interest 
3. In the `Coordinates` box select the `Use Map` button. Coordinates around the area you are viewing will populate into this menu.
![coordinates]
4. Select the date range you are interested 
5. Click through to `Data Sets`
6. In the `Data Sets` menu open the nested section for `Landsat` and then for `Landsat Collection 2 Level-1`
7. Check the box next to `Landsat 8-9 OLI/TIRS C2 L1`. (The screenshots below show the older Collection 1 names, which the USGS has retired. The steps are the same.)
![datasets]
8. Select `Additional Criteria` we will not make any selections here in this exercise, but note for future reference that you can use this to search only for images with less than a certain percentage of cloud cover.
9. Select `Results`. You should see a number of images for specified dates and paths. Here you can view the footprint of each image. As well as select images for download.

10. Find the images you are interested in downloading.
  
11. Click on the download icon (looks like a hard drive and a green arrow) for the first image.
12. In the menu that opens, select `Product Options`, then download the `Landsat Collection 2 Level-1 Product Bundle`. This includes all of the Landsat multispectral bands discussed previously. It is a large file (about 1 GB). To save space you can download individual bands from the same menu instead; bands 1 to 7 are enough for this tutorial.

![download]

13. a compressed file (a `.tar` file) will download, unzip it and save in the working directory you are using for your project. (If you need help on how to unzip a file see wikihow [here](https://www.wikihow.com/Unzip-a-File)).

## Creating False Color Composites

We will combine the separate Landsat bands into one layer using a tool that is built into QGIS, then choose which band is shown as red, green, and blue.

### Load Landsat data and combine the bands

Download the `landsat_sample.zip` compressed file from [here](/tutorials/data/landsat_sample.zip). This contains a clipped version of two landsat band sets showing the North West side of Puerto Rico before and after Hurricane Maria. They have been clipped to speed up processing times.

Unzip the file and save the folder within the `data`>`original` directory you have for this sequence.

In QGIS launch a new project and then select `Layer`>`Add Layer`>`Add Raster Layer`. Use the `...` button to navigate to the `landsat_sample` folder, then open the folder with the September 17 image, `LC08_L1TP_005047_20170917_20170929_01_T1`. Select bands 1-7 (all of the files ending in `.tif`) and click Open. Then click `Add`, and `Close`. You should now have 7 landsat bands in your layers panel. Each one is a separate black and white image.

Now combine them:

1. From the top menu select `Raster`>`Miscellaneous`>`Build Virtual Raster`.
2. Next to `Input layers` click the `...` button and check all seven bands. Make sure they are listed in order, from `B1` at the top to `B7` at the bottom, because this sets the band numbers. Drag them to reorder if you need to. Click `OK`.
3. Make sure `Place each input file into a separate band` is checked.
4. Next to `Virtual` choose where to save the file (your `processed` folder), and name it `sept17.vrt`.
5. Click `Run`, then `Close`.

A new layer with all seven bands is added to your project. You can turn off the seven single band layers.

### Choose the band combination

Open the `Layer Properties` of the new layer and go to the `Symbology` tab. The render type should be `Multiband color`. Set:

- `Red band` to Band 4
- `Green band` to Band 3
- `Blue band` to Band 2

Click `Apply`. This will show a `natural color` image whose colors are similar to what we are familiar with, because it uses the bands that capture wavelengths in the visible light spectrum. In other words, for the Landsat 8 satellite, bands 4, 3, and 2 capture what our eyes see as red, green, and blue light (see [this explanation](https://www.usgs.gov/faqs/what-are-best-landsat-spectral-bands-use-my-research) of the wavelengths of electromagnetic radiation detected by each landsat band).

Note: if the image looks too dark or washed out, zoom in to a bright-ish area of land and click the `Local Cumulative Cut Stretch` button in the Raster Toolbar. If you do not see this toolbar, right click on any toolbar and check `Raster Toolbar`.

A color composite using `4-3-2` for a 'natural color' image:

![natural]

To view a 'near infrared' image set the red, green, and blue bands to `5-4-3`. This type of 'false color composite' image is similar to infrared aerial photography and highlights vegetation in shades of red. Try these and others.

![infrared]

The combination of bands `6-5-2` is particularly well suited for looking at agriculture -- vegetation appears as shades of green and urban areas or bare soil appear as brown/magenta.

![agriculture]

Further information about band combinations and the kinds of phenomena they make visible can be found [in this overview guide from the USGS about the different features of each band](https://www.usgs.gov/faqs/what-are-best-landsat-spectral-bands-use-my-research) and [this guide](https://www.usgs.gov/faqs/what-are-band-designations-landsat-satellites) to the different bands in each generation of Landsat. This guide provides an overview of [different common band combinations](https://gisgeography.com/landsat-8-bands-combinations/). Take a look through these resources and test out combinations that are interesting to you.

### Compare before and after

Repeat the steps above with the October 3 image, in the folder `LC08_L1TP_005047_20171003_20171014_01_T1`. Use the same band combination for both layers and turn the top one on and off. Look for changes in the vegetation, and for the sediment washing out into the sea.

### Export false color composites

To export a false color composite as a GeoTiff image (that freezes the given false color composite you've chosen) right click on the layer in the layers panel. Select `Export`>`Save As` and choose `Rendered image` as your output mode, and select a location and file name to save the image. Once this false color composite is saved, it no longer holds the raw data of each of the Landsat bands that originally comprised it, but you can work with it as a base map or for other uses or bring it into a different program.

### Optional: the Semi-Automatic Classification Plugin

The "Semi-Automatic Classification Plugin" (SCP), developed by Luca Congedo, can also make color composites, and it adds many more tools for processing and classifying satellite images. It is an example of the kind of open source tools being developed by the QGIS community. You do not need it for this tutorial. Try it if you want to go on to supervised classification.

The plugin needs extra software that has to be installed first, and the steps depend on your computer and your version of QGIS. Follow the installation instructions in the [SCP manual for QGIS 3](https://semiautomaticclassificationmanual-v8.readthedocs.io/en/latest/installation.html), then install the plugin from `Plugins`>`Manage and Install Plugins`. Full documentation as well as related resources can be found [here](https://fromgistors.blogspot.com/p/semi-automatic-classification-plugin.html).

Once it is installed, open `Band set` from the SCP menu, add your seven bands in order, and choose Landsat 8 from the wavelength list. The plugin creates a layer called `Virtual Band Set 1`. Then use the `RGB=` list in the SCP toolbar to pick a combination such as `4-3-2`. The images below are from an older version of the plugin, so yours will look different.

![Preprocessing]

![RGB]

### Take it further: supervised classification

Beyond false color composites researchers use the spectral signatures for different features of the earths surface to classify land use and land cover and a variety of other phenomena. The [USGS for example](https://www.usgs.gov/core-science-systems/science-analytics-and-synthesis/gap/science/land-cover) produces and maintains data on land use and land cover which it creates using Landsat and other remotely sensed data.  

You can create your specific land use classifications using something called supervised classification. This is beyond the required scope of this assignment but if you are interested in going further please follow the instructions for using the SCP for creating your own land use classification contained in this external tutorial produced by the Applied Remote Sensing Training Program at NASA [here](https://www.earthdata.nasa.gov/learn/trainings/land-cover-classification-satellite-imagery)

## Assignment  

Create a map using Landsat Satellite imagery that shows land use change over time. Download two (or more!) images captured by the Landsat 8 or 9 satellites of the same location on different dates, import them into QGIS and symbolize with a false color composite that helps to highlight a change in the landscape that is visible in your chosen location.

#### Requirements 

- Your final work must be a designed map composition (gifs are okay here too) 
- Your designed map composition must include:
  - title
  - legend
  - scale bar
  - north arrow (your map doesn't need to have north pointing vertically...)
  - citations for all data sources (please use Chicago style or an equivalent)
  - projection used
- Answer the [four questions](/assignments/assignment05/#four-questions) on the Assignment 5 page, one sentence each


---
Module by Dare Brawley, fall 2021. Updated by Adam Vosburgh, Spring 2024.  

[satellite12a]: /tutorials/images/156/satellite12.png
[spectrum]: /tutorials/images/156/Landsat8_SpectralBands.jpg
[compare]: /tutorials/images/156/satellite13.png
[coordinates]: /tutorials/images/156/satellite001.png
[datasets]: /tutorials/images/156/satellite002.png
[install]: /tutorials/images/156/Satellite01.png
[dock]: /tutorials/images/156/satellite02.png
[Preprocessing]: /tutorials/images/156/satellite04.png
[Bandlist]: /tutorials/images/156/satellite06.png


[RGB]: /tutorials/images/156/satellite05.png
[natural]: /tutorials/images/156/satellite09.png
[agriculture]: /tutorials/images/156/satellite14.png
[infrared]: /tutorials/images/156/satellite10.png
[download]: /tutorials/images/156/satellite003.png
