var APP_DATA = {
  "scenes": [
    {
      "id": "0-salon-de-conferencias-puerta",
      "name": "SALON DE CONFERENCIAS PUERTA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.12129449263730052,
        "pitch": 0.3193582731597555,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.089897359442876,
          "pitch": 0.10506695333438287,
          "rotation": 0,
          "target": "2-pasillo-1"
        },
        {
          "yaw": -0.6185746393806184,
          "pitch": 0.1296567927387251,
          "rotation": 0,
          "target": "1-salon-de-conferencia-tv"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-salon-de-conferencia-tv",
      "name": "SALON DE CONFERENCIA TV",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.7671296954127236,
          "pitch": 0.12978835109144526,
          "rotation": 0,
          "target": "0-salon-de-conferencias-puerta"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-pasillo-1",
      "name": "PASILLO 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.146994788463795,
          "pitch": 0.2119644139614465,
          "rotation": 0,
          "target": "0-salon-de-conferencias-puerta"
        },
        {
          "yaw": -0.19806507451887612,
          "pitch": 0.11014745048000307,
          "rotation": 0,
          "target": "3-pasillo-exterior"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-pasillo-exterior",
      "name": "PASILLO EXTERIOR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.1090449560454,
          "pitch": 0.05137233763739779,
          "rotation": 0,
          "target": "2-pasillo-1"
        },
        {
          "yaw": 0.035892769494726195,
          "pitch": 0.07628279016110895,
          "rotation": 0,
          "target": "4-pasillo-interior"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-pasillo-interior",
      "name": "PASILLO INTERIOR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.69548673388131,
          "pitch": 0.13457147732230013,
          "rotation": 0,
          "target": "3-pasillo-exterior"
        },
        {
          "yaw": 0.31782305319107884,
          "pitch": 0.14218575915126763,
          "rotation": 0,
          "target": "5-centro-de-monitoreo-puerta"
        },
        {
          "yaw": 2.1268073505075105,
          "pitch": 0.08061496190148532,
          "rotation": 0,
          "target": "7-director-cibernetico"
        },
        {
          "yaw": 1.4910581779632857,
          "pitch": 0.14762102855729253,
          "rotation": 0,
          "target": "8-pasillo-interior-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-centro-de-monitoreo-puerta",
      "name": "CENTRO DE MONITOREO PUERTA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.8317863941989927,
          "pitch": 0.2195534943610209,
          "rotation": 0,
          "target": "4-pasillo-interior"
        },
        {
          "yaw": 1.2235295219388966,
          "pitch": 0.08387881874363323,
          "rotation": 0,
          "target": "6-centro-de-monitoreo-esquina"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-centro-de-monitoreo-esquina",
      "name": "CENTRO DE MONITOREO ESQUINA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.33715114697562143,
          "pitch": 0.10249311063603272,
          "rotation": 0,
          "target": "5-centro-de-monitoreo-puerta"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-director-cibernetico",
      "name": "DIRECTOR CIBERNETICO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.8767678117179063,
          "pitch": 0.20772122432712337,
          "rotation": 0,
          "target": "4-pasillo-interior"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-pasillo-interior-2",
      "name": "PASILLO INTERIOR 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.6059836647780248,
          "pitch": 0.15551075691220717,
          "rotation": 0,
          "target": "4-pasillo-interior"
        },
        {
          "yaw": 1.160227262344847,
          "pitch": 0.09724192198402193,
          "rotation": 0,
          "target": "7-director-cibernetico"
        },
        {
          "yaw": -0.7988320978443788,
          "pitch": 0.25551314597958097,
          "rotation": 0,
          "target": "10-asistente"
        },
        {
          "yaw": -0.22091647590224994,
          "pitch": 0.14305102378670753,
          "rotation": 0,
          "target": "12-laboratorio-de-informatica"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-subdirector",
      "name": "SUBDIRECTOR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.6723921841910894,
          "pitch": 0.28210030265095654,
          "rotation": 0,
          "target": "10-asistente"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-asistente",
      "name": "ASISTENTE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.544066011908045,
          "pitch": 0.28159098951786454,
          "rotation": 0,
          "target": "8-pasillo-interior-2"
        },
        {
          "yaw": 0.8179256637834627,
          "pitch": 0.28144894169698276,
          "rotation": 0,
          "target": "9-subdirector"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-cuarto-de-servidores",
      "name": "CUARTO DE SERVIDORES",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.2769472320703734,
          "pitch": 0.36105040841471236,
          "rotation": 0,
          "target": "12-laboratorio-de-informatica"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-laboratorio-de-informatica",
      "name": "LABORATORIO DE INFORMATICA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.116677792965044,
          "pitch": 0.3834166506771375,
          "rotation": 0,
          "target": "8-pasillo-interior-2"
        },
        {
          "yaw": -0.6674452608232286,
          "pitch": 0.14081232042061842,
          "rotation": 0,
          "target": "11-cuarto-de-servidores"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
