{
  "swagger": "2.0",
  "info": {
    "title": "CRMComercial Web API",
    "version": "9.0.2.1"
  },
  "host": "crm.ahora.es",
  "basePath": "/webapi",
  "schemes": [
    "https"
  ],
  "paths": {
    "/list/{objectname}": {
      "get": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Get object data",
        "parameters": [
          {
            "in": "path",
            "name": "objectname",
            "description": "Entity object name to get data.",
            "required": true,
            "type": "string"
          },
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/{objectname}/{viewname}": {
      "get": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Get data using flexygo view.",
        "parameters": [
          {
            "in": "path",
            "name": "objectname",
            "description": "Entity object name to get data.",
            "required": true,
            "type": "string"
          },
          {
            "in": "path",
            "name": "viewname",
            "description": "Flexygo view name to get data.",
            "required": true,
            "type": "string"
          },
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/{objectname}": {
      "get": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Get data schema from flexygo entity.",
        "parameters": [
          {
            "in": "path",
            "name": "objectname",
            "description": "Entity object name to get data schema.",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/{objectname}/{viewname}": {
      "get": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Get data schema from flexygo view.",
        "parameters": [
          {
            "in": "path",
            "name": "objectname",
            "description": "Entity object name to get data schema.",
            "required": true,
            "type": "string"
          },
          {
            "in": "path",
            "name": "viewname",
            "description": "Flexygo view name to get data schema.",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/{objectname}": {
      "get": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Get object data using filter param",
        "parameters": [
          {
            "in": "path",
            "name": "objectname",
            "description": "Entity object name to get data.",
            "required": true,
            "type": "string"
          },
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the object",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      },
      "post": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Insert new object in database",
        "consumes": [
          "application/json"
        ],
        "parameters": [
          {
            "in": "path",
            "name": "objectname",
            "description": "Entity object name to insert data.",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "schema": {
              "type": "object",
              "example": "{\"FieldOne\":1,\"FieldTwo\":\"ValueString\"}"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      },
      "put": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Update object data using filter param",
        "consumes": [
          "application/json"
        ],
        "parameters": [
          {
            "in": "path",
            "name": "objectname",
            "description": "Entity object name to get data.",
            "required": true,
            "type": "string"
          },
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the object",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "schema": {
              "type": "object",
              "example": "{\"FieldOne\":1,\"FieldTwo\":\"ValueString\"}"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      },
      "delete": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Delete object data using filter param",
        "parameters": [
          {
            "in": "path",
            "name": "objectname",
            "description": "Entity object name to delete data.",
            "required": true,
            "type": "string"
          },
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the object",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/{objectname}/{id}": {
      "get": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Get object data using ID",
        "parameters": [
          {
            "in": "path",
            "name": "objectname",
            "description": "Entity object name to get data.",
            "required": true,
            "type": "string"
          },
          {
            "in": "path",
            "name": "id",
            "description": "Object ID",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      },
      "put": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Update object data using ID",
        "consumes": [
          "application/json"
        ],
        "parameters": [
          {
            "in": "path",
            "name": "objectname",
            "description": "Entity object name to update data.",
            "required": true,
            "type": "string"
          },
          {
            "in": "path",
            "name": "id",
            "description": "Object ID",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "schema": {
              "type": "object",
              "example": "{\"FieldOne\":1,\"FieldTwo\":\"ValueString\"}"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      },
      "delete": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Delete object data using ID",
        "parameters": [
          {
            "in": "path",
            "name": "objectname",
            "description": "Entity object name to delete data.",
            "required": true,
            "type": "string"
          },
          {
            "in": "path",
            "name": "id",
            "description": "Object ID",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/exec/{processname}": {
      "post": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Execute flexygo process without object",
        "consumes": [
          "application/json"
        ],
        "parameters": [
          {
            "in": "path",
            "name": "processname",
            "description": "Process Name in flexygo processes repository.",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "schema": {
              "type": "object",
              "example": "{\"FieldOne\":1,\"FieldTwo\":\"ValueString\"}"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/exec/{processname}/{objectname}": {
      "post": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Execute flexygo process with object using filter param",
        "consumes": [
          "application/json"
        ],
        "parameters": [
          {
            "in": "path",
            "name": "processname",
            "description": "Process Name in flexygo processes repository.",
            "required": true,
            "type": "string"
          },
          {
            "in": "path",
            "name": "objectname",
            "description": "Entity object name to delete data.",
            "required": true,
            "type": "string"
          },
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the object",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "schema": {
              "type": "object",
              "example": "{\"FieldOne\":1,\"FieldTwo\":\"ValueString\"}"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/exec/{processname}/{objectname}/{id}": {
      "post": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Execute flexygo process with object using ID",
        "consumes": [
          "application/json"
        ],
        "parameters": [
          {
            "in": "path",
            "name": "processname",
            "description": "Process Name in flexygo processes repository.",
            "required": true,
            "type": "string"
          },
          {
            "in": "path",
            "name": "objectname",
            "description": "Entity object name to delete data.",
            "required": true,
            "type": "string"
          },
          {
            "in": "path",
            "name": "id",
            "description": "Object ID",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "schema": {
              "type": "object",
              "example": "{\"FieldOne\":1,\"FieldTwo\":\"ValueString\"}"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/context": {
      "get": {
        "tags": [
          "Generic Definition"
        ],
        "summary": "Get context vars of current user",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/AHORA_Documento/DocumentCategories_ERP": {
      "get": {
        "tags": [
          "AHORA_Documento"
        ],
        "summary": "Get AHORA_Documento using DocumentCategories_ERP data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/AHORA_Documento/DocumentCategories_ERP": {
      "get": {
        "tags": [
          "AHORA_Documento"
        ],
        "summary": "Get AHORA_Documento schema from DocumentCategories_ERP data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/AHORA_Documento/Offline_Documents_ERP": {
      "get": {
        "tags": [
          "AHORA_Documento"
        ],
        "summary": "Get AHORA_Documento using Offline_Documents_ERP data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/AHORA_Documento/Offline_Documents_ERP": {
      "get": {
        "tags": [
          "AHORA_Documento"
        ],
        "summary": "Get AHORA_Documento schema from Offline_Documents_ERP data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/AHORA_Imagen/ImageClass_ERP": {
      "get": {
        "tags": [
          "AHORA_Imagen"
        ],
        "summary": "Get AHORA_Imagen using ImageClass_ERP data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/AHORA_Imagen/ImageClass_ERP": {
      "get": {
        "tags": [
          "AHORA_Imagen"
        ],
        "summary": "Get AHORA_Imagen schema from ImageClass_ERP data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/AHORA_Imagen/Offline_Images_ERP": {
      "get": {
        "tags": [
          "AHORA_Imagen"
        ],
        "summary": "Get AHORA_Imagen using Offline_Images_ERP data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/AHORA_Imagen/Offline_Images_ERP": {
      "get": {
        "tags": [
          "AHORA_Imagen"
        ],
        "summary": "Get AHORA_Imagen schema from Offline_Images_ERP data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/crm_Actuacion": {
      "post": {
        "tags": [
          "crm_Actuacion"
        ],
        "summary": "Insert new Actuacion object in database",
        "consumes": [
          "application/json"
        ],
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "schema": {
              "required": [
                "Agenda",
                "AjusteTiempo",
                "Aviso",
                "Cantidad",
                "ClasificacionCrm",
                "Clave",
                "CosteCant",
                "CosteCantEuros",
                "Descrip",
                "Descuento",
                "Facturable",
                "Fecha",
                "FechaInsertUpdate",
                "Hora",
                "IdAplicacion",
                "IdEmpleado",
                "IdEmpresa",
                "IdEstado",
                "IdPrioridad",
                "IdTipo",
                "IdTipoContable",
                "IdVersion",
                "InsertUpdate",
                "Iva",
                "Pendiente",
                "PerteneceEmpresa",
                "PrecioCoste",
                "TiempoEst",
                "TiempoReal",
                "UdsTiempo",
                "UnidadesCoste",
                "Usuario"
              ],
              "type": "object",
              "properties": {
                "IdSeguimiento": {
                  "title": "Referencia",
                  "description": "\n",
                  "type": "integer"
                },
                "Fecha": {
                  "title": "Fecha",
                  "description": "\n",
                  "default": "{{currentDate}}",
                  "type": "string"
                },
                "Hora": {
                  "title": "Hora",
                  "description": "\n",
                  "default": "{{currentTime}}",
                  "type": "string"
                },
                "Clave": {
                  "title": "Clave",
                  "description": "\n",
                  "type": "string"
                },
                "Grupo": {
                  "title": "Grupo",
                  "description": "\n",
                  "type": "string"
                },
                "Objeto": {
                  "title": "Objeto",
                  "description": "\n",
                  "type": "string"
                },
                "Descrip": {
                  "title": "Asunto",
                  "description": "\n",
                  "type": "string"
                },
                "Observaciones": {
                  "title": "Observaciones",
                  "description": "\n",
                  "type": "string"
                },
                "UdsTiempo": {
                  "title": "UdsTiempo",
                  "description": "\n",
                  "type": "number"
                },
                "TiempoEst": {
                  "title": "T Estimado",
                  "description": "\n",
                  "type": "integer"
                },
                "TiempoReal": {
                  "title": "Duración",
                  "description": "\n",
                  "default": 15,
                  "type": "integer"
                },
                "Pendiente": {
                  "title": "Pendiente",
                  "description": "\n",
                  "type": "boolean"
                },
                "IdEmpresa": {
                  "title": "IdEmpresa",
                  "description": "\n",
                  "type": "integer"
                },
                "IdEmpleado": {
                  "title": "Asignado a",
                  "description": "\n",
                  "default": "{{currentReference}}",
                  "type": "integer"
                },
                "IdCliente": {
                  "title": "Cuenta",
                  "description": "\n",
                  "type": "string"
                },
                "IdProveedor": {
                  "title": "IdProveedor",
                  "description": "\n",
                  "type": "string"
                },
                "IdOferta": {
                  "title": "IdOferta",
                  "description": "\n",
                  "type": "integer"
                },
                "Revision": {
                  "title": "Revision",
                  "description": "\n",
                  "type": "integer"
                },
                "IdPedido": {
                  "title": "IdPedido",
                  "description": "\n",
                  "type": "integer"
                },
                "IdAlbaran": {
                  "title": "IdAlbaran",
                  "description": "\n",
                  "type": "integer"
                },
                "IdFactura": {
                  "title": "IdFactura",
                  "description": "\n",
                  "type": "integer"
                },
                "IdPedidoP": {
                  "title": "IdPedidoP",
                  "description": "\n",
                  "type": "integer"
                },
                "IdAlbaranP": {
                  "title": "IdAlbaranP",
                  "description": "\n",
                  "type": "integer"
                },
                "IdFacturaP": {
                  "title": "IdFacturaP",
                  "description": "\n",
                  "type": "integer"
                },
                "IdEstado": {
                  "title": "IdEstado",
                  "description": "\n",
                  "type": "integer"
                },
                "IdTipo": {
                  "title": "IdTipo",
                  "description": "\n",
                  "type": "integer"
                },
                "TipoAviso": {
                  "title": "TipoAviso",
                  "description": "\n",
                  "type": "integer"
                },
                "Idcontacto": {
                  "title": "Contacto",
                  "description": "\n",
                  "type": "integer"
                },
                "IdProyecto": {
                  "title": "IdProyecto",
                  "description": "\n",
                  "type": "string"
                },
                "IdParte": {
                  "title": "IdParte",
                  "description": "\n",
                  "type": "integer"
                },
                "IdPrioridad": {
                  "title": "Prioridad",
                  "description": "\n",
                  "type": "integer"
                },
                "IdDepartamento": {
                  "title": "IdDepartamento",
                  "description": "\n",
                  "type": "integer"
                },
                "IdVinculo": {
                  "title": "IdVinculo",
                  "description": "\n",
                  "type": "integer"
                },
                "FechaFin": {
                  "title": "Fecha Fin",
                  "description": "\n",
                  "default": "{{currentDate}}",
                  "type": "string"
                },
                "SubClave": {
                  "title": "Tipo",
                  "description": "\n",
                  "type": "string"
                },
                "Cantidad": {
                  "title": "Cantidad",
                  "description": "\n",
                  "type": "number"
                },
                "CosteCant": {
                  "title": "CosteCant",
                  "description": "\n",
                  "type": "number"
                },
                "CosteCantEuros": {
                  "title": "CosteCantEuros",
                  "description": "\n",
                  "type": "number"
                },
                "IdArticulo": {
                  "title": "IdArticulo",
                  "description": "\n",
                  "type": "string"
                },
                "IdAlmacen": {
                  "title": "IdAlmacen",
                  "description": "\n",
                  "type": "integer"
                },
                "Descuento": {
                  "title": "Descuento",
                  "description": "\n",
                  "type": "number"
                },
                "Iva": {
                  "title": "Iva",
                  "description": "\n",
                  "type": "integer"
                },
                "IdTipoContable": {
                  "title": "IdTipoContable",
                  "description": "\n",
                  "type": "integer"
                },
                "IdCentroCoste": {
                  "title": "IdCentroCoste",
                  "description": "\n",
                  "type": "string"
                },
                "IdLineaPedidoP": {
                  "title": "IdLineaPedidoP",
                  "description": "\n",
                  "type": "integer"
                },
                "AjusteTiempo": {
                  "title": "AjusteTiempo",
                  "description": "\n",
                  "type": "number"
                },
                "IdContactoP": {
                  "title": "IdContactoP",
                  "description": "\n",
                  "type": "integer"
                },
                "PrecioCoste": {
                  "title": "PrecioCoste",
                  "description": "\n",
                  "type": "number"
                },
                "TiempoDesp": {
                  "title": "TiempoDesp",
                  "description": "\n",
                  "type": "integer"
                },
                "IdRevisionTipoLinea": {
                  "title": "IdRevisionTipoLinea",
                  "description": "\n",
                  "type": "integer"
                },
                "IdTarea": {
                  "title": "IdTarea",
                  "description": "\n",
                  "type": "integer"
                },
                "IdTareaRevision": {
                  "title": "IdTareaRevision",
                  "description": "\n",
                  "type": "integer"
                },
                "Facturable": {
                  "title": "Facturable",
                  "description": "\n",
                  "type": "boolean"
                },
                "Path": {
                  "title": "Path",
                  "description": "\n",
                  "type": "string"
                },
                "TipoCierre": {
                  "title": "TipoCierre",
                  "description": "\n",
                  "type": "integer"
                },
                "IdDelegacionParte": {
                  "title": "IdDelegacionParte",
                  "description": "\n",
                  "type": "integer"
                },
                "UnidadesCoste": {
                  "title": "UnidadesCoste",
                  "description": "\n",
                  "type": "number"
                },
                "IdLineaPedido": {
                  "title": "IdLineaPedido",
                  "description": "\n",
                  "type": "integer"
                },
                "IdVersion": {
                  "title": "IdVersion",
                  "description": "\n",
                  "type": "string"
                },
                "IdAplicacion": {
                  "title": "IdAplicacion",
                  "description": "\n",
                  "type": "integer"
                },
                "Vehiculo": {
                  "title": "Vehiculo",
                  "description": "\n",
                  "type": "string"
                },
                "IdFlujoTrabajo": {
                  "title": "IdFlujoTrabajo",
                  "description": "\n",
                  "type": "integer"
                },
                "PerteneceEmpresa": {
                  "title": "PerteneceEmpresa",
                  "description": "\n",
                  "type": "boolean"
                },
                "Agenda": {
                  "title": "Agenda",
                  "description": "\n",
                  "default": true,
                  "type": "boolean"
                },
                "Aviso": {
                  "title": "Avisar",
                  "description": "\n",
                  "type": "boolean"
                },
                "FechaAviso": {
                  "title": "Fecha Aviso",
                  "description": "\n",
                  "default": "{{currentDate}}",
                  "type": "string"
                },
                "HoraAviso": {
                  "title": "Hora Aviso",
                  "description": "\n",
                  "default": "{{currentTime}}",
                  "type": "string"
                },
                "IdContrato": {
                  "title": "IdContrato",
                  "description": "\n",
                  "type": "integer"
                },
                "IdSolicitud": {
                  "title": "IdSolicitud",
                  "description": "\n",
                  "type": "integer"
                },
                "Contacto": {
                  "title": "Contacto",
                  "description": "\n",
                  "type": "string"
                },
                "TelefonoContacto": {
                  "title": "TelefonoContacto",
                  "description": "\n",
                  "type": "string"
                },
                "IdCampanya": {
                  "title": "Campanya",
                  "description": "\n",
                  "type": "integer"
                },
                "HoraFin": {
                  "title": "Hora Fin",
                  "description": "\n",
                  "default": "{{currentTime}}",
                  "type": "string"
                },
                "IdOportunidad": {
                  "title": "Oportunidad",
                  "description": "\n",
                  "type": "integer"
                },
                "Ubicacion": {
                  "title": "Ubicación",
                  "description": "\n",
                  "type": "string"
                },
                "ClasificacionCrm": {
                  "title": "Clasificación",
                  "description": "\n",
                  "type": "integer"
                },
                "FechaCreacion": {
                  "title": "Fecha Creación",
                  "description": "\n",
                  "default": "{{currentDateTime}}",
                  "type": "string"
                },
                "CreadoPorId": {
                  "title": "Creado Por",
                  "description": "\n",
                  "default": "{{currentReference}}",
                  "type": "integer"
                },
                "FechaModificacion": {
                  "title": "Fecha Modificación",
                  "description": "\n",
                  "default": "{{currentDateTime}}",
                  "type": "string"
                },
                "ModificadoPorId": {
                  "title": "Modificado Por",
                  "description": "\n",
                  "default": "{{currentReference}}",
                  "type": "integer"
                },
                "IdPermiso": {
                  "title": "IdPermiso",
                  "description": "\n",
                  "type": "integer"
                },
                "IdDoc": {
                  "title": "IdDoc",
                  "description": "\n",
                  "type": "integer"
                },
                "InsertUpdate": {
                  "title": "InsertUpdate",
                  "description": "\n",
                  "type": "boolean"
                },
                "Usuario": {
                  "title": "Usuario",
                  "description": "\n",
                  "type": "string"
                },
                "FechaInsertUpdate": {
                  "title": "FechaInsertUpdate",
                  "description": "\n",
                  "type": "string"
                },
                "Pcrm_Cobro": {
                  "title": "Cobro",
                  "description": "\n",
                  "type": "boolean"
                },
                "Pcrm_ImporteCobrado": {
                  "title": "Importe cobrado",
                  "description": "\n",
                  "default": "0",
                  "type": "number"
                }
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/crm_Actuacion/{id}": {
      "get": {
        "tags": [
          "crm_Actuacion"
        ],
        "summary": "Get Actuacion object data using ID",
        "parameters": [
          {
            "in": "path",
            "name": "id",
            "description": "IdSeguimiento",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      },
      "put": {
        "tags": [
          "crm_Actuacion"
        ],
        "summary": "Update Actuacion object data using ID",
        "consumes": [
          "application/json"
        ],
        "parameters": [
          {
            "in": "path",
            "name": "id",
            "description": "IdSeguimiento",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "schema": {
              "required": [
                "Agenda",
                "AjusteTiempo",
                "Aviso",
                "Cantidad",
                "ClasificacionCrm",
                "Clave",
                "CosteCant",
                "CosteCantEuros",
                "Descrip",
                "Descuento",
                "Facturable",
                "Fecha",
                "FechaInsertUpdate",
                "Hora",
                "IdAplicacion",
                "IdEmpleado",
                "IdEmpresa",
                "IdEstado",
                "IdPrioridad",
                "IdTipo",
                "IdTipoContable",
                "IdVersion",
                "InsertUpdate",
                "Iva",
                "Pendiente",
                "PerteneceEmpresa",
                "PrecioCoste",
                "TiempoEst",
                "TiempoReal",
                "UdsTiempo",
                "UnidadesCoste",
                "Usuario"
              ],
              "type": "object",
              "properties": {
                "IdSeguimiento": {
                  "title": "Referencia",
                  "description": "\n",
                  "type": "integer"
                },
                "Fecha": {
                  "title": "Fecha",
                  "description": "\n",
                  "default": "{{currentDate}}",
                  "type": "string"
                },
                "Hora": {
                  "title": "Hora",
                  "description": "\n",
                  "default": "{{currentTime}}",
                  "type": "string"
                },
                "Clave": {
                  "title": "Clave",
                  "description": "\n",
                  "type": "string"
                },
                "Grupo": {
                  "title": "Grupo",
                  "description": "\n",
                  "type": "string"
                },
                "Objeto": {
                  "title": "Objeto",
                  "description": "\n",
                  "type": "string"
                },
                "Descrip": {
                  "title": "Asunto",
                  "description": "\n",
                  "type": "string"
                },
                "Observaciones": {
                  "title": "Observaciones",
                  "description": "\n",
                  "type": "string"
                },
                "UdsTiempo": {
                  "title": "UdsTiempo",
                  "description": "\n",
                  "type": "number"
                },
                "TiempoEst": {
                  "title": "T Estimado",
                  "description": "\n",
                  "type": "integer"
                },
                "TiempoReal": {
                  "title": "Duración",
                  "description": "\n",
                  "default": 15,
                  "type": "integer"
                },
                "Pendiente": {
                  "title": "Pendiente",
                  "description": "\n",
                  "type": "boolean"
                },
                "IdEmpresa": {
                  "title": "IdEmpresa",
                  "description": "\n",
                  "type": "integer"
                },
                "IdEmpleado": {
                  "title": "Asignado a",
                  "description": "\n",
                  "default": "{{currentReference}}",
                  "type": "integer"
                },
                "IdCliente": {
                  "title": "Cuenta",
                  "description": "\n",
                  "type": "string"
                },
                "IdProveedor": {
                  "title": "IdProveedor",
                  "description": "\n",
                  "type": "string"
                },
                "IdOferta": {
                  "title": "IdOferta",
                  "description": "\n",
                  "type": "integer"
                },
                "Revision": {
                  "title": "Revision",
                  "description": "\n",
                  "type": "integer"
                },
                "IdPedido": {
                  "title": "IdPedido",
                  "description": "\n",
                  "type": "integer"
                },
                "IdAlbaran": {
                  "title": "IdAlbaran",
                  "description": "\n",
                  "type": "integer"
                },
                "IdFactura": {
                  "title": "IdFactura",
                  "description": "\n",
                  "type": "integer"
                },
                "IdPedidoP": {
                  "title": "IdPedidoP",
                  "description": "\n",
                  "type": "integer"
                },
                "IdAlbaranP": {
                  "title": "IdAlbaranP",
                  "description": "\n",
                  "type": "integer"
                },
                "IdFacturaP": {
                  "title": "IdFacturaP",
                  "description": "\n",
                  "type": "integer"
                },
                "IdEstado": {
                  "title": "IdEstado",
                  "description": "\n",
                  "type": "integer"
                },
                "IdTipo": {
                  "title": "IdTipo",
                  "description": "\n",
                  "type": "integer"
                },
                "TipoAviso": {
                  "title": "TipoAviso",
                  "description": "\n",
                  "type": "integer"
                },
                "Idcontacto": {
                  "title": "Contacto",
                  "description": "\n",
                  "type": "integer"
                },
                "IdProyecto": {
                  "title": "IdProyecto",
                  "description": "\n",
                  "type": "string"
                },
                "IdParte": {
                  "title": "IdParte",
                  "description": "\n",
                  "type": "integer"
                },
                "IdPrioridad": {
                  "title": "Prioridad",
                  "description": "\n",
                  "type": "integer"
                },
                "IdDepartamento": {
                  "title": "IdDepartamento",
                  "description": "\n",
                  "type": "integer"
                },
                "IdVinculo": {
                  "title": "IdVinculo",
                  "description": "\n",
                  "type": "integer"
                },
                "FechaFin": {
                  "title": "Fecha Fin",
                  "description": "\n",
                  "default": "{{currentDate}}",
                  "type": "string"
                },
                "SubClave": {
                  "title": "Tipo",
                  "description": "\n",
                  "type": "string"
                },
                "Cantidad": {
                  "title": "Cantidad",
                  "description": "\n",
                  "type": "number"
                },
                "CosteCant": {
                  "title": "CosteCant",
                  "description": "\n",
                  "type": "number"
                },
                "CosteCantEuros": {
                  "title": "CosteCantEuros",
                  "description": "\n",
                  "type": "number"
                },
                "IdArticulo": {
                  "title": "IdArticulo",
                  "description": "\n",
                  "type": "string"
                },
                "IdAlmacen": {
                  "title": "IdAlmacen",
                  "description": "\n",
                  "type": "integer"
                },
                "Descuento": {
                  "title": "Descuento",
                  "description": "\n",
                  "type": "number"
                },
                "Iva": {
                  "title": "Iva",
                  "description": "\n",
                  "type": "integer"
                },
                "IdTipoContable": {
                  "title": "IdTipoContable",
                  "description": "\n",
                  "type": "integer"
                },
                "IdCentroCoste": {
                  "title": "IdCentroCoste",
                  "description": "\n",
                  "type": "string"
                },
                "IdLineaPedidoP": {
                  "title": "IdLineaPedidoP",
                  "description": "\n",
                  "type": "integer"
                },
                "AjusteTiempo": {
                  "title": "AjusteTiempo",
                  "description": "\n",
                  "type": "number"
                },
                "IdContactoP": {
                  "title": "IdContactoP",
                  "description": "\n",
                  "type": "integer"
                },
                "PrecioCoste": {
                  "title": "PrecioCoste",
                  "description": "\n",
                  "type": "number"
                },
                "TiempoDesp": {
                  "title": "TiempoDesp",
                  "description": "\n",
                  "type": "integer"
                },
                "IdRevisionTipoLinea": {
                  "title": "IdRevisionTipoLinea",
                  "description": "\n",
                  "type": "integer"
                },
                "IdTarea": {
                  "title": "IdTarea",
                  "description": "\n",
                  "type": "integer"
                },
                "IdTareaRevision": {
                  "title": "IdTareaRevision",
                  "description": "\n",
                  "type": "integer"
                },
                "Facturable": {
                  "title": "Facturable",
                  "description": "\n",
                  "type": "boolean"
                },
                "Path": {
                  "title": "Path",
                  "description": "\n",
                  "type": "string"
                },
                "TipoCierre": {
                  "title": "TipoCierre",
                  "description": "\n",
                  "type": "integer"
                },
                "IdDelegacionParte": {
                  "title": "IdDelegacionParte",
                  "description": "\n",
                  "type": "integer"
                },
                "UnidadesCoste": {
                  "title": "UnidadesCoste",
                  "description": "\n",
                  "type": "number"
                },
                "IdLineaPedido": {
                  "title": "IdLineaPedido",
                  "description": "\n",
                  "type": "integer"
                },
                "IdVersion": {
                  "title": "IdVersion",
                  "description": "\n",
                  "type": "string"
                },
                "IdAplicacion": {
                  "title": "IdAplicacion",
                  "description": "\n",
                  "type": "integer"
                },
                "Vehiculo": {
                  "title": "Vehiculo",
                  "description": "\n",
                  "type": "string"
                },
                "IdFlujoTrabajo": {
                  "title": "IdFlujoTrabajo",
                  "description": "\n",
                  "type": "integer"
                },
                "PerteneceEmpresa": {
                  "title": "PerteneceEmpresa",
                  "description": "\n",
                  "type": "boolean"
                },
                "Agenda": {
                  "title": "Agenda",
                  "description": "\n",
                  "default": true,
                  "type": "boolean"
                },
                "Aviso": {
                  "title": "Avisar",
                  "description": "\n",
                  "type": "boolean"
                },
                "FechaAviso": {
                  "title": "Fecha Aviso",
                  "description": "\n",
                  "default": "{{currentDate}}",
                  "type": "string"
                },
                "HoraAviso": {
                  "title": "Hora Aviso",
                  "description": "\n",
                  "default": "{{currentTime}}",
                  "type": "string"
                },
                "IdContrato": {
                  "title": "IdContrato",
                  "description": "\n",
                  "type": "integer"
                },
                "IdSolicitud": {
                  "title": "IdSolicitud",
                  "description": "\n",
                  "type": "integer"
                },
                "Contacto": {
                  "title": "Contacto",
                  "description": "\n",
                  "type": "string"
                },
                "TelefonoContacto": {
                  "title": "TelefonoContacto",
                  "description": "\n",
                  "type": "string"
                },
                "IdCampanya": {
                  "title": "Campanya",
                  "description": "\n",
                  "type": "integer"
                },
                "HoraFin": {
                  "title": "Hora Fin",
                  "description": "\n",
                  "default": "{{currentTime}}",
                  "type": "string"
                },
                "IdOportunidad": {
                  "title": "Oportunidad",
                  "description": "\n",
                  "type": "integer"
                },
                "Ubicacion": {
                  "title": "Ubicación",
                  "description": "\n",
                  "type": "string"
                },
                "ClasificacionCrm": {
                  "title": "Clasificación",
                  "description": "\n",
                  "type": "integer"
                },
                "FechaCreacion": {
                  "title": "Fecha Creación",
                  "description": "\n",
                  "default": "{{currentDateTime}}",
                  "type": "string"
                },
                "CreadoPorId": {
                  "title": "Creado Por",
                  "description": "\n",
                  "default": "{{currentReference}}",
                  "type": "integer"
                },
                "FechaModificacion": {
                  "title": "Fecha Modificación",
                  "description": "\n",
                  "default": "{{currentDateTime}}",
                  "type": "string"
                },
                "ModificadoPorId": {
                  "title": "Modificado Por",
                  "description": "\n",
                  "default": "{{currentReference}}",
                  "type": "integer"
                },
                "IdPermiso": {
                  "title": "IdPermiso",
                  "description": "\n",
                  "type": "integer"
                },
                "IdDoc": {
                  "title": "IdDoc",
                  "description": "\n",
                  "type": "integer"
                },
                "InsertUpdate": {
                  "title": "InsertUpdate",
                  "description": "\n",
                  "type": "boolean"
                },
                "Usuario": {
                  "title": "Usuario",
                  "description": "\n",
                  "type": "string"
                },
                "FechaInsertUpdate": {
                  "title": "FechaInsertUpdate",
                  "description": "\n",
                  "type": "string"
                },
                "Pcrm_Cobro": {
                  "title": "Cobro",
                  "description": "\n",
                  "type": "boolean"
                },
                "Pcrm_ImporteCobrado": {
                  "title": "Importe cobrado",
                  "description": "\n",
                  "default": "0",
                  "type": "number"
                }
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/crm_Actuacion": {
      "get": {
        "tags": [
          "crm_Actuacion"
        ],
        "summary": "Get crm_Actuacion schema",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/crm_Actuacion": {
      "get": {
        "tags": [
          "crm_Actuacion"
        ],
        "summary": "Get crm_Actuacion data",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/crm_Cliente": {
      "post": {
        "tags": [
          "crm_Cliente"
        ],
        "summary": "Insert new Cuentas object in database",
        "consumes": [
          "application/json"
        ],
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "schema": {
              "required": [
                "AgruparEfectos",
                "AlbPorPedido",
                "AlbValorado",
                "AplicarLeyMorosidad",
                "Asociacion",
                "B2BAdjuntarFactura",
                "B2BAdjuntarGesDocu",
                "Bloqueado",
                "CambioEnFactura",
                "Categoria",
                "Cliente",
                "Cliente_Contado",
                "DiaPago1",
                "DiaPago2",
                "DiaPago3",
                "DiasCarencia",
                "ECommerce_Activo",
                "EsUbicacion",
                "FacturarPorContacto",
                "FacturarPorReferencia",
                "FactXContrato",
                "FechaAlta",
                "FechaEntrega",
                "FechaInsertUpdate",
                "IdCompañia",
                "IdContacto",
                "IdContactoA",
                "IdContactoF",
                "IdDelegacion",
                "IdIdioma",
                "IdImpuestoIndirecto",
                "IdLista",
                "IdMetodoPrecio",
                "IdModoFacturacion",
                "IdRegimen",
                "IdTipo",
                "IdTipoOtro",
                "IdTipoPedido",
                "IdTipoRelacionContacto",
                "InsertUpdate",
                "IvaDefecto",
                "Kmts",
                "Mailing",
                "MaxFacturacion",
                "MesVacaciones",
                "No_Paga_Cuota",
                "NoBloqueaRiesgo",
                "NotaAlb",
                "NotaFact",
                "NumPedidoObligado",
                "RazonSocial",
                "RecEquivalencia",
                "Sexo",
                "SWIN_AlbaranEnviarEmail",
                "SWIN_ComisionVendedor1",
                "SWIN_ComisionVendedor2",
                "SWIN_ComisionVendedor3",
                "SWIN_ComisionVendedor4",
                "SWIN_FacturaEnviarEmail",
                "SWIN_PedidoEnviarEmail",
                "SWIN_PresupuestoEnviarEmail",
                "SWIN_VerObsEnDocumentos",
                "TipoFacturacion",
                "TipoTransporte",
                "Usuario",
                "Zona"
              ],
              "type": "object",
              "properties": {
                "IdCompañia": {
                  "title": "Compañia",
                  "description": "\n",
                  "type": "integer"
                },
                "IdCliente": {
                  "title": "Código",
                  "description": "\n",
                  "type": "string"
                },
                "Cliente": {
                  "title": "Nombre de la Cuenta",
                  "description": "\n",
                  "type": "string"
                },
                "Direccion": {
                  "title": "Dirección",
                  "description": "\n",
                  "type": "string"
                },
                "Ciudad": {
                  "title": "Población",
                  "description": "\n",
                  "type": "string"
                },
                "Provincia": {
                  "title": "Provincia",
                  "description": "\n",
                  "type": "string"
                },
                "CodPostal": {
                  "title": "Código Postal",
                  "description": "\n",
                  "type": "string"
                },
                "Pais": {
                  "title": "País",
                  "description": "\n",
                  "type": "string"
                },
                "IdTipo": {
                  "title": "Tipo",
                  "description": "\n",
                  "default": -1,
                  "type": "integer"
                },
                "IdContacto": {
                  "title": "Contacto defecto",
                  "description": "\n",
                  "type": "integer"
                },
                "IdContactoA": {
                  "title": "IdContactoA",
                  "description": "\n",
                  "type": "integer"
                },
                "IdContactoF": {
                  "title": "IdContactoF",
                  "description": "\n",
                  "type": "integer"
                },
                "NumTelefono": {
                  "title": "Teléfono",
                  "description": "\n",
                  "type": "string"
                },
                "Extension": {
                  "title": "Extensión",
                  "description": "\n",
                  "type": "string"
                },
                "NumFax": {
                  "title": "Fax",
                  "description": "\n",
                  "type": "string"
                },
                "E_Mail": {
                  "title": "Mail",
                  "description": "\n",
                  "type": "string"
                },
                "Web": {
                  "title": "Web",
                  "description": "\n",
                  "type": "string"
                },
                "FechaAlta": {
                  "title": "Fecha Alta",
                  "description": "\n",
                  "type": "string"
                },
                "Notas": {
                  "title": "Notas",
                  "description": "\n",
                  "type": "string"
                },
                "Nif": {
                  "title": "NIF/ CIF",
                  "description": "\n",
                  "type": "string"
                },
                "Nif2": {
                  "title": "Nif2",
                  "description": "\n",
                  "type": "string"
                },
                "Padre": {
                  "title": "Cuenta principal",
                  "description": "\n",
                  "type": "string"
                },
                "Nivel": {
                  "title": "Delegación",
                  "description": "\n",
                  "default": "False",
                  "type": "string"
                },
                "MiCod": {
                  "title": "MiCod",
                  "description": "\n",
                  "type": "string"
                },
                "Bloqueado": {
                  "title": "Bloqueado",
                  "description": "\n",
                  "type": "boolean"
                },
                "RazonSocial": {
                  "title": "Razón Social",
                  "description": "\n",
                  "type": "string"
                },
                "IdContactoCliente": {
                  "title": "IdContactoCliente",
                  "description": "\n",
                  "type": "integer"
                },
                "TipoTransporte": {
                  "title": "TipoTransporte",
                  "description": "\n",
                  "type": "integer"
                },
                "IdDelegacion": {
                  "title": "Delegación",
                  "description": "\n",
                  "default": "{{erpDelegacionDefecto}}",
                  "type": "integer"
                },
                "IdPoblacion": {
                  "title": "Población",
                  "description": "\n",
                  "type": "integer"
                },
                "IdProvincia": {
                  "title": "Provincia",
                  "description": "\n",
                  "type": "string"
                },
                "IdPais": {
                  "title": "País",
                  "description": "\n",
                  "type": "string"
                },
                "Kmts": {
                  "title": "Kmts",
                  "description": "\n",
                  "type": "number"
                },
                "IdCalendario": {
                  "title": "IdCalendario",
                  "description": "\n",
                  "type": "integer"
                },
                "IdTipoOtro": {
                  "title": "Sub Tipo",
                  "description": "\n",
                  "type": "integer"
                },
                "IdRelacion": {
                  "title": "IdRelacion",
                  "description": "\n",
                  "type": "integer"
                },
                "RappelsPorPlanta": {
                  "title": "RappelsPorPlanta",
                  "description": "\n",
                  "type": "boolean"
                },
                "EsUbicacion": {
                  "title": "EsUbicacion",
                  "description": "\n",
                  "type": "boolean"
                },
                "Cliente_Contado": {
                  "title": "Cliente_Contado",
                  "description": "\n",
                  "type": "boolean"
                },
                "IdMotivoBloqueo": {
                  "title": "Motivo Bloqueo",
                  "description": "\n",
                  "type": "integer"
                },
                "IdEmpleadoBloqueo": {
                  "title": "Bloqueado por",
                  "description": "\n",
                  "type": "integer"
                },
                "IdContactoG": {
                  "title": "IdContactoG",
                  "description": "\n",
                  "type": "integer"
                },
                "IdDelegacionCli": {
                  "title": "IdDelegacionCli",
                  "description": "\n",
                  "type": "integer"
                },
                "ECommerce_PersonaNombre": {
                  "title": "ECommerce_PersonaNombre",
                  "description": "\n",
                  "type": "string"
                },
                "ECommerce_PersonaApellidos": {
                  "title": "ECommerce_PersonaApellidos",
                  "description": "\n",
                  "type": "string"
                },
                "Observaciones": {
                  "title": "Observaciones",
                  "description": "\n",
                  "type": "string"
                },
                "ECommerce_Activo": {
                  "title": "ECommerce_Activo",
                  "description": "\n",
                  "type": "boolean"
                },
                "SWIN_IdVendedor1": {
                  "title": "SWIN_IdVendedor1",
                  "description": "\n",
                  "type": "integer"
                },
                "SWIN_ComisionVendedor1": {
                  "title": "SWIN_ComisionVendedor1",
                  "description": "\n",
                  "type": "number"
                },
                "SWIN_IdVendedor2": {
                  "title": "SWIN_IdVendedor2",
                  "description": "\n",
                  "type": "integer"
                },
                "SWIN_ComisionVendedor2": {
                  "title": "SWIN_ComisionVendedor2",
                  "description": "\n",
                  "type": "number"
                },
                "SWIN_IdVendedor3": {
                  "title": "SWIN_IdVendedor3",
                  "description": "\n",
                  "type": "integer"
                },
                "SWIN_ComisionVendedor3": {
                  "title": "SWIN_ComisionVendedor3",
                  "description": "\n",
                  "type": "number"
                },
                "SWIN_IdVendedor4": {
                  "title": "SWIN_IdVendedor4",
                  "description": "\n",
                  "type": "integer"
                },
                "SWIN_ComisionVendedor4": {
                  "title": "SWIN_ComisionVendedor4",
                  "description": "\n",
                  "type": "number"
                },
                "SWIN_TextoLibre1": {
                  "title": "SWIN_TextoLibre1",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_TextoLibre2": {
                  "title": "SWIN_TextoLibre2",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_TextoLibre3": {
                  "title": "SWIN_TextoLibre3",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_TextoLibre4": {
                  "title": "SWIN_TextoLibre4",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_TextoLibre5": {
                  "title": "SWIN_TextoLibre5",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_IdFormaPago": {
                  "title": "SWIN_IdFormaPago",
                  "description": "\n",
                  "type": "integer"
                },
                "SWIN_IdTipoEfecto": {
                  "title": "SWIN_IdTipoEfecto",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_IdAgencia": {
                  "title": "SWIN_IdAgencia",
                  "description": "\n",
                  "type": "integer"
                },
                "SWIN_PedidoPlantilla": {
                  "title": "SWIN_PedidoPlantilla",
                  "description": "\n",
                  "type": "integer"
                },
                "SWIN_PedidoEnviarEmail": {
                  "title": "SWIN_PedidoEnviarEmail",
                  "description": "\n",
                  "type": "boolean"
                },
                "SWIN_PedidoEmail": {
                  "title": "SWIN_PedidoEmail",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_PedidoReceptor": {
                  "title": "SWIN_PedidoReceptor",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_PresupuestoPlantilla": {
                  "title": "SWIN_PresupuestoPlantilla",
                  "description": "\n",
                  "type": "integer"
                },
                "SWIN_PresupuestoEnviarEmail": {
                  "title": "SWIN_PresupuestoEnviarEmail",
                  "description": "\n",
                  "type": "boolean"
                },
                "SWIN_PresupuestoEmail": {
                  "title": "SWIN_PresupuestoEmail",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_PresupuestoReceptor": {
                  "title": "SWIN_PresupuestoReceptor",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_AlbaranPlantilla": {
                  "title": "SWIN_AlbaranPlantilla",
                  "description": "\n",
                  "type": "integer"
                },
                "SWIN_AlbaranEnviarEmail": {
                  "title": "SWIN_AlbaranEnviarEmail",
                  "description": "\n",
                  "type": "boolean"
                },
                "SWIN_AlbaranEmail": {
                  "title": "SWIN_AlbaranEmail",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_AlbaranReceptor": {
                  "title": "SWIN_AlbaranReceptor",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_FacturaPlantilla": {
                  "title": "SWIN_FacturaPlantilla",
                  "description": "\n",
                  "type": "integer"
                },
                "SWIN_FacturaEnviarEmail": {
                  "title": "SWIN_FacturaEnviarEmail",
                  "description": "\n",
                  "type": "boolean"
                },
                "SWIN_FacturaEmail": {
                  "title": "SWIN_FacturaEmail",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_FacturaReceptor": {
                  "title": "SWIN_FacturaReceptor",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_Observaciones": {
                  "title": "SWIN_Observaciones",
                  "description": "\n",
                  "type": "string"
                },
                "SWIN_VerObsEnDocumentos": {
                  "title": "SWIN_VerObsEnDocumentos",
                  "description": "\n",
                  "type": "boolean"
                },
                "FechaReclasificacion": {
                  "title": "FechaReclasificacion",
                  "description": "\n",
                  "type": "string"
                },
                "IdTipoNIF": {
                  "title": "IdTipoNIF",
                  "description": "\n",
                  "type": "string"
                },
                "IdDoc": {
                  "title": "IdDoc",
                  "description": "\n",
                  "type": "integer"
                },
                "InsertUpdate": {
                  "title": "InsertUpdate",
                  "description": "\n",
                  "type": "boolean"
                },
                "Usuario": {
                  "title": "Usuario",
                  "description": "\n",
                  "type": "string"
                },
                "FechaInsertUpdate": {
                  "title": "FechaInsertUpdate",
                  "description": "\n",
                  "type": "string"
                },
                "Sector": {
                  "title": "Sector",
                  "description": "\n",
                  "type": "string"
                },
                "CapitalSocial": {
                  "title": "Capital Social",
                  "description": "\n",
                  "type": "number"
                },
                "Facturacion": {
                  "title": "Facturación estimada",
                  "description": "\n",
                  "type": "number"
                },
                "Empleados": {
                  "title": "Número de Empleados",
                  "description": "\n",
                  "type": "integer"
                },
                "Origen": {
                  "title": "Origen",
                  "description": "\n",
                  "type": "string"
                },
                "ObservacionesCom": {
                  "title": "Observaciones",
                  "description": "\n",
                  "type": "string"
                },
                "Clasificacion": {
                  "title": "Clasificación",
                  "description": "\n",
                  "type": "integer"
                },
                "Mailing": {
                  "title": "Mailing",
                  "description": "\n",
                  "type": "boolean"
                },
                "DiasTransporte": {
                  "title": "DiasTransporte",
                  "description": "\n",
                  "type": "integer"
                },
                "FechaEntrega": {
                  "title": "FechaEntrega",
                  "description": "\n",
                  "type": "boolean"
                },
                "IdEmpleado": {
                  "title": "Asignado a",
                  "description": "\n",
                  "default": "{{currentReference}}",
                  "type": "integer"
                },
                "Zona": {
                  "title": "Zona",
                  "description": "\n",
                  "type": "integer"
                },
                "Atencion": {
                  "title": "Atencion",
                  "description": "\n",
                  "type": "string"
                },
                "DirEntrega": {
                  "title": "DirEntrega",
                  "description": "\n",
                  "type": "string"
                },
                "NotaAlb": {
                  "title": "NotaAlb",
                  "description": "\n",
                  "type": "boolean"
                },
                "NotaFact": {
                  "title": "NotaFact",
                  "description": "\n",
                  "type": "boolean"
                },
                "TextoFactura": {
                  "title": "TextoFactura",
                  "description": "\n",
                  "type": "string"
                },
                "TextoAlbaran": {
                  "title": "TextoAlbaran",
                  "description": "\n",
                  "type": "string"
                },
                "ImpFactura": {
                  "title": "ImpFactura",
                  "description": "\n",
                  "type": "string"
                },
                "ImpAlbaran": {
                  "title": "ImpAlbaran",
                  "description": "\n",
                  "type": "string"
                },
                "ImpPedido": {
                  "title": "ImpPedido",
                  "description": "\n",
                  "type": "string"
                },
                "ImpOferta": {
                  "title": "ImpOferta",
                  "description": "\n",
                  "type": "string"
                },
                "CodigoEAN": {
                  "title": "CodigoEAN",
                  "description": "\n",
                  "type": "string"
                },
                "IdAgente": {
                  "title": "IdAgente",
                  "description": "\n",
                  "type": "integer"
                },
                "IdRuta": {
                  "title": "IdRuta",
                  "description": "\n",
                  "type": "integer"
                },
                "IdIdioma": {
                  "title": "IdIdioma",
                  "description": "\n",
                  "type": "integer"
                },
                "DescripDelOrigen": {
                  "title": "Descripción del Origen",
                  "description": "\n",
                  "type": "string"
                },
                "DescripDelEstado": {
                  "title": "Descripción del Estado",
                  "description": "\n",
                  "type": "string"
                },
                "IdEstadoComercial": {
                  "title": "Estado Comercial",
                  "description": "\n",
                  "type": "integer"
                },
                "CreadoPorId": {
                  "title": "Creado Por ",
                  "description": "\n",
                  "default": "{{currentReference}}",
                  "type": "integer"
                },
                "FechaModificacion": {
                  "title": "Fecha Modificación",
                  "description": "\n",
                  "default": "{{currentDateTime}}",
                  "type": "string"
                },
                "ModificadoPorId": {
                  "title": "Modificado Por",
                  "description": "\n",
                  "default": "{{currentReference}}",
                  "type": "integer"
                },
                "Departamento": {
                  "title": "Departamento",
                  "description": "\n",
                  "type": "string"
                },
                "ImporteOportunidad": {
                  "title": "Importe Oportunidad",
                  "description": "\n",
                  "type": "number"
                },
                "NombreContacto": {
                  "title": "Nombre del Contacto",
                  "description": "\n",
                  "type": "string"
                },
                "CargoContacto": {
                  "title": "Cargo Contacto",
                  "description": "\n",
                  "type": "string"
                },
                "TelMovilContacto": {
                  "title": "Tel. Móvil Contacto",
                  "description": "\n",
                  "type": "string"
                },
                "Certificado": {
                  "title": "Certificado",
                  "description": "\n",
                  "type": "string"
                },
                "Tipo_EFactura": {
                  "title": "Tipo_EFactura",
                  "description": "\n",
                  "type": "integer"
                },
                "Tipo_Envio_EFactura": {
                  "title": "Tipo_Envio_EFactura",
                  "description": "\n",
                  "type": "integer"
                },
                "FechaCreacion": {
                  "title": "FechaCreacion",
                  "description": "\n",
                  "type": "string"
                },
                "IdTipoRelacionContacto": {
                  "title": "Tipo Relación",
                  "description": "\n",
                  "type": "integer"
                },
                "UltimaActuacion": {
                  "title": "Última Actuación",
                  "description": "\n",
                  "type": "string"
                },
                "IdInforme_FacturaE": {
                  "title": "IdInforme_FacturaE",
                  "description": "\n",
                  "type": "integer"
                },
                "EmailContacto": {
                  "title": "E-mail",
                  "description": "\n",
                  "type": "string"
                },
                "Factura_Impresa": {
                  "title": "Factura_Impresa",
                  "description": "\n",
                  "type": "boolean"
                },
                "B2BAdjuntarFactura": {
                  "title": "B2BAdjuntarFactura",
                  "description": "\n",
                  "type": "boolean"
                },
                "B2BAdjuntarGesDocu": {
                  "title": "B2BAdjuntarGesDocu",
                  "description": "\n",
                  "type": "boolean"
                },
                "IdLista": {
                  "title": "Lista de precios",
                  "description": "\n",
                  "type": "integer"
                },
                "FormaPago": {
                  "title": "Forma de pago",
                  "description": "\n",
                  "default": "{{erpFormaPagoDefectoCuenta}}",
                  "type": "integer"
                },
                "Descuento": {
                  "title": "Descuento",
                  "description": "\n",
                  "type": "number"
                },
                "ProntoPago": {
                  "title": "ProntoPago",
                  "description": "\n",
                  "type": "number"
                },
                "IdIva": {
                  "title": "IVA",
                  "description": "\n",
                  "type": "integer"
                },
                "CopiasFactura": {
                  "title": "CopiasFactura",
                  "description": "\n",
                  "type": "integer"
                },
                "CopiasAlbaran": {
                  "title": "CopiasAlbaran",
                  "description": "\n",
                  "type": "integer"
                },
                "Cuenta": {
                  "title": "Cuenta",
                  "description": "\n",
                  "type": "string"
                },
                "IdDomiciliacion": {
                  "title": "IdDomiciliacion",
                  "description": "\n",
                  "type": "integer"
                },
                "DiaPago1": {
                  "title": "DiaPago1",
                  "description": "\n",
                  "type": "integer"
                },
                "DiaPago2": {
                  "title": "DiaPago2",
                  "description": "\n",
                  "type": "integer"
                },
                "DiaPago3": {
                  "title": "DiaPago3",
                  "description": "\n",
                  "type": "integer"
                },
                "Riesgo": {
                  "title": "Riesgo",
                  "description": "\n",
                  "type": "number"
                },
                "Riesgo_Euro": {
                  "title": "Riesgo_Euro",
                  "description": "\n",
                  "type": "number"
                },
                "IdPortes": {
                  "title": "IdPortes",
                  "description": "\n",
                  "type": "string"
                },
                "AlbValorado": {
                  "title": "AlbValorado",
                  "description": "\n",
                  "type": "boolean"
                },
                "AlbPorPedido": {
                  "title": "AlbPorPedido",
                  "description": "\n",
                  "type": "boolean"
                },
                "PeriodicidadPago": {
                  "title": "PeriodicidadPago",
                  "description": "\n",
                  "type": "integer"
                },
                "MesVacaciones": {
                  "title": "MesVacaciones",
                  "description": "\n",
                  "type": "integer"
                },
                "IdTransportista": {
                  "title": "IdTransportista",
                  "description": "\n",
                  "type": "string"
                },
                "IdMoneda": {
                  "title": "Divisa",
                  "description": "\n",
                  "type": "integer"
                },
                "NSerie": {
                  "title": "NSerie",
                  "description": "\n",
                  "type": "integer"
                },
                "Precodigo": {
                  "title": "Precodigo",
                  "description": "\n",
                  "type": "string"
                },
                "FacturarPorContacto": {
                  "title": "FacturarPorContacto",
                  "description": "\n",
                  "type": "boolean"
                },
                "TipoFacturacion": {
                  "title": "TipoFacturacion",
                  "description": "\n",
                  "type": "integer"
                },
                "RecEquivalencia": {
                  "title": "RecEquivalencia",
                  "description": "\n",
                  "type": "boolean"
                },
                "SerieContrato": {
                  "title": "SerieContrato",
                  "description": "\n",
                  "type": "integer"
                },
                "CopiasPedido": {
                  "title": "CopiasPedido",
                  "description": "\n",
                  "type": "integer"
                },
                "CopiasOferta": {
                  "title": "CopiasOferta",
                  "description": "\n",
                  "type": "integer"
                },
                "FacturarPorReferencia": {
                  "title": "FacturarPorReferencia",
                  "description": "\n",
                  "type": "boolean"
                },
                "NumPedidoObligado": {
                  "title": "NumPedidoObligado",
                  "description": "\n",
                  "type": "boolean"
                },
                "DiasPrecioMin": {
                  "title": "DiasPrecioMin",
                  "description": "\n",
                  "type": "integer"
                },
                "IdRegimen": {
                  "title": "IdRegimen",
                  "description": "\n",
                  "type": "integer"
                },
                "MaxFacturacion": {
                  "title": "MaxFacturacion",
                  "description": "\n",
                  "type": "number"
                },
                "IdListaTra": {
                  "title": "IdListaTra",
                  "description": "\n",
                  "type": "integer"
                },
                "NoBloqueaRiesgo": {
                  "title": "NoBloqueaRiesgo",
                  "description": "\n",
                  "type": "boolean"
                },
                "IdTipoPedido": {
                  "title": "IdTipoPedido",
                  "description": "\n",
                  "type": "integer"
                },
                "DiasCarencia": {
                  "title": "DiasCarencia",
                  "description": "\n",
                  "type": "integer"
                },
                "AgruparEfectos": {
                  "title": "AgruparEfectos",
                  "description": "\n",
                  "type": "boolean"
                },
                "IdListaCont": {
                  "title": "IdListaCont",
                  "description": "\n",
                  "type": "integer"
                },
                "IdTarifa": {
                  "title": "IdTarifa",
                  "description": "\n",
                  "type": "string"
                },
                "IdDelegacionDto": {
                  "title": "IdDelegacionDto",
                  "description": "\n",
                  "type": "integer"
                },
                "FactXContrato": {
                  "title": "FactXContrato",
                  "description": "\n",
                  "type": "boolean"
                },
                "IdImpuestoIndirecto": {
                  "title": "IdImpuestoIndirecto",
                  "description": "\n",
                  "type": "integer"
                },
                "F_Nacimiento": {
                  "title": "F_Nacimiento",
                  "description": "\n",
                  "type": "string"
                },
                "Sexo": {
                  "title": "Sexo",
                  "description": "\n",
                  "type": "integer"
                },
                "Asociacion": {
                  "title": "Asociacion",
                  "description": "\n",
                  "type": "integer"
                },
                "No_Paga_Cuota": {
                  "title": "No_Paga_Cuota",
                  "description": "\n",
                  "type": "boolean"
                },
                "Categoria": {
                  "title": "Categoria",
                  "description": "\n",
                  "type": "integer"
                },
                "IdProveedor": {
                  "title": "IdProveedor",
                  "description": "\n",
                  "type": "string"
                },
                "F_Alta_Socio": {
                  "title": "F_Alta_Socio",
                  "description": "\n",
                  "type": "string"
                },
                "F_Baja_Socio": {
                  "title": "F_Baja_Socio",
                  "description": "\n",
                  "type": "string"
                },
                "Aportacion_Socio": {
                  "title": "Aportacion_Socio",
                  "description": "\n",
                  "type": "number"
                },
                "AplicarLeyMorosidad": {
                  "title": "AplicarLeyMorosidad",
                  "description": "\n",
                  "type": "boolean"
                },
                "CambioEnFactura": {
                  "title": "CambioEnFactura",
                  "description": "\n",
                  "type": "boolean"
                },
                "IdMetodoPrecio": {
                  "title": "IdMetodoPrecio",
                  "description": "\n",
                  "type": "integer"
                },
                "IdGrupoRet": {
                  "title": "IdGrupoRet",
                  "description": "\n",
                  "type": "integer"
                },
                "IvaDefecto": {
                  "title": "IvaDefecto",
                  "description": "\n",
                  "type": "boolean"
                },
                "IdLineaDescuento": {
                  "title": "IdLineaDescuento",
                  "description": "\n",
                  "type": "integer"
                },
                "IdModoFacturacion": {
                  "title": "IdModoFacturacion",
                  "description": "\n",
                  "type": "integer"
                },
                "Pers_FechaBaja": {
                  "title": "Pers_FechaBaja",
                  "description": "\n",
                  "type": "string"
                },
                "Pers_Satisfaccion": {
                  "title": "Pers_Satisfaccion",
                  "description": "\n",
                  "type": "integer"
                },
                "Pers_IdEmpleado_Cobro": {
                  "title": "Responsable del Cobro",
                  "description": "\n",
                  "type": "integer"
                },
                "P_IdDerivadoA": {
                  "title": "Derivado a",
                  "description": "\n",
                  "type": "integer"
                },
                "P_firmadoRGPD": {
                  "title": "RGPD Firmado",
                  "description": "\n",
                  "type": "boolean"
                },
                "Pers_SCGestorLead": {
                  "title": "SC Gestor lead",
                  "description": "\n",
                  "type": "string"
                },
                "Pers_FechaDerivado": {
                  "title": "Fecha derivado",
                  "description": "\n",
                  "type": "string"
                },
                "Pers_LeadPagado": {
                  "title": "Lead pagado",
                  "description": "\n",
                  "type": "boolean"
                },
                "Pers_IdSituacionLeyAntifraude": {
                  "title": "Situación Ley Antifraude",
                  "description": "\n",
                  "type": "integer"
                }
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/crm_Cliente/{id}": {
      "get": {
        "tags": [
          "crm_Cliente"
        ],
        "summary": "Get Cuentas object data using ID",
        "parameters": [
          {
            "in": "path",
            "name": "id",
            "description": "IdCliente",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/crm_Cliente": {
      "get": {
        "tags": [
          "crm_Cliente"
        ],
        "summary": "Get crm_Cliente schema",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/crm_Cliente": {
      "get": {
        "tags": [
          "crm_Cliente"
        ],
        "summary": "Get crm_Cliente data",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/crm_Contacto": {
      "post": {
        "tags": [
          "crm_Contacto"
        ],
        "summary": "Insert new Contactos object in database",
        "consumes": [
          "application/json"
        ],
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "schema": {
              "required": [
                "IdCliente",
                "IdTipo",
                "Nombre"
              ],
              "type": "object",
              "properties": {
                "Clave": {
                  "title": "Clave",
                  "description": "\n",
                  "default": -1,
                  "type": "integer"
                },
                "IdContacto": {
                  "title": "IdContacto",
                  "description": "\n",
                  "default": 0,
                  "type": "integer"
                },
                "IdCliente": {
                  "title": "Cliente",
                  "description": "\n",
                  "type": "string"
                },
                "Nombre": {
                  "title": "Nombre",
                  "description": "\n",
                  "type": "string"
                },
                "Direccion": {
                  "title": "Direccion",
                  "description": "\n",
                  "type": "string"
                },
                "Ciudad": {
                  "title": "Población",
                  "description": "\n",
                  "type": "string"
                },
                "Provincia": {
                  "title": "Provincia",
                  "description": "\n",
                  "type": "string"
                },
                "CodPostal": {
                  "title": "Código postal",
                  "description": "\n",
                  "type": "string"
                },
                "Pais": {
                  "title": "País",
                  "description": "\n",
                  "type": "string"
                },
                "FechaCreacion": {
                  "title": "FechaCreacion",
                  "description": "\n",
                  "default": "{{currentDateTime}}",
                  "type": "string"
                },
                "CreadoPorId": {
                  "title": "Creado Por",
                  "description": "\n",
                  "default": "{{currentReference}}",
                  "type": "integer"
                },
                "FechaModificacion": {
                  "title": "Fecha Modificación",
                  "description": "\n",
                  "default": "{{currentDateTime}}",
                  "type": "string"
                },
                "ModificadoPorId": {
                  "title": "Modificado Por",
                  "description": "\n",
                  "default": "{{currentReference}}",
                  "type": "integer"
                },
                "Cargo": {
                  "title": "Cargo",
                  "description": "\n",
                  "type": "string"
                },
                "TelefonoTrabajo": {
                  "title": "Tel. Trabajo",
                  "description": "\n",
                  "type": "string"
                },
                "ExtensionTrabajo": {
                  "title": "Extensión",
                  "description": "\n",
                  "type": "string"
                },
                "TelefonoCasa": {
                  "title": "TelefonoCasa",
                  "description": "\n",
                  "type": "string"
                },
                "TelefonoMovil": {
                  "title": "Tel. Movil",
                  "description": "\n",
                  "type": "string"
                },
                "NumFax": {
                  "title": "Fax",
                  "description": "\n",
                  "type": "string"
                },
                "NIF": {
                  "title": "NIF",
                  "description": "\n",
                  "type": "string"
                },
                "E_Mail": {
                  "title": "Mail",
                  "description": "\n",
                  "type": "string"
                },
                "IdTipo": {
                  "title": "Tipo Contacto",
                  "description": "\n",
                  "default": 1,
                  "type": "integer"
                },
                "IdContactoObj": {
                  "title": "IdContactoObj",
                  "description": "\n",
                  "default": 0,
                  "type": "integer"
                },
                "TipoRelacion": {
                  "title": "TipoRelacion",
                  "description": "\n",
                  "default": "0",
                  "type": "string"
                },
                "EnvioInformacion": {
                  "title": "Mailing",
                  "description": "\n",
                  "type": "boolean"
                },
                "Zona": {
                  "title": "Zona",
                  "description": "\n",
                  "type": "integer"
                },
                "Departamento": {
                  "title": "Departamento",
                  "description": "\n",
                  "type": "string"
                },
                "CodigoEAN": {
                  "title": "CodigoEAN",
                  "description": "\n",
                  "type": "string"
                },
                "Bloqueado": {
                  "title": "Bloqueado",
                  "description": "\n",
                  "type": "boolean"
                },
                "IdMotivoBloqueo": {
                  "title": "Motivo Bloqueo",
                  "description": "\n",
                  "type": "integer"
                },
                "Cliente": {
                  "title": "Cliente",
                  "description": "\n",
                  "type": "string"
                },
                "IdTipoCliente": {
                  "title": "IdTipoCliente",
                  "description": "\n",
                  "type": "integer"
                },
                "BloqueadoCliente": {
                  "title": "BloqueadoCliente",
                  "description": "\n",
                  "type": "boolean"
                },
                "IdPais": {
                  "title": "País",
                  "description": "\n",
                  "type": "string"
                },
                "IdProvincia": {
                  "title": "Provincia",
                  "description": "\n",
                  "type": "string"
                },
                "IdPoblacion": {
                  "title": "Población",
                  "description": "\n",
                  "type": "integer"
                },
                "url": {
                  "title": "url",
                  "description": "\n",
                  "type": "string"
                }
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/crm_Contacto/{id}": {
      "get": {
        "tags": [
          "crm_Contacto"
        ],
        "summary": "Get Contactos object data using ID",
        "parameters": [
          {
            "in": "path",
            "name": "id",
            "description": "Clave",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      },
      "put": {
        "tags": [
          "crm_Contacto"
        ],
        "summary": "Update Contactos object data using ID",
        "consumes": [
          "application/json"
        ],
        "parameters": [
          {
            "in": "path",
            "name": "id",
            "description": "Clave",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "schema": {
              "required": [
                "IdCliente",
                "IdTipo",
                "Nombre"
              ],
              "type": "object",
              "properties": {
                "Clave": {
                  "title": "Clave",
                  "description": "\n",
                  "default": -1,
                  "type": "integer"
                },
                "IdContacto": {
                  "title": "IdContacto",
                  "description": "\n",
                  "default": 0,
                  "type": "integer"
                },
                "IdCliente": {
                  "title": "Cliente",
                  "description": "\n",
                  "type": "string"
                },
                "Nombre": {
                  "title": "Nombre",
                  "description": "\n",
                  "type": "string"
                },
                "Direccion": {
                  "title": "Direccion",
                  "description": "\n",
                  "type": "string"
                },
                "Ciudad": {
                  "title": "Población",
                  "description": "\n",
                  "type": "string"
                },
                "Provincia": {
                  "title": "Provincia",
                  "description": "\n",
                  "type": "string"
                },
                "CodPostal": {
                  "title": "Código postal",
                  "description": "\n",
                  "type": "string"
                },
                "Pais": {
                  "title": "País",
                  "description": "\n",
                  "type": "string"
                },
                "FechaCreacion": {
                  "title": "FechaCreacion",
                  "description": "\n",
                  "default": "{{currentDateTime}}",
                  "type": "string"
                },
                "CreadoPorId": {
                  "title": "Creado Por",
                  "description": "\n",
                  "default": "{{currentReference}}",
                  "type": "integer"
                },
                "FechaModificacion": {
                  "title": "Fecha Modificación",
                  "description": "\n",
                  "default": "{{currentDateTime}}",
                  "type": "string"
                },
                "ModificadoPorId": {
                  "title": "Modificado Por",
                  "description": "\n",
                  "default": "{{currentReference}}",
                  "type": "integer"
                },
                "Cargo": {
                  "title": "Cargo",
                  "description": "\n",
                  "type": "string"
                },
                "TelefonoTrabajo": {
                  "title": "Tel. Trabajo",
                  "description": "\n",
                  "type": "string"
                },
                "ExtensionTrabajo": {
                  "title": "Extensión",
                  "description": "\n",
                  "type": "string"
                },
                "TelefonoCasa": {
                  "title": "TelefonoCasa",
                  "description": "\n",
                  "type": "string"
                },
                "TelefonoMovil": {
                  "title": "Tel. Movil",
                  "description": "\n",
                  "type": "string"
                },
                "NumFax": {
                  "title": "Fax",
                  "description": "\n",
                  "type": "string"
                },
                "NIF": {
                  "title": "NIF",
                  "description": "\n",
                  "type": "string"
                },
                "E_Mail": {
                  "title": "Mail",
                  "description": "\n",
                  "type": "string"
                },
                "IdTipo": {
                  "title": "Tipo Contacto",
                  "description": "\n",
                  "default": 1,
                  "type": "integer"
                },
                "IdContactoObj": {
                  "title": "IdContactoObj",
                  "description": "\n",
                  "default": 0,
                  "type": "integer"
                },
                "TipoRelacion": {
                  "title": "TipoRelacion",
                  "description": "\n",
                  "default": "0",
                  "type": "string"
                },
                "EnvioInformacion": {
                  "title": "Mailing",
                  "description": "\n",
                  "type": "boolean"
                },
                "Zona": {
                  "title": "Zona",
                  "description": "\n",
                  "type": "integer"
                },
                "Departamento": {
                  "title": "Departamento",
                  "description": "\n",
                  "type": "string"
                },
                "CodigoEAN": {
                  "title": "CodigoEAN",
                  "description": "\n",
                  "type": "string"
                },
                "Bloqueado": {
                  "title": "Bloqueado",
                  "description": "\n",
                  "type": "boolean"
                },
                "IdMotivoBloqueo": {
                  "title": "Motivo Bloqueo",
                  "description": "\n",
                  "type": "integer"
                },
                "Cliente": {
                  "title": "Cliente",
                  "description": "\n",
                  "type": "string"
                },
                "IdTipoCliente": {
                  "title": "IdTipoCliente",
                  "description": "\n",
                  "type": "integer"
                },
                "BloqueadoCliente": {
                  "title": "BloqueadoCliente",
                  "description": "\n",
                  "type": "boolean"
                },
                "IdPais": {
                  "title": "País",
                  "description": "\n",
                  "type": "string"
                },
                "IdProvincia": {
                  "title": "Provincia",
                  "description": "\n",
                  "type": "string"
                },
                "IdPoblacion": {
                  "title": "Población",
                  "description": "\n",
                  "type": "integer"
                },
                "url": {
                  "title": "url",
                  "description": "\n",
                  "type": "string"
                }
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/crm_Contacto": {
      "get": {
        "tags": [
          "crm_Contacto"
        ],
        "summary": "Get crm_Contacto schema",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/crm_Contacto": {
      "get": {
        "tags": [
          "crm_Contacto"
        ],
        "summary": "Get crm_Contacto data",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Document/Offline_Documents": {
      "get": {
        "tags": [
          "Document"
        ],
        "summary": "Get Document using Offline_Documents data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Document/Offline_Documents": {
      "get": {
        "tags": [
          "Document"
        ],
        "summary": "Get Document schema from Offline_Documents data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/Offline_crm_Actuacion/{id}": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Actuacion object data using ID",
        "parameters": [
          {
            "in": "path",
            "name": "id",
            "description": "IdSeguimiento",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Actuacion": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Offline_crm_Actuacion schema",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Actuacion": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Offline_crm_Actuacion data",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Actuacion/crm_Actuacion_subclaves": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Offline_crm_Actuacion using crm_Actuacion_subclaves data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Actuacion/crm_Actuacion_subclaves": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Offline_crm_Actuacion schema from crm_Actuacion_subclaves data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Actuacion/crm_Actuaciones_Clasificaciones": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Offline_crm_Actuacion using crm_Actuaciones_Clasificaciones data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Actuacion/crm_Actuaciones_Clasificaciones": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Offline_crm_Actuacion schema from crm_Actuaciones_Clasificaciones data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Actuacion/crm_actuaciones_Claves": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Offline_crm_Actuacion using crm_actuaciones_Claves data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Actuacion/crm_actuaciones_Claves": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Offline_crm_Actuacion schema from crm_actuaciones_Claves data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Actuacion/crm_Actuaciones_Prioridades": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Offline_crm_Actuacion using crm_Actuaciones_Prioridades data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Actuacion/crm_Actuaciones_Prioridades": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Offline_crm_Actuacion schema from crm_Actuaciones_Prioridades data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Actuacion/crm_Empleados": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Offline_crm_Actuacion using crm_Empleados data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Actuacion/crm_Empleados": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Offline_crm_Actuacion schema from crm_Empleados data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Actuacion/crm_Seguimiento_Clasificacion_Claves": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Offline_crm_Actuacion using crm_Seguimiento_Clasificacion_Claves data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Actuacion/crm_Seguimiento_Clasificacion_Claves": {
      "get": {
        "tags": [
          "Offline_crm_Actuacion"
        ],
        "summary": "Get Offline_crm_Actuacion schema from crm_Seguimiento_Clasificacion_Claves data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/Offline_crm_Cliente/{id}": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Cuentas object data using ID",
        "parameters": [
          {
            "in": "path",
            "name": "id",
            "description": "IdCliente",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente data",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/Clientes_Efectos": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using Clientes_Efectos data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/Clientes_Efectos": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from Clientes_Efectos data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Ciudades": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Ciudades data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Ciudades": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Ciudades data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Clientes_Comerciales_estados": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Clientes_Comerciales_estados data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Clientes_Comerciales_estados": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Clientes_Comerciales_estados data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Clientes_Companias": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Clientes_Companias data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Clientes_Companias": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Clientes_Companias data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Clientes_Datos_Comerciales": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Clientes_Datos_Comerciales data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Clientes_Datos_Comerciales": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Clientes_Datos_Comerciales data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Clientes_Datos_Economicos": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Clientes_Datos_Economicos data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Clientes_Datos_Economicos": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Clientes_Datos_Economicos data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Clientes_Origen": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Clientes_Origen data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Clientes_Origen": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Clientes_Origen data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Clientes_Sectores": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Clientes_Sectores data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Clientes_Sectores": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Clientes_Sectores data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Clientes_Tipos": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Clientes_Tipos data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Clientes_Tipos": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Clientes_Tipos data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Clientes_Tipos_Otros": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Clientes_Tipos_Otros data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Clientes_Tipos_Otros": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Clientes_Tipos_Otros data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_cobertura_Estados": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_cobertura_Estados data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_cobertura_Estados": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_cobertura_Estados data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_cobertura_Tipo_Clientes": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_cobertura_Tipo_Clientes data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_cobertura_Tipo_Clientes": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_cobertura_Tipo_Clientes data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Delegaciones": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Delegaciones data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Delegaciones": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Delegaciones data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Ivas": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Ivas data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Ivas": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Ivas data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Listas_Precios_Cli": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Listas_Precios_Cli data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Listas_Precios_Cli": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Listas_Precios_Cli data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Motivos_Bloqueo": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Motivos_Bloqueo data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Motivos_Bloqueo": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Motivos_Bloqueo data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Paises": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Paises data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Paises": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Paises data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Parametros": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Parametros data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Parametros": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Parametros data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Cliente/crm_Serie_Clientes": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente using crm_Serie_Clientes data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Cliente/crm_Serie_Clientes": {
      "get": {
        "tags": [
          "Offline_crm_Cliente"
        ],
        "summary": "Get Offline_crm_Cliente schema from crm_Serie_Clientes data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/Offline_crm_Clientes_Nota/{id}": {
      "get": {
        "tags": [
          "Offline_crm_Clientes_Nota"
        ],
        "summary": "Get Notas del cliente object data using ID",
        "parameters": [
          {
            "in": "path",
            "name": "id",
            "description": "IdCliente",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Clientes_Nota": {
      "get": {
        "tags": [
          "Offline_crm_Clientes_Nota"
        ],
        "summary": "Get Offline_crm_Clientes_Nota schema",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Clientes_Nota": {
      "get": {
        "tags": [
          "Offline_crm_Clientes_Nota"
        ],
        "summary": "Get Offline_crm_Clientes_Nota data",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/Offline_crm_Oferta": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Oferta object data using filter param",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the object",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta schema",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta data",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta/crm_Empresa": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta using crm_Empresa data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta/crm_Empresa": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta schema from crm_Empresa data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta/crm_FormasPago": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta using crm_FormasPago data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta/crm_FormasPago": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta schema from crm_FormasPago data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta/crm_moneda": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta using crm_moneda data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta/crm_moneda": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta schema from crm_moneda data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta/crm_Moneda_Historico": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta using crm_Moneda_Historico data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta/crm_Moneda_Historico": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta schema from crm_Moneda_Historico data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta/crm_Ofertas": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta using crm_Ofertas data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta/crm_Ofertas": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta schema from crm_Ofertas data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta/crm_portes": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta using crm_portes data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta/crm_portes": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta schema from crm_portes data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta/crm_Series_Facturacion": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta using crm_Series_Facturacion data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta/crm_Series_Facturacion": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta schema from crm_Series_Facturacion data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta/Ofertas_Cli_Totales_bases": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta using Ofertas_Cli_Totales_bases data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta/Ofertas_Cli_Totales_bases": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta schema from Ofertas_Cli_Totales_bases data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta/Ofertas_Estados": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta using Ofertas_Estados data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta/Ofertas_Estados": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta schema from Ofertas_Estados data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta/Ofertas_Motivos_Rechazo": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta using Ofertas_Motivos_Rechazo data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta/Ofertas_Motivos_Rechazo": {
      "get": {
        "tags": [
          "Offline_crm_Oferta"
        ],
        "summary": "Get Offline_crm_Oferta schema from Ofertas_Motivos_Rechazo data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/Offline_crm_Oferta_Linea": {
      "get": {
        "tags": [
          "Offline_crm_Oferta_Linea"
        ],
        "summary": "Get Líneas de Oferta object data using filter param",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the object",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta_Linea": {
      "get": {
        "tags": [
          "Offline_crm_Oferta_Linea"
        ],
        "summary": "Get Offline_crm_Oferta_Linea schema",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta_Linea": {
      "get": {
        "tags": [
          "Offline_crm_Oferta_Linea"
        ],
        "summary": "Get Offline_crm_Oferta_Linea data",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta_Linea/Articulos": {
      "get": {
        "tags": [
          "Offline_crm_Oferta_Linea"
        ],
        "summary": "Get Offline_crm_Oferta_Linea using Articulos data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta_Linea/Articulos": {
      "get": {
        "tags": [
          "Offline_crm_Oferta_Linea"
        ],
        "summary": "Get Offline_crm_Oferta_Linea schema from Articulos data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta_Linea/crm_Almacenes": {
      "get": {
        "tags": [
          "Offline_crm_Oferta_Linea"
        ],
        "summary": "Get Offline_crm_Oferta_Linea using crm_Almacenes data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta_Linea/crm_Almacenes": {
      "get": {
        "tags": [
          "Offline_crm_Oferta_Linea"
        ],
        "summary": "Get Offline_crm_Oferta_Linea schema from crm_Almacenes data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oferta_Linea/Ofertas_Cli_Estados": {
      "get": {
        "tags": [
          "Offline_crm_Oferta_Linea"
        ],
        "summary": "Get Offline_crm_Oferta_Linea using Ofertas_Cli_Estados data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oferta_Linea/Ofertas_Cli_Estados": {
      "get": {
        "tags": [
          "Offline_crm_Oferta_Linea"
        ],
        "summary": "Get Offline_crm_Oferta_Linea schema from Ofertas_Cli_Estados data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/Offline_crm_Contacto/{id}": {
      "get": {
        "tags": [
          "Offline_crm_Contacto"
        ],
        "summary": "Get Contactos object data using ID",
        "parameters": [
          {
            "in": "path",
            "name": "id",
            "description": "Clave",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Contacto": {
      "get": {
        "tags": [
          "Offline_crm_Contacto"
        ],
        "summary": "Get Offline_crm_Contacto schema",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Contacto": {
      "get": {
        "tags": [
          "Offline_crm_Contacto"
        ],
        "summary": "Get Offline_crm_Contacto data",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Contacto/crm_Contactos_Tipos": {
      "get": {
        "tags": [
          "Offline_crm_Contacto"
        ],
        "summary": "Get Offline_crm_Contacto using crm_Contactos_Tipos data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Contacto/crm_Contactos_Tipos": {
      "get": {
        "tags": [
          "Offline_crm_Contacto"
        ],
        "summary": "Get Offline_crm_Contacto schema from crm_Contactos_Tipos data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/Offline_crm_Oportunidad/{id}": {
      "get": {
        "tags": [
          "Offline_crm_Oportunidad"
        ],
        "summary": "Get Oportunidad object data using ID",
        "parameters": [
          {
            "in": "path",
            "name": "id",
            "description": "IdOportunidad",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oportunidad": {
      "get": {
        "tags": [
          "Offline_crm_Oportunidad"
        ],
        "summary": "Get Offline_crm_Oportunidad schema",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oportunidad": {
      "get": {
        "tags": [
          "Offline_crm_Oportunidad"
        ],
        "summary": "Get Offline_crm_Oportunidad data",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oportunidad/crm_oportunidades_estados": {
      "get": {
        "tags": [
          "Offline_crm_Oportunidad"
        ],
        "summary": "Get Offline_crm_Oportunidad using crm_oportunidades_estados data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oportunidad/crm_oportunidades_estados": {
      "get": {
        "tags": [
          "Offline_crm_Oportunidad"
        ],
        "summary": "Get Offline_crm_Oportunidad schema from crm_oportunidades_estados data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oportunidad/crm_Oportunidades_Motivos": {
      "get": {
        "tags": [
          "Offline_crm_Oportunidad"
        ],
        "summary": "Get Offline_crm_Oportunidad using crm_Oportunidades_Motivos data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oportunidad/crm_Oportunidades_Motivos": {
      "get": {
        "tags": [
          "Offline_crm_Oportunidad"
        ],
        "summary": "Get Offline_crm_Oportunidad schema from crm_Oportunidades_Motivos data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/Offline_crm_Oportunidad/crm_Oportunidades_tipos": {
      "get": {
        "tags": [
          "Offline_crm_Oportunidad"
        ],
        "summary": "Get Offline_crm_Oportunidad using crm_Oportunidades_tipos data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/Offline_crm_Oportunidad/crm_Oportunidades_tipos": {
      "get": {
        "tags": [
          "Offline_crm_Oportunidad"
        ],
        "summary": "Get Offline_crm_Oportunidad schema from crm_Oportunidades_tipos data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/sysDocumentsCategory/DocumentCategories": {
      "get": {
        "tags": [
          "sysDocumentsCategory"
        ],
        "summary": "Get sysDocumentsCategory using DocumentCategories data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/sysDocumentsCategory/DocumentCategories": {
      "get": {
        "tags": [
          "sysDocumentsCategory"
        ],
        "summary": "Get sysDocumentsCategory schema from DocumentCategories data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/sysObjectImage/Offline_Images": {
      "get": {
        "tags": [
          "sysObjectImage"
        ],
        "summary": "Get sysObjectImage using Offline_Images data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/sysObjectImage/Offline_Images": {
      "get": {
        "tags": [
          "sysObjectImage"
        ],
        "summary": "Get sysObjectImage schema from Offline_Images data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/sysObjectImageClassification/ImageClass": {
      "get": {
        "tags": [
          "sysObjectImageClassification"
        ],
        "summary": "Get sysObjectImageClassification using ImageClass data view",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/sysObjectImageClassification/ImageClass": {
      "get": {
        "tags": [
          "sysObjectImageClassification"
        ],
        "summary": "Get sysObjectImageClassification schema from ImageClass data view",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/sysOfflineApp/{id}": {
      "get": {
        "tags": [
          "sysOfflineApp"
        ],
        "summary": "Get Offline Apps object data using ID",
        "parameters": [
          {
            "in": "path",
            "name": "id",
            "description": "AppName",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/sysOfflineApp": {
      "get": {
        "tags": [
          "sysOfflineApp"
        ],
        "summary": "Get sysOfflineApp schema",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/sysOfflineApp": {
      "get": {
        "tags": [
          "sysOfflineApp"
        ],
        "summary": "Get sysOfflineApp data",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/exec/SyncData/sysOfflineSync/{id}": {
      "post": {
        "tags": [
          "sysOfflineSync"
        ],
        "summary": "Execute flexygo process with object using ID",
        "consumes": [
          "application/json"
        ],
        "parameters": [
          {
            "in": "path",
            "name": "id",
            "description": "SyncId",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "schema": {
              "required": [
                "OnlyDocs"
              ],
              "type": "object",
              "properties": {
                "OnlyDocs": {
                  "title": "OnlyDocs",
                  "description": "\n",
                  "default": false,
                  "type": "boolean"
                }
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/sysTmpTest": {
      "post": {
        "tags": [
          "sysTmpTest"
        ],
        "summary": "Insert new system temporary test object in database",
        "consumes": [
          "application/json"
        ],
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "schema": {
              "required": [
                "Descrip",
                "FechaInsertUpdate",
                "flxInsertedBy",
                "flxInsertedDate",
                "flxUpdatedBy",
                "flxUpdatedDate",
                "InsertUpdate",
                "TestId"
              ],
              "type": "object",
              "properties": {
                "TestId": {
                  "title": "TestId",
                  "description": "\n",
                  "type": "integer"
                },
                "Descrip": {
                  "title": "Descrip",
                  "description": "\n",
                  "type": "string"
                },
                "DecimalField": {
                  "title": "DecimalField",
                  "description": "\n",
                  "type": "number"
                },
                "IntegerField": {
                  "title": "IntegerField",
                  "description": "\n",
                  "type": "integer"
                },
                "ImageField": {
                  "title": "ImageField",
                  "description": "\n",
                  "type": "string"
                },
                "FileField": {
                  "title": "FileField",
                  "description": "\n",
                  "type": "string"
                },
                "BitField": {
                  "title": "BitField",
                  "description": "\n",
                  "type": "boolean"
                },
                "DateField": {
                  "title": "DateField",
                  "description": "\n",
                  "type": "string"
                },
                "SmalldateTimeField": {
                  "title": "SmalldateTimeField",
                  "description": "\n",
                  "type": "string"
                },
                "DbComboField": {
                  "title": "DbComboField",
                  "description": "\n",
                  "type": "string"
                },
                "ComboField": {
                  "title": "ComboField",
                  "description": "\n",
                  "type": "string"
                },
                "WhiteBoardField": {
                  "title": "WhiteBoardField",
                  "description": "\n",
                  "type": "string"
                },
                "ColorField": {
                  "title": "ColorField",
                  "description": "\n",
                  "type": "string"
                },
                "CoordinateField": {
                  "title": "CoordinateField",
                  "description": "\n",
                  "type": "string"
                },
                "CronField": {
                  "title": "CronField",
                  "description": "\n",
                  "type": "string"
                },
                "CssField": {
                  "title": "CssField",
                  "description": "\n",
                  "type": "string"
                },
                "CustomField": {
                  "title": "CustomField",
                  "description": "\n",
                  "type": "string"
                },
                "EmailField": {
                  "title": "EmailField",
                  "description": "\n",
                  "type": "string"
                },
                "CheckMultiField": {
                  "title": "CheckMultiField",
                  "description": "\n",
                  "type": "string"
                },
                "FilePathField": {
                  "title": "FilePathField",
                  "description": "\n",
                  "type": "string"
                },
                "HtmlCodeField": {
                  "title": "HtmlCodeField",
                  "description": "\n",
                  "type": "string"
                },
                "HtmlEditField": {
                  "title": "HtmlEditField",
                  "description": "\n",
                  "type": "string"
                },
                "ImageFileField": {
                  "title": "ImageFileField",
                  "description": "\n",
                  "type": "string"
                },
                "JavaCodeField": {
                  "title": "JavaCodeField",
                  "description": "\n",
                  "type": "string"
                },
                "MultiComboField": {
                  "title": "MultiComboField",
                  "description": "\n",
                  "type": "string"
                },
                "MultiLineField": {
                  "title": "MultiLineField",
                  "description": "\n",
                  "type": "string"
                },
                "NullCheckField": {
                  "title": "NullCheckField",
                  "description": "\n",
                  "type": "boolean"
                },
                "PasswordField": {
                  "title": "PasswordField",
                  "description": "\n",
                  "type": "string"
                },
                "PhoneField": {
                  "title": "PhoneField",
                  "description": "\n",
                  "type": "string"
                },
                "RadioField": {
                  "title": "RadioField",
                  "description": "\n",
                  "type": "string"
                },
                "SqlCodeField": {
                  "title": "SqlCodeField",
                  "description": "\n",
                  "type": "string"
                },
                "SwitchField": {
                  "title": "SwitchField",
                  "description": "\n",
                  "type": "boolean"
                },
                "TagListField": {
                  "title": "TagListField",
                  "description": "\n",
                  "type": "string"
                },
                "TimeField": {
                  "title": "TimeField",
                  "description": "\n",
                  "type": "string"
                },
                "UploadB64Field": {
                  "title": "UploadB64Field",
                  "description": "\n",
                  "type": "string"
                },
                "UploadFile": {
                  "title": "UploadFile",
                  "description": "\n",
                  "type": "string"
                },
                "UrlField": {
                  "title": "UrlField",
                  "description": "\n",
                  "type": "string"
                },
                "WeekField": {
                  "title": "WeekField",
                  "description": "\n",
                  "type": "string"
                },
                "IdentField": {
                  "title": "IdentField",
                  "description": "\n",
                  "type": "string"
                },
                "IdDoc": {
                  "title": "IdDoc",
                  "description": "\n",
                  "type": "integer"
                },
                "InsertUpdate": {
                  "title": "InsertUpdate",
                  "description": "\n",
                  "type": "boolean"
                },
                "Usuario": {
                  "title": "Usuario",
                  "description": "\n",
                  "type": "string"
                },
                "FechaInsertUpdate": {
                  "title": "FechaInsertUpdate",
                  "description": "\n",
                  "type": "string"
                },
                "flxInsertedBy": {
                  "title": "flxInsertedBy",
                  "description": "\n",
                  "type": "string"
                },
                "flxUpdatedBy": {
                  "title": "flxUpdatedBy",
                  "description": "\n",
                  "type": "string"
                },
                "flxInsertedDate": {
                  "title": "flxInsertedDate",
                  "description": "\n",
                  "type": "string"
                },
                "flxUpdatedDate": {
                  "title": "flxUpdatedDate",
                  "description": "\n",
                  "type": "string"
                },
                "Config": {
                  "title": "Config",
                  "description": "\n",
                  "type": "string"
                }
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/object/sysTmpTest/{id}": {
      "get": {
        "tags": [
          "sysTmpTest"
        ],
        "summary": "Get system temporary test object data using ID",
        "parameters": [
          {
            "in": "path",
            "name": "id",
            "description": "TestId",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/schema/sysTmpTest": {
      "get": {
        "tags": [
          "sysTmpTest"
        ],
        "summary": "Get sysTmpTest schema",
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    },
    "/list/sysTmpTest": {
      "get": {
        "tags": [
          "sysTmpTest"
        ],
        "summary": "Get sysTmpTest data",
        "parameters": [
          {
            "in": "query",
            "name": "filter",
            "description": "Where Sentence to filter the list",
            "type": "string",
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "page",
            "description": "Page Position",
            "type": "integer",
            "default": 0,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "pageSize",
            "description": "Number of rows per page",
            "type": "integer",
            "default": 5000,
            "allowEmptyValue": true
          },
          {
            "in": "query",
            "name": "orderBy",
            "description": "Order By sentence to get rows sorted",
            "type": "string",
            "allowEmptyValue": true
          }
        ],
        "responses": {
          "200": {
            "description": "Ok"
          }
        }
      }
    }
  },
  "securityDefinitions": {
    "bearerAuth": {
      "type": "oauth2",
      "flow": "password",
      "tokenUrl": "https://crm.ahora.es/token"
    }
  },
  "tags": [
    {
      "name": "Generic Definition",
      "description": "Flexygo Generic Api Definition"
    },
    {
      "name": "Logo",
      "description": ""
    },
    {
      "name": "aadURL",
      "description": "https://login.ahorabh.com/5a9d476f-f555-476a-96d1-d42030c38da3/oauth2/authorize?client_id=e4582b49-2102-4d35-87d9-4f4b1a176eee&response_type=code&redirect_uri=flexyapp://app.flexygo.com&scope=openid email profile roles"
    }
  ],"security": [{"bearerAuth": []}]
}