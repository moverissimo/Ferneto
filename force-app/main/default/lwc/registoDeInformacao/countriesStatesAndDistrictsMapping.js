const getCountriesStateMap =  {
        'Germany': [
            { label: 'Bayern', value: 'BAY' },
            { label: 'Baden-Württemberg', value: 'BW' },
            { label: 'Berlin', value: 'BER' },
            { label: 'Brandenburg', value: 'BRD'},
            { label: 'Bremen', value: 'BRM'},
            { label: 'Hamburg', value: 'Hamburg' },
            { label: 'Hessen', value: 'HES' },
            { label: 'Mecklenburg-Vorpommern', value: 'MVM' },
            { label: 'Niedersachsen', value: 'NIE' },
            { label: 'Nordrhein-Westfalen', value: 'NW' },
            { label: 'Rheinland-Pfalz', value: 'RP' },
            { label: 'Saarland', value: 'SAA' },
            { label: 'Sachsen', value: 'SAC' },
            { label: 'Sachsen-Anhalt', value: 'SAN' },
            { label: 'Schleswig-Holstein', value: 'SCH' },
            { label: 'Thüringen', value: 'THU' }
        ],
        'España': [
            {label: "Andalucía",value: "53"},
            {label: "Aragón",value: "54"},
            {label: "Asturias",value: "12"},
            {label: "Canarias",value: "55"},
            {label: "Cantabria",value: "15"},
            {label: "Castilla la Mancha",value: "56"},
            {label: "Castilla y León",value: "57"},
            {label: "Catalunia",value: "58"},
            {label: "Ceuta",value: "34"},
            {label: "Comunidad Valenciana",value: "59"},
            {label: "Extremadura",value: "60"},
            {label: "Galicia",value: "61"},
            {label: "Islas Baleares",value: "44"},
            {label: "La Rioja",value: "45"},
            {label: "Madrid",value: "46"},
            {label: "Melilla",value: "47"},
            {label: "Murcia",value: "48"},
            {label: "Navarra",value: "49"},
            {label: "País Basco",value: "62"}
        ],
        // 'France': [
        //     { label: 'Hauts-de-France'	,value: "HDS"},
        //     { label: 'Normandie' ,value: "NOM"},
        //     { label: "Île de Franc'e"	,value: "IDF"},
        //     { label: 'Grand Est',value: "GES"},
        //     { label: 'Bretagne',value: "BRE"},
        //     { label: 'Pays de Loire',value: "PDL"},
        //     { label: 'Centre- Val de Loire',value: "CVL"},
        //     { label: 'Bourgogne-Franche-Comté'	,value: "BFC"},
        //     { label: 'Auvergne-Rhône-Alpes',value: "ARA"},
        //     { label: "Provence-AlpesCôte d'Azur",value: "PAA"},
        //     { label: 'Corse',value: "COR"},
        //     { label: 'Occitanie',value: "OCC"},
        //     { label: 'Nouvelle-Aquitaine',value: "NAQ"},
        //     { label: "Départements et régions d'outre-mer"	,value: "DRO"}
        // ],
         'France': [
            { label: 'Auvergne Rhone Alpes'	,value: "ARA"},
            { label: 'Bourgogne Franche Comte' ,value: "BFC"},
            { label: "Bretagne"	,value: "BRE"},
            { label: 'Centre Val de Loire',value: "CVL"},
            { label: 'Corse',value: "COR"},
            { label: 'Grand Est',value: "GES"},
            { label: 'Hauts de France',value: "HDS"},
            { label: 'Ile de France',value: "IDF"},
            { label: 'Normandie',value: "NOM"},
            { label: "Nouvelle Aquitaine",value: "NAQ"},
            { label: 'Occitanie',value: "OCC"},
            { label: 'Pays de la Loire',value: "PDL"},
            { label: 'Provence Alpes Cote D’Azur',value: "PAA"}
        ],
        'Mexico': [
            { label: 'Baja California', value: 'BC' },
            { label: 'Chihuahua', value: 'CH' },
            { label: 'Estado do México', value: 'EDM' },
            { label: 'Guerrero', value: 'GR' },
            { label: 'Hidalgo', value: 'HG' },
            { label: 'Jalisco', value: 'JA' },
            { label: 'Morelos', value: 'MO' },
            { label: 'Querétaro de Arteaga', value: 'QDA' },
            { label: 'Aguascalientes', value: 'AG' },
            { label: 'Baja California Sur', value: 'BS' },
            { label: 'Campeche', value: 'CM' },
            { label: 'Chiapas', value: 'CS' },
            { label: 'Coahuila de Zaragoza', value: 'CDZ' },
            { label: 'Colima', value: 'CL' },
            { label: 'Distrito Federal', value: 'DFE' },
            { label: 'Durango', value: 'DG' },
            { label: 'Guanajuato', value: 'GT' },
            { label: 'Michoacán de Ocampo', value: 'MDO' },
            { label: 'Nayarit', value: 'NA' },
            { label: 'Nuevo León', value: 'NL' },
            { label: 'Oaxaca', value: 'OA' },
            { label: 'Puebla', value: 'PB' },
            { label: 'Quintana Roo', value: 'QR' },
            { label: 'San Luis Potosí', value: 'SL' },
            { label: 'Sinaloa', value: 'SI' },
            { label: 'Sonora', value: 'SO' },
            { label: 'Tabasco', value: 'TB' },
            { label: 'Tamaulipas', value: 'TM' },
            { label: 'Tlaxcala', value: 'TL' },
            { label: 'Veracruz-Llave', value: 'VE' },
            { label: 'Yucatán', value: 'YU' },
            { label: 'Zacatecas', value: 'ZA' }
        ]
    };



