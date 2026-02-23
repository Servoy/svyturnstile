{
	"name": "svyturnstile-turnstile",
	"displayName": "turnstile",
	"version": 1,
	"definition": "svyturnstile/turnstile/turnstile.js",
	"libraries": 
	[
	],
	"model": 
	{
		"siteKey"     		   : {"type": "string","tags": { "scope": "design", "doc" :"Your Cloudfare Turnstile widget's sitekey. Required to render the widget."}},
		"action" 			   : {"type": "string","tags": { "scope": "design", "doc" :"Specifies a custom string to identify this specific action in your analytics (e.g., login, register)."}},
		"theme" 			   : {"type": "string", "default" : "auto",  "values" :["auto" , "dark", "light"],"tags": {"scope": "design", "doc" :"Visual theme."}},
		"layout" 			   : {"type": "string", "default" : "normal",  "values" :["normal" , "flexible", "compact"],"tags": {"scope": "design", "doc" :"Widget size."}},
		"cData"            	   : {"type": "string","tags": {"scope": "design", "doc" :"Additional data."}},
		"retry"           	   : {"type": "string","default" : "auto",  "values" :["auto" , "never"],"tags": {"scope": "design", "doc" :"Retry the CAPTCHA with a new challenge."}}
	},
	
	"handlers": 
	{
		"onResolve": {
			"doc": "Occurs when the CAPTCHA resolution value changed.",
			"parameters": [{
				"name": "response",
				"type": "string"
			},
			{ "name" : "event", "type" : "JSEvent" }]
		},
		"onError": {
			"doc": "Occurs when the CAPTCHA widget returned an error code.",
			"parameters": [{
				"name": "errorCode",
				"type": "string"
			},
			{ "name" : "event", "type" : "JSEvent" }]
		}
	},

	"api": 
	{
	},
	"internalApi":
    {    	
    },
	"types":
	{
		
	}
}