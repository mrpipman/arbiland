# MLPredictionValueClassification

Classificazione value bet dal modello MLP

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**is_value_bet** | **bool** | Se è una value bet | 
**confidence** | **float** | Confidenza della classificazione | 
**expected_value** | **float** | Valore atteso percentuale | 

## Example

```python
from arbiboard_sdk.models.ml_prediction_value_classification import MLPredictionValueClassification

# TODO update the JSON string below
json = "{}"
# create an instance of MLPredictionValueClassification from a JSON string
ml_prediction_value_classification_instance = MLPredictionValueClassification.from_json(json)
# print the JSON string representation of the object
print(MLPredictionValueClassification.to_json())

# convert the object into a dict
ml_prediction_value_classification_dict = ml_prediction_value_classification_instance.to_dict()
# create an instance of MLPredictionValueClassification from a dict
ml_prediction_value_classification_from_dict = MLPredictionValueClassification.from_dict(ml_prediction_value_classification_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