const getStatesDistrictMap =  {

            "53":[
                { label: 'Almería', value: '1' },
                { label: 'Cádiz', value: '2' },
                { label: 'Córdoba', value: '3' },
                { label: 'Granada', value: '4' },
                { label: 'Huelva', value: '5' },
                { label: 'Jaén', value: '6' },
                { label: 'Málaga', value: '7' },
                { label: 'Sevilla', value: '8' }
            ],
            "54":[
                { label: 'Huesca', value: '9' },
                { label: 'Teruel', value: '10' },
                { label: 'Zaragoza', value: '11' }
            ],
            "12":[
                { label: 'Asturias', value: '12' }
            ],
            "55":[
                { label: 'Las Palmas', value: '13' },
                { label: 'Santa Cruz de Tenerife', value: '14' }
            ],
            "15":[
                { label: 'Cantabria', value: '12' }
            ],
            "56":[
                { label: 'Albacete', value: '16' },
                { label: 'Ciudad Real', value: '17' },
                { label: 'Cuenca', value: '18' },
                { label: 'Guadalajara', value: '19' },
                { label: 'Toledo', value: '20' }
            ],
            "57":[
                { label: 'Ávila', value: '21' },
                { label: 'Burgos', value: '22' },
                { label: 'León', value: '23' },
                { label: 'Palencia', value: '24' },
                { label: 'Salamanca', value: '25' },
                { label: 'Segovia', value: '26' },
                { label: 'Soria', value: '27' },
                { label: 'Valladolid', value: '28' },
                { label: 'Zamora', value: '29' }
            ],
            "58":[
                { label: 'Barcelona', value: '30' },
                { label: 'Gerona', value: '31' },
                { label: 'Lérida', value: '32' },
                { label: 'Tarragona', value: '33' }
                	
            ],
            "34":[
                { label: 'Ceuta', value: '34' }
            ],
            "59":[
                { label: 'Alicante', value: '35' },
                { label: 'Castellón', value: '36' },
                { label: 'Valencia', value: '37' }
                	
            ],
            "60":[
                { label: 'Badajoz', value: '38' },
                { label: 'Cáceres', value: '39' }
            ],
            "61":[
                { label: 'La Coruña', value: '40' },
                { label: 'Lugo', value: '41' },
                { label: 'Orense', value: '42' },
                { label: 'Pontevedra', value: '43' }
            ],
            "44":[
                { label: 'Islas Baleares', value: '44' }
            ],
            "45":[
                { label: 'La Rioja', value: '45' }
            ],
            "46":[
                { label: 'Madrid', value: '46' }
            ],
            "47":[
                { label: 'Melilla', value: '47' }
            ],
            "48":[
                { label: 'Murcia', value: '48' }
            ],
            "49":[
                { label: 'Navarra', value: '49' }
            ],
            "62":[
                { label: 'Asturias', value: '50' },
                { label: 'Asturias', value: '51' },
                { label: 'Asturias', value: '52' }
            ],
            "HDS": [
                { label: 'Aisne', value: 'AIS' },
                { label: 'Nord', value: 'NOR' },
                { label: 'Oise', value: 'OIS' },
                { label: 'Pas-de-Calais', value: 'PDC' },
                { label: 'Somme', value: 'SOM' }
            ],
            "NOM": [
                { label: 'Calvados', value: 'CAL' },
                { label: 'Eure', value: 'EUR' },
                { label: 'Manche', value: 'MAN' },
                { label: 'Orne', value: 'ORN' },
                { label: 'Seine-Maritime', value: 'SEI' }
            ],
            "IDF": [
                { label: 'Paris', value: 'PAR' },
                { label: 'Seine-et-Marne', value: 'SMA' },
                { label: 'Yvelines', value: 'YVE' },
                { label: 'Essonne', value: 'ESO' },
                { label: 'Hauts-de-Seine', value: 'HDS' },
                { label: 'Seine-St-Denis', value: 'STD' },
                { label: 'Val-de-Marne', value: 'VDM' },
                { label: "Val-d'Oise", value: 'VDO' }
            ],
            "GES": [
                { label: 'Ardennes', value: 'ARD' },
                { label: 'Aube', value: 'AUB' },
                { label: 'Marne', value: 'MAE' },
                { label: 'Haute-Marne', value: 'HAU' },
                { label: 'Meurthe-et-Moselle', value: 'MEM' },
                { label: 'Meuse', value: 'MEU' },
                { label: 'Moselle', value: 'MOS' },
                { label: 'Bas-Rhin', value: 'BAR' },
                { label: 'Haut-Rhin', value: 'HAR' },
                { label: "Vosges", value: 'VOS' }
            ],
            "BRE": [
                { label: "Côtes d'Armor", value: '50' },
                { label: 'Finistère', value: '50' },
                { label: 'Ille-et-Vilaine', value: '50' },
                { label: "Morbihan", value: '50' }
            ],
            "PDL": [
                { label: "Loire-Atlantique", value: 'LOA' },
                { label: 'Maine-et-Loire', value: 'MEL' },
                { label: 'Mayenne', value: 'MAY' },
                { label: 'Sarthe', value: 'SAR' },
                { label: "Vendée", value: 'VEN' }
            ],
            "CVL": [
                { label: "Cher", value: 'CHE' },
                { label: 'Eure-et-Loir', value: 'EEL' },
                { label: 'Indre', value: 'IND' },
                { label: 'Indre-et-Loire', value: 'IEL' },
                { label: 'Loir-et-Cher', value: 'LEC' },
                { label: "Loiret", value: 'LOI' }
            ],
            "BFC": [
                { label: "Côte-d'Or", value: 'CDO' },
                { label: 'Doubs', value: 'DOU' },
                { label: 'Jura', value: 'JUA' },
                { label: 'Nièvre', value: 'NVR' },
                { label: 'Haute-Saône', value: 'HAS' },
                { label: 'Saône-et-Loire', value: 'SEL' },
                { label: 'Yonne', value: 'YON' },
                { label: "Territoire de Belfort", value: 'TDB' }

            ],
            "ARA": [
                { label: 'Ain', value: 'AIN' },
                { label: 'Allier', value: 'ALL' },
                { label: 'Ardèche', value: 'ADC' },
                { label: 'Cantal', value: 'CAT' },
                { label: 'Drôme', value: 'DRM' },
                { label: 'Isère', value: 'ISE' },
                { label: 'Loire', value: 'LOR' },
                { label: 'Haute-Loire', value: 'HAL' },
                { label: 'Puy-de-Dôme', value: 'PDM' },
                { label: 'Rhône', value: 'RHO' },
                { label: 'Savoie', value: 'SAV' },
                { label: 'Haute-Savoie', value: 'HAV' }
            ],
            "PAA": [
                { label: 'Alpes-de-Haute-Provence', value: 'AHP' },
                { label: 'Hautes-Alpes', value: 'HA' },
                { label: 'Alpes-Maritimes', value: 'ALM' },
                { label: 'Bouches-du-Rhône', value: 'BDR' },
                { label: 'Var', value: 'VAR' },
                { label: 'Vaucluse', value: 'VAU' }
            ],
            "COR": [
                { label: 'Corse-du-Sud', value: 'CDS' },
                { label: 'Haute-Corse', value: 'HAC' }
            ],
            "OCC": [
                { label: 'Aude', value: 'AUD' },
                { label: 'Aveyron', value: 'AVE' },
                { label: 'Gard', value: 'GAR' },
                { label: 'Haute-Garonne', value: 'HG' },
                { label: 'Gers', value: 'GER' },
                { label: 'Hérault', value: 'HER' },
                { label: 'Lot', value: 'LOT' },
                { label: 'Lozère', value: 'LOZ' },
                { label: 'Hautes-Pyrénées', value: 'HAP' },
                { label: 'Pyrénées-Orientales', value: 'PYO' },
                { label: 'Tarn', value: 'TAR' },
                { label: 'Tarn-et-Garonne', value: 'TAR' }
            ],
            "NAQ": [
                { label: 'Charente', value: 'CHA' },
                { label: 'Charente-Maritime', value: 'CMA' },
                { label: 'Corrèze', value: 'COZ' },
                { label: 'Creuse', value: 'CRE' },
                { label: 'Dordogne', value: 'DOR' },
                { label: 'Gironde', value: 'GIR' },
                { label: 'Landes', value: 'LAN' },
                { label: 'Lot-et-Garonne', value: 'LEG' },
                { label: 'Pyrénées-Atlantiques', value: 'PYA' },
                { label: 'Deux-Sèvres', value: 'DES' },
                { label: 'Vienne', value: 'VIE' },
                { label: 'Haute-Vienne', value: 'HV' }
            ],
            "DRO": [
                { label: 'Guadeloupe', value: 'GUA' },
                { label: 'Martinique', value: 'MAR' },
                { label: 'Guyane', value: 'GUY' },
                { label: 'La Réunion', value: 'LRE' },
                { label: 'Mayotte', value: 'MAO' }
            ],
            "BAY": [
                { label: 'Mittelfranken', value: 'MIT' },
                { label: 'Schwaben', value: 'SWB' },
                { label: 'Oberbayern', value: 'OBE' },
                { label: 'Niederbayern', value: 'NDB' },
                { label: 'Oberpfalz', value: 'OBE' },
                { label: 'Oberfranken', value: 'OBZ' },
                { label: 'Unterfranken', value: 'UNT' }
            ],
            "BW": [
                { label: 'Stuttgart', value: 'STU' },
                { label: 'Tübingen', value: 'TUB' },
                { label: 'Freiburg', value: 'FRE' },
                { label: 'Karlsruhe', value: 'KAR' }
            ],
            "BER": [
                { label: '0', value: '0' }
            ],
            "BRD": [
                { label: '0', value: '0' }
            ],
            "BRM": [
                { label: '0', value: '0' }
            ],
            "Hamburg": [
                { label: '0', value: '0' }
            ],
            "HES": [
                { label: 'Kassel', value: 'KAS' },
                { label: 'Gieβen', value: 'GIE' },
                { label: 'Darmstadt', value: 'DAR' }
            ],
            "MVM": [
                { label: '0', value: '0' }
            ],
            "NIE": [
                { label: '0', value: '0' }
            ],
            "NW": [
                { label: 'Münster', value: 'MUN' },
                { label: 'Detmold', value: 'DET' },
                { label: 'Arnsberg', value: 'ARN' },
                { label: 'Düsseldorf', value: 'DUS' },
                { label: 'Köln', value: 'KOL' }
            ],
            "NP": [
                { label: '0', value: '0' }
            ],
            "SAA": [
                { label: '0', value: '0' }
            ],
            "SAC": [
                { label: '0', value: '0' }
            ],
            "SAN": [
                { label: '0', value: '0' }
            ],
            "SCH": [
                { label: '0', value: '0' }
            ],
            "THU": [
                { label: '0', value: '0' }
            ],
            "Portugal": [
                { label: 'Aveiro', value: 'AV' },
                { label: 'Beja', value: 'BJ' },
                { label: 'Braga', value: 'BR' },
                { label: 'Bragança', value: 'BRG' },
                { label: 'Castelo Branco', value: 'CB' },
                { label: 'Coimbra', value: 'CMB' },
                { label: 'Évora', value: 'EV' },
                { label: 'Faro', value: 'FR' },
                { label: 'Guarda', value: 'GD' },
                { label: 'Leiria', value: 'LEI' },
                { label: 'Lisboa', value: 'LIS' },
                { label: 'Portalegre', value: 'POR' },
                { label: 'Porto', value: 'POT' },
                { label: 'Santarém', value: 'ST' },
                { label: 'Setúbal', value: 'STB' },
                { label: 'Viana do Castelo', value: 'VC' },
                { label: 'Vila Real', value: 'VR' },
                { label: 'Viseu	', value: 'VS' }
            ],
       
    };


export{ getCountriesStateMap, getStatesDistrictMap };